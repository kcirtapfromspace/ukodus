use std::sync::Arc;
use std::time::Duration;

use axum::{
    extract::{Path, Query, State},
    Json,
};
use neo4rs::{query, Graph, Row};
use serde::{Deserialize, Serialize};
use sudoku_core::{canonical_puzzle_hash_str, Grid, Solver};

use crate::{
    error::{ApiError, ApiResult},
    state::AppState,
};

pub fn key(givens: &str) -> String {
    canonical_puzzle_hash_str(&givens.replace('0', "."))
}

const TIERS: [&str; 8] = [
    "Beginner",
    "Easy",
    "Medium",
    "Intermediate",
    "Hard",
    "Expert",
    "Master",
    "Extreme",
];

pub fn tier(name: &str) -> Option<&'static str> {
    TIERS
        .iter()
        .copied()
        .find(|t| t.eq_ignore_ascii_case(name.trim()))
}

// The source nodes keep their historical identifiers and relationships. Every
// spelling of the same board points to one immutable set of givens and answers.
pub const LINK_SOURCE: &str = "
    MERGE (f:FoundPuzzle {hash: $canonical})
    ON CREATE SET f.givens = replace($ps,'0','.')
    SET f.difficulty = coalesce(f.difficulty, $catalog_diff)
    SET f.rating = coalesce(f.rating, CASE WHEN $rating > 0 THEN $rating END)
    SET f.short_code = coalesce(f.short_code, CASE WHEN size($sc)=8 THEN $sc END)
    MERGE (source)-[:INDEXED_AS]->(f)";

const SOLVED: &str = "(coalesce(f.reported_win,false) OR EXISTS {
    MATCH (f)<-[:INDEXED_AS]-(p:Puzzle)
    WHERE p.win_count > 0 OR EXISTS { MATCH (:GameResult {result:'Win'})-[:FOR_PUZZLE]->(p) }
})";
const FIELDS: &str = "f.hash AS hash, f.givens AS givens, f.solution AS solution,
    coalesce(f.difficulty,'Medium') AS difficulty, f.rating AS rating, f.short_code AS short_code";

pub async fn initialize(graph: &Graph) -> ApiResult<()> {
    graph
        .run(query(
            "CREATE CONSTRAINT found_puzzle_hash IF NOT EXISTS
                     FOR (f:FoundPuzzle) REQUIRE f.hash IS UNIQUE",
        ))
        .await?;
    for field in ["difficulty", "rating"] {
        graph
            .run(query(&format!(
                "CREATE INDEX catalog_{field} IF NOT EXISTS
            FOR (f:FoundPuzzle) ON (f.{field}, f.hash)"
            )))
            .await?;
    }
    graph
        .run(query(
            "CREATE INDEX catalog_short_code IF NOT EXISTS FOR (f:FoundPuzzle) ON (f.short_code)",
        ))
        .await?;
    Ok(())
}

#[derive(Deserialize, Serialize)]
pub struct Board {
    pub hash: String,
    pub givens: String,
    pub solution: Option<String>,
    pub difficulty: String,
    pub rating: Option<f64>,
    pub short_code: Option<String>,
}

impl Board {
    fn read(row: &Row) -> Result<Self, neo4rs::DeError> {
        Ok(Self {
            hash: row.get("hash")?,
            givens: row.get("givens")?,
            solution: row.get("solution")?,
            difficulty: row.get("difficulty")?,
            rating: row.get("rating")?,
            short_code: row.get("short_code")?,
        })
    }
}

fn valid_givens(givens: &str) -> bool {
    givens.len() == 81
        && givens.bytes().all(|d| d == b'.' || d.is_ascii_digit())
        && givens.bytes().any(|d| matches!(d, b'1'..=b'9'))
        && Grid::from_string(givens).is_some_and(|g| g.validate().is_valid)
}

pub fn valid_solution(givens: &str, solution: &str) -> bool {
    solution.len() == 81
        && solution.bytes().all(|d| matches!(d, b'1'..=b'9'))
        && givens
            .bytes()
            .zip(solution.bytes())
            .all(|(g, s)| g == b'0' || g == b'.' || g == s)
        && Grid::from_string(solution).is_some_and(|g| g.is_complete())
}

pub async fn by_hash(
    State(state): State<Arc<AppState>>,
    Path(hash): Path<String>,
) -> ApiResult<Json<Board>> {
    let field = if hash.len() == 8 {
        "short_code"
    } else {
        "hash"
    };
    let stmt = format!("MATCH (f:FoundPuzzle {{{field}:$key}}) RETURN {FIELDS} LIMIT 1");
    let mut rows = state
        .graph
        .inner()
        .execute(query(&stmt).param("key", hash))
        .await?;
    let row = rows
        .next()
        .await?
        .ok_or_else(|| ApiError::NotFound("Puzzle data unavailable".into()))?;
    Ok(Json(
        Board::read(&row).map_err(|e| ApiError::Internal(e.to_string()))?,
    ))
}

#[derive(Deserialize)]
pub struct Selection {
    pub difficulty: Option<String>,
    pub rating: Option<f64>,
    pub after: Option<String>,
}

pub async fn unsolved(
    State(state): State<Arc<AppState>>,
    Query(q): Query<Selection>,
) -> ApiResult<Json<Vec<Board>>> {
    if q.difficulty.is_some() == q.rating.is_some() {
        return Err(ApiError::BadRequest(
            "Choose a difficulty or a rating".into(),
        ));
    }
    let filter = if q.rating.is_some() {
        "f.rating >= $rating - 0.0001 AND f.rating <= $rating + 0.0001"
    } else {
        "f.difficulty = $difficulty"
    };
    let stmt = format!(
        "MATCH (f:FoundPuzzle) WHERE f.hash > $after AND f.solution IS NOT NULL
        AND f.rating IS NOT NULL AND f.difficulty IS NOT NULL AND {filter} AND NOT {SOLVED}
        RETURN {FIELDS} ORDER BY hash LIMIT 32"
    );
    let mut rows = state
        .graph
        .inner()
        .execute(
            query(&stmt)
                .param("after", q.after.unwrap_or_default())
                .param("difficulty", q.difficulty.unwrap_or_default())
                .param("rating", q.rating.unwrap_or_default()),
        )
        .await?;
    let mut boards = Vec::new();
    while let Some(row) = rows.next().await? {
        boards.push(Board::read(&row).map_err(|e| ApiError::Internal(e.to_string()))?);
    }
    Ok(Json(boards))
}

#[derive(Serialize)]
pub struct Receipt {
    pub created: bool,
    pub solved: bool,
}

#[derive(Deserialize)]
pub struct Report {
    #[serde(default)]
    pub won: bool,
}

pub async fn register(
    State(state): State<Arc<AppState>>,
    Path(hash): Path<String>,
    Query(report): Query<Report>,
    Json(board): Json<Board>,
) -> ApiResult<Json<Receipt>> {
    if hash != board.hash
        || key(&board.givens) != hash
        || !valid_givens(&board.givens)
        || tier(&board.difficulty).is_none()
        || board
            .rating
            .is_some_and(|r| !r.is_finite() || !(0.1..=12.0).contains(&r))
        || board
            .solution
            .as_ref()
            .is_some_and(|s| !valid_solution(&board.givens, s))
        || board
            .short_code
            .as_ref()
            .is_some_and(|c| c.len() != 8 || !c.bytes().all(|b| b.is_ascii_alphanumeric()))
        || board.solution.is_some() != board.rating.is_some()
    {
        return Err(ApiError::BadRequest("Invalid catalog board or key".into()));
    }
    let stmt = format!(
        "MERGE (f:FoundPuzzle {{hash:$hash}})
        ON CREATE SET f.givens=$givens, f.created=true
        SET f.difficulty=coalesce(f.difficulty,$difficulty)
        SET f.solution=coalesce(f.solution,$solution), f.rating=coalesce(f.rating,$rating),
            f.reported_win=coalesce(f.reported_win,false) OR $won, f.short_code=coalesce(f.short_code,$code)
        WITH f, coalesce(f.created,false) AS created REMOVE f.created
        RETURN created, {SOLVED} AS solved"
    );
    let mut rows = state
        .graph
        .inner()
        .execute(
            query(&stmt)
                .param("hash", hash)
                .param("givens", board.givens.replace('0', "."))
                .param("difficulty", tier(&board.difficulty))
                .param("won", report.won)
                .param("code", board.short_code)
                .param("solution", board.solution)
                .param("rating", board.rating),
        )
        .await?;
    let row = rows
        .next()
        .await?
        .ok_or_else(|| ApiError::Internal("Missing catalog receipt".into()))?;
    Ok(Json(Receipt {
        created: row
            .get("created")
            .map_err(|e| ApiError::Internal(e.to_string()))?,
        solved: row
            .get("solved")
            .map_err(|e| ApiError::Internal(e.to_string()))?,
    }))
}

// Old results and shares used several hash formats. Link them by their actual
// givens. Recover a missing answer once in the worker, never on a read request.
pub async fn backfill(graph: &Graph) -> ApiResult<usize> {
    let mut work = 0;
    for label in ["Puzzle", "Share"] {
        let mut rows = graph
            .execute(query(&format!(
                "MATCH (s:{label}) WHERE NOT (s)-[:INDEXED_AS]->()
            AND s.puzzle_string IS NOT NULL RETURN elementId(s) AS id, s.puzzle_string AS givens,
            s.solution_string AS answer, s.difficulty AS difficulty LIMIT 64"
            )))
            .await?;
        while let Some(row) = rows.next().await? {
            let id: String = row
                .get("id")
                .map_err(|e| ApiError::Internal(e.to_string()))?;
            let givens: String = row
                .get("givens")
                .map_err(|e| ApiError::Internal(e.to_string()))?;
            let answer: Option<String> = row
                .get("answer")
                .map_err(|e| ApiError::Internal(e.to_string()))?;
            let difficulty: Option<String> = row
                .get("difficulty")
                .map_err(|e| ApiError::Internal(e.to_string()))?;
            let answer = answer.filter(|s| valid_solution(&givens, s));
            graph
                .run(
                    query(
                        "MATCH (s) WHERE elementId(s)=$id MERGE (f:FoundPuzzle {hash:$hash})
                ON CREATE SET f.givens=replace(s.puzzle_string,'0','.')
                SET f.difficulty=coalesce(f.difficulty,$diff)
                SET f.short_code=coalesce(f.short_code,CASE WHEN size(s.short_code)=8 THEN s.short_code END),
                    f.solution=coalesce(f.solution,$answer),
                    f.rating=coalesce(f.rating,CASE WHEN s.se_rating > 0 THEN s.se_rating END)
                MERGE (s)-[:INDEXED_AS]->(f)",
                    )
                    .param("id", id)
                    .param("hash", key(&givens))
                    .param("diff", difficulty.as_deref().and_then(tier))
                    .param("answer", answer),
                )
                .await?;
            work += 1;
        }
    }
    // A later migration batch may already hold the answer under another legacy ID.
    if work > 0 {
        return Ok(work);
    }
    let mut rows = graph.execute(query("MATCH (f:FoundPuzzle) WHERE (f.solution IS NULL OR f.rating IS NULL OR f.difficulty IS NULL)
        AND f.invalid IS NULL RETURN f.hash AS hash, f.givens AS givens, f.solution AS existing_solution, (f.rating IS NULL OR f.difficulty IS NULL) AS needs_rating LIMIT 32")).await?;
    while let Some(row) = rows.next().await? {
        let hash: String = row
            .get("hash")
            .map_err(|e| ApiError::Internal(e.to_string()))?;
        let givens: String = row
            .get("givens")
            .map_err(|e| ApiError::Internal(e.to_string()))?;
        let needs_rating: bool = row
            .get("needs_rating")
            .map_err(|e| ApiError::Internal(e.to_string()))?;
        let existing: Option<String> = row
            .get("existing_solution")
            .map_err(|e| ApiError::Internal(e.to_string()))?;
        let answer = tokio::task::spawn_blocking(move || {
            if !valid_givens(&givens) {
                return None;
            }
            let grid = Grid::from_string(&givens)?;
            let solved = existing.or_else(|| Solver.solve(&grid).map(|g| g.to_string_compact()))?;
            Some((solved, needs_rating.then(|| Solver.analyze(&grid))))
        })
        .await
        .map_err(|e| ApiError::Internal(e.to_string()))?;
        if let Some((solution, analysis)) = answer {
            let rating = analysis.map(|(_, r)| r as f64);
            let difficulty = analysis.map(|(t, _)| t.to_string());
            graph.run(query("MATCH (f:FoundPuzzle {hash:$hash}) SET f.solution=coalesce(f.solution,$solution),
                f.rating=coalesce(f.rating,$rating), f.difficulty=coalesce(f.difficulty,$diff)").param("diff", difficulty).param("hash", hash).param("solution", solution).param("rating", rating)).await?;
        } else {
            graph
                .run(
                    query("MATCH (f:FoundPuzzle {hash:$hash}) SET f.invalid=true")
                        .param("hash", hash),
                )
                .await?;
        }
        work += 1;
    }
    Ok(work)
}

pub async fn maintain(graph: Graph) {
    loop {
        match backfill(&graph).await {
            Ok(0) => (),
            Ok(_) => continue,
            Err(error) => tracing::warn!(%error, "catalog backfill will retry"),
        }
        tokio::time::sleep(Duration::from_secs(15)).await;
    }
}
