# Ukodus

A Sudoku puzzle universe -- play puzzles in the browser via WASM, explore the
technique galaxy as a force-directed graph, and let the analyzer map every
puzzle's solving path through a Neo4j knowledge graph.

```
                         +------------------+
                         |   ukodus.local   |
                         |  nginx ingress   |
                         +--------+---------+
                                  |
                 +----------------+----------------+
                 |                |                 |
          /api, /s           /galaxy             /play
                 |                |                 |
        +--------v--------+  +---v----+    +-------v-------+
        |   ukodus-api    |  |  CDN / |    |   Frontend    |
        |  (Axum, Rust)   |  | Static |    | (WASM solver) |
        |  port 3000      |  +---+----+    +-------+-------+
        +---+--------+----+      |                 |
            |        |           |          +------v------+
            |        |           +----------| sudoku-wasm |
            |        |                      +-------------+
       +----v---+ +--v--------+
       | Redis  | |   Neo4j   |
       | :6379  | |:7474/:7687|
       +--------+ +-----------+
                        ^
                        |
              +---------+---------+
              | ukodus-analyzer   |
              | (CronJob, 15min) |
              +-------------------+
```

## Prerequisites

- **Rust** 1.75+ with `wasm32-unknown-unknown` target
- **wasm-pack** (`cargo install wasm-pack`)
- **Docker** and **Docker Compose** v2
- **kubectl** (for Kubernetes deployment)
- **Argo CD** (optional, for GitOps)

## Quick Start (Docker Compose)

```bash
# Build WASM assets from the checked-in solver and browser sources
./scripts/build-wasm.sh

# Start all services
docker compose up --build -d

# Seed the technique graph
./scripts/seed-galaxy.sh docker

# Open in browser
open http://localhost:8080
```

## Kubernetes Deployment

### Manual

```bash
# Apply all manifests via Kustomize
kubectl apply -k k8s/

# Wait for pods
kubectl get pods -n ukodus -w

# Seed techniques
./scripts/seed-galaxy.sh k8s
```

### GitOps with Argo CD

```bash
# One-time: apply the Argo CD application
kubectl apply -f argocd/application.yaml

# Or use the full bootstrap script
./scripts/setup-local.sh
```

Argo CD watches the `k8s/` directory on `main` and auto-syncs changes.

### DNS Setup

Add to `/etc/hosts` (replace with your cluster IP):

```
192.168.150.174  ukodus.local
```

## Development

### Project Structure

```
ukodus/
  crates/
    ukodus-api/       # Axum REST API
      src/services/   # result_service.rs (anti-cheat + move log replay),
                      # galaxy_service.rs (graph queries)
    ukodus-analyzer/  # Batch puzzle analysis worker
  frontend/
    index.html        # Landing page
    play/             # WASM puzzle player
    galaxy/           # D3 technique galaxy visualization
    wasm/             # Built WASM artifacts
  k8s/                # Kubernetes manifests (Kustomize)
  argocd/             # Argo CD GitOps config
  scripts/            # Build and deployment utilities
```

### Updating sudoku-core

Native analysis and the browser game use the same checked-in source snapshot at
`vendor/sudoku-core`. Its `PROVENANCE.json` records the upstream base revision and
the SHA-256 of every included file, including the local residue-certificate and
replay changes. Builds do not require a sibling checkout or an unpublished git revision.

After reviewing and testing an updated solver checkout, refresh the snapshot and
rebuild the browser assets:

```bash
python3 scripts/vendor-sudoku-core.py --source ../sudoku-core
./scripts/build-wasm.sh
cargo test --workspace --locked
```

The browser adapter's upstream source and local changes are recorded in
`vendor/sudoku-wasm/UPSTREAM.md`. See [arithmetic certificates and replay](docs/arithmetic-integration.md)
for the proof format, offline commands, search limits, and browser API.

### iOS showcase media

Use genuine captures from Ukodus running on iOS for every phone presentation.
Use the simulator’s native display mask and Apple’s matching device artwork when
showing a handset. Future feature chapters use recordings of the actual controls.

The chapter films, three switchable handset recordings, full portrait tour, import
demonstration, and iPad landscape captures live in `frontend/static/assets/ios-native/`.
The recording source is Ukodus 1.1.7 at native revision `e36d680`. The iPhone
presentation uses the 1206 × 2622 simulator recording, Xcode’s matching iPhone 17
DeviceKit composite and the simulator’s own display mask. Its outer silhouette
comes from the alpha channel of that composite and display. The iPad appearances
are native captures of the same board.

The photo comparison aligns the original puzzle image with the board opened
after recognition, manual correction, and validation in Ukodus. The import film
shows the last correction and the transition into play. The box beside the opening handset magnifies the same video frame. Its static fallback, the chapter thumbnails, and both views of the corrected clue are crops of the native captures. See the [showcase review](docs/ios-showcase-review.md) for the comparison with Rex.

The guides use the same example board as the app showcase. The region study displays its solution. The naked-pair example uses column two after placing 5 at R5C5 and 2 at R5C2. The browser and terminal examples on the About page use real gameplay recordings with still posters. Page-specific share images and guide thumbnails use those captures and the rendered studies. The web fonts and their licenses are bundled under `frontend/static/assets/fonts/`.

### Building

```bash
# Build all Rust crates
cargo build --workspace

# Build WASM
./scripts/build-wasm.sh

# Run tests
cargo test --workspace
```

### Coverage

Run `./scripts/test-coverage.sh` for Rust integration coverage against disposable
Neo4j/Redis services, frontend coverage, type checks, a frontend build and a browser
smoke test using the real WASM engine. See
[coverage goals and reproduction instructions](docs/coverage-goals.md) for the
required thresholds, setup and report locations.

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/healthz` | Liveness probe |
| `GET` | `/readyz` | Readiness probe |
| `POST` | `/api/v1/results` | Submit game result |
| `GET` | `/api/v1/results/leaderboard` | Leaderboard (filterable by difficulty/puzzle) |
| `GET` | `/api/v1/puzzles/{hash}` | Get puzzle by hash |
| `GET` | `/api/v1/puzzles/{hash}/techniques` | Get techniques for a puzzle |
| `GET` | `/api/v1/galaxy/overview` | Galaxy overview (nodes + links) |
| `GET` | `/api/v1/galaxy/cluster/{family}` | Technique cluster by family |
| `GET` | `/api/v1/galaxy/neighbors/{hash}` | Puzzle neighbors in the graph |
| `GET` | `/api/v1/galaxy/stats` | Galaxy statistics |
| `GET` | `/api/v1/galaxy/recent` | Recently analyzed puzzles |
| `GET` | `/api/v1/techniques` | List all techniques |
| `GET` | `/api/v1/techniques/{name}/puzzles` | Puzzles using a technique |
| `POST` | `/api/v1/share` | Create a shared puzzle |
| `GET` | `/api/v1/share/{id}` | Get shared puzzle by ID |
| `GET` | `/api/v1/share/code/{short_code}` | Get shared puzzle by short code |
| `GET` | `/api/v1/share/recent` | Recent shared puzzles |
| `GET` | `/s/{id}` | Vanity redirect for shared puzzles |

### Anti-Cheat

The `POST /api/v1/results` endpoint accepts an optional `move_log` field containing
the player's move history. When present, the server replays the move log against the
puzzle to verify the submitted result is consistent with actual gameplay. This
prevents forged leaderboard submissions. Replay verification is handled by
`ResultService` in `crates/ukodus-api/src/services/result_service.rs`.

## Graph Data Model

The Neo4j knowledge graph captures the relationships between puzzles,
techniques, and solving paths:

```
(:Puzzle {code, difficulty, se_rating, clue_count})
    -[:REQUIRES]-> (:Technique {name, se_rating, tier, category})
    -[:SOLVED_BY]-> (:SolvePath {steps, duration_ms})

(:Technique)
    -[:DEPENDS_ON]-> (:Technique)
    -[:SAME_TIER]-> (:Technique)

(:SolvePath)
    -[:USES {step_number, eliminations}]-> (:Technique)
```

**Nodes:**
- **Puzzle** -- a generated Sudoku with its difficulty metadata
- **Technique** -- one of the 46 catalogued techniques, including Arithmetic Counting (whose engine score is uncalibrated)
- **SolvePath** -- a recorded sequence of technique applications

**Relationships:**
- `REQUIRES` -- puzzle requires this technique to solve (no simpler path exists)
- `DEPENDS_ON` -- technique A is a prerequisite for technique B
- `USES` -- a solve path used this technique at a given step

## License

MIT
