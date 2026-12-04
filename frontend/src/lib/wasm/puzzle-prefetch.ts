export interface PregeneratedPuzzle {
	puzzle_hash: string;
	puzzle_string: string;
	solution_string: string;
	difficulty: string;
	se_rating: number;
	short_code: string;
}

// Persist discoveries before handing them to a player. A closed tab or a lost
// connection must not discard a board the worker already generated.
const pendingPrefix = 'ukodus_pending_discovery_';
let publishing = false;

async function publishDiscoveries() {
	if (publishing) return;
	publishing = true;
	try {
		// Read one key at a time so discoveries added during a PUT are included.
		for (let key = Object.keys(localStorage).find(k => k.startsWith(pendingPrefix));
			key; key = Object.keys(localStorage).find(k => k.startsWith(pendingPrefix))) {
			const body = localStorage.getItem(key);
			if (!body) return;
			const response = await fetch('/api/v1/catalog/' + key.slice(pendingPrefix.length), {
				method: 'PUT', headers: { 'Content-Type': 'application/json' }, body
			});
			if (!response.ok && response.status !== 400) return;
			localStorage.removeItem(key);
		}
	} catch { /* Retry the next time a worker starts or completes. */ } finally { publishing = false; }
}

function recordDiscovery(puzzle: PregeneratedPuzzle) {
	try {
		localStorage.setItem(pendingPrefix + puzzle.puzzle_hash, JSON.stringify({
			hash: puzzle.puzzle_hash, givens: puzzle.puzzle_string, solution: puzzle.solution_string,
			difficulty: puzzle.difficulty, rating: puzzle.se_rating, short_code: puzzle.short_code || null
		}));
	} catch { /* Storage may be unavailable in a private browser. */ }
	publishDiscoveries();
}

class PuzzlePrefetch {
	private worker: Worker | null = null;
	private cache: Map<string, PregeneratedPuzzle> = new Map();
	private pending: Map<string, Array<{ resolve: (p: PregeneratedPuzzle) => void; reject: (error: Error) => void }>> = new Map();

	/** Start worker and begin generating for a difficulty. */
	warmup(difficulty: string): void {
		if (this.cache.has(difficulty)) return;
		if (this.pending.has(difficulty)) return;
		this.ensureWorker();
		this.pending.set(difficulty, []);
		this.worker!.postMessage({ type: 'generate', difficulty });
	}

	/** Get cached puzzle (removes from cache), or null if not ready. */
	take(difficulty: string): PregeneratedPuzzle | null {
		const cached = this.cache.get(difficulty);
		if (cached) {
			this.cache.delete(difficulty);
			return cached;
		}
		return null;
	}

	/** Wait for a puzzle of the given difficulty (triggers generation if needed). */
	async get(difficulty: string): Promise<PregeneratedPuzzle> {
		const cached = this.take(difficulty);
		if (cached) return cached;

		this.ensureWorker();

		return new Promise<PregeneratedPuzzle>((resolve, reject) => {
			const waiters = this.pending.get(difficulty);
			if (waiters) {
				waiters.push({ resolve, reject });
			} else {
				this.pending.set(difficulty, [{ resolve, reject }]);
				this.worker!.postMessage({ type: 'generate', difficulty });
			}
		});
	}

	/** Shut down worker. */
	destroy(): void {
		if (this.worker) {
			this.worker.terminate();
			this.worker = null;
		}
		this.cache.clear();
		for (const waiters of this.pending.values()) {
			for (const waiter of waiters) waiter.reject(new Error('Puzzle generation stopped'));
		}
		this.pending.clear();
	}

	private ensureWorker(): void {
		if (this.worker) return;
		publishDiscoveries();
		this.worker = new Worker(
			new URL('./puzzle-worker.ts', import.meta.url),
			{ type: 'module' }
		);
		this.worker.onmessage = (e: MessageEvent) => {
			const { type, data, difficulty } = e.data;
			if (type === 'generated') {
				const puzzle = data as PregeneratedPuzzle;
				recordDiscovery(puzzle);
				const waiters = this.pending.get(difficulty);
				this.pending.delete(difficulty);
				if (waiters && waiters.length > 0) {
					for (const waiter of waiters) waiter.resolve(puzzle);
				} else {
					this.cache.set(difficulty, puzzle);
				}
			} else if (type === 'error') {
				const waiters = this.pending.get(difficulty) || [];
				this.pending.delete(difficulty);
				for (const waiter of waiters) waiter.reject(new Error('Puzzle generation failed'));
			}
		};
		this.worker.onerror = () => this.destroy();
	}
}

export const puzzlePrefetch = new PuzzlePrefetch();
