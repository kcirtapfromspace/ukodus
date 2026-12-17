import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { stripVTControlCharacters } from 'node:util';
import { chromium } from 'playwright';
import { wasmAssetVersion } from './wasm-version.mjs';

// Exercise the production build and actual shipped WASM, including its module worker.
const root = fileURLToPath(new URL('../', import.meta.url));
const port = process.env.SMOKE_PORT || '4175';
const origin = `http://127.0.0.1:${port}`;
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', port, '--strictPort'], { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] });
let serverOutput = '';
let serverStdout = '';
server.stdout.on('data', chunk => { serverStdout += chunk; serverOutput += chunk; });
server.stderr.on('data', chunk => { serverOutput += chunk; });
/** @type {import('playwright').Browser | undefined} */
let browser;
try {
 for (let attempt = 0; ; attempt++) {
  if (server.exitCode !== null) throw new Error(`Preview exited: ${serverOutput}`);
  // An HTTP response alone could come from a different process using this port.
  // Wait for our strict-port preview process to announce its own listening URL.
  if (stripVTControlCharacters(serverStdout).includes(`${origin}/`)) {
   try { if ((await fetch(origin, { signal: AbortSignal.timeout(1000) })).ok) break; } catch { /* startup */ }
  }
  if (attempt >= 100) throw new Error(`Preview startup timed out: ${serverOutput}`);
  await new Promise(resolve => setTimeout(resolve, 100));
 }
 browser = await chromium.launch();
 // Search engines and fetch-only agents must receive the same guides without running scripts.
 const reader = await browser.newContext({ javaScriptEnabled: false, reducedMotion: 'reduce' });
 const staticPage = await reader.newPage();
 const sitemap = await reader.request.get(origin + '/sitemap.xml');
 const paths = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map(match => new URL(match[1]).pathname);
 assert.ok(paths.includes('/play/') && paths.includes('/galaxy/'));
 const shareImages = new Set();
 for (const path of paths) {
  const response = await staticPage.goto(origin + path, { waitUntil: 'domcontentloaded' });
  assert.equal(response?.status(), 200, path);
  assert.ok(await staticPage.title(), path);
  assert.equal(await staticPage.locator('link[rel="canonical"]').getAttribute('href'), 'https://ukodus.now' + path);
  assert.ok(await staticPage.locator('main h1').innerText(), path);
  assert.ok(await staticPage.locator('meta[name="description"]').getAttribute('content'), path);
  assert.ok(await staticPage.locator('a[href="/llms.txt"]').count(), path);
  const image = await staticPage.locator('meta[property="og:image"]').getAttribute('content');
  assert.ok(image && !shareImages.has(image), 'Each route should have its own social image: ' + path);
  shareImages.add(image);
  const card = await reader.request.get(origin + new URL(image).pathname);
  assert.ok(card.ok() && card.headers()['content-type']?.startsWith('image/'), path);
  if (path === '/play/') assert.match(await staticPage.locator('main').innerText(), /arrow keys/);
  if (path === '/galaxy/') assert.match(await staticPage.locator('main').innerText(), /solving techniques/);
 }
 await staticPage.setViewportSize({ width: 390, height: 844 });
 await staticPage.goto(origin);
 await staticPage.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Guides' }).waitFor();
 await staticPage.locator('.example summary').press('Enter');
 assert.ok(await staticPage.getByText('The center cell is 5.').isVisible());
 await staticPage.locator('.example summary').press('Enter');
 assert.equal(await staticPage.getByText('The center cell is 5.').isVisible(), false);
 await staticPage.goto(origin + '/how-to-play/');
 await staticPage.getByText('Column', { exact: true }).click();
 assert.ok(await staticPage.getByRole('radio', { name: 'Column' }).isChecked());
 await staticPage.goto(origin + '/techniques/');
 await staticPage.locator('.pair-study summary').press('Enter');
 assert.ok(await staticPage.getByText(/The pair reserves 1 and 5/).isVisible());
 await staticPage.goto(origin + '/difficulty/');
 await staticPage.locator('label[for="inspect-Expert"]').click();
 assert.ok(await staticPage.locator('.tier-reading:visible').getByText('4.5 – 5.5').isVisible());
 await staticPage.goto(origin + '/about/');
 await staticPage.locator('label[for="build-terminal"]').click();
 assert.equal(await staticPage.locator('.build-frame video:visible').getAttribute('src'), '/assets/demos/tui.mp4');
 await staticPage.goto(origin + '/privacy/');
 await staticPage.getByRole('navigation', { name: 'Privacy policy sections' }).getByRole('link', { name: 'Your rights' }).click();
 assert.equal(new URL(staticPage.url()).hash, '#rights');
 await staticPage.goto(origin + '/app/');
 await staticPage.getByRole('navigation', { name: 'App features' }).getByRole('link', { name: 'Difficulty' }).click();
 assert.ok(await staticPage.locator('#film-pace video[controls]').isVisible());
 await staticPage.locator('label[for="step-column"]').click();
 assert.ok(await staticPage.locator('.reason .column').isVisible());
 await staticPage.locator('label[for="look-dark"]').click();
 assert.ok(await staticPage.locator('#look-dark').isChecked());
 await staticPage.locator('label[for="read-after"]').click();
 assert.ok(await staticPage.getByText('30 clues · Unique solution').isVisible());
 await staticPage.locator('label[for="view-keys"]').click();
 assert.ok(await staticPage.locator('#view-keys').isChecked());
 await staticPage.locator('label[for="last-2"]').click();
 assert.ok(await staticPage.locator('#answer-2').isVisible());
 await staticPage.locator('label[for="last-5"]').click();
 assert.ok(await staticPage.getByRole('link', { name: 'Watch the native finish' }).isVisible());
 const movie = await staticPage.getByRole('link', { name: 'Watch the tour' }).getAttribute('href');
 const movieHeader = await reader.request.get(origin + movie, { headers: { Range: 'bytes=0-63' } });
 assert.ok(movieHeader.ok());
 assert.ok((await movieHeader.body()).includes(Buffer.from('ftyp')));
 await reader.close();
 const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
 /** @type {string[]} */
 const errors = [];
 /** @type {URL[]} */
 const wasmRequests = [];
 page.context().on('request', request => {
  const url = new URL(request.url());
  if (url.pathname.startsWith('/wasm/')) wasmRequests.push(url);
 });
 page.on('pageerror', error => errors.push(error.message));
 await page.addInitScript(() => {
  const NativeWorker = window.Worker;
  window.Worker = class extends NativeWorker {
   /** @param {string | URL} url @param {WorkerOptions} [options] */
   constructor(url, options) {
    super(url, options);
    this.addEventListener('message', event => {
     if (event.data.type === 'generated' || event.data.type === 'error') {
      sessionStorage.setItem('smoke_worker_result', JSON.stringify(event.data));
     }
    });
    this.addEventListener('error', event => sessionStorage.setItem('smoke_worker_error', event.message));
   }
  };
 });
 // Keep the controls usable on the narrowest supported layout.
 await page.setViewportSize({ width: 320, height: 720 });
 await page.emulateMedia({ reducedMotion: 'reduce' });
 await page.goto(origin + '/app/#film-share');
 const features = page.getByRole('navigation', { name: 'App features' });
 await page.locator('#film-share').waitFor({ state: 'visible' });
 assert.equal(await features.getByRole('link', { name: 'Puzzle sharing' }).getAttribute('aria-current'), 'true');
 assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
 const scrubber = await page.locator('#film-share').getByRole('slider').boundingBox();
 assert.ok(scrubber && scrubber.width >= 40, 'The scrubber must be usable on the square films');
 const shareFilm = page.locator('#film-share video');
 await page.getByRole('button', { name: /Puzzle QR code/ }).click();
 await page.waitForFunction(() => {
  const film = document.querySelector('#film-share video');
  return film instanceof HTMLVideoElement && film.paused && Math.abs(film.currentTime - 7.4) < 0.1 && !film.seeking;
 });
 assert.ok(await shareFilm.isVisible());
 await page.getByRole('button', { name: 'Next feature' }).click();
 assert.equal(new URL(page.url()).hash, '#film-finish');
 await page.getByRole('button', { name: 'Next feature' }).click();
 await page.locator('#film-hint').waitFor({ state: 'visible' });
 const phoneDemos = page.getByRole('navigation', { name: 'iPhone demos' });
 await phoneDemos.getByRole('link', { name: 'Notes' }).click();
 assert.equal(await page.locator('.phone video').getAttribute('src'), '/assets/ios-native/iphone-notes.mp4');
 const comparison = page.getByRole('slider', { name: 'Compare the original and imported grid' });
 await comparison.focus();
 await comparison.press('End');
 assert.equal(await comparison.getAttribute('aria-valuetext'), '100% original image');
 await page.getByRole('link', { name: 'Watch the import' }).click();
 const imported = page.getByRole('dialog', { name: 'Importing a puzzle' });
 await imported.waitFor();
 assert.equal(await imported.locator('video').getAttribute('src'), '/assets/ios-native/import.mp4');
 await imported.getByRole('button', { name: 'Close film' }).click();
 await imported.waitFor({ state: 'hidden' });
 await page.emulateMedia({ reducedMotion: 'no-preference' });
 await page.setViewportSize({ width: 1280, height: 900 });
 const puzzle = '530070000600195000098000060800060003400803001700020006060000280000419005000080079';
 await page.goto(`${origin}/play/?p=${puzzle}`);
 await page.getByRole('button', { name: 'Set player tag', exact: true }).click();
 await page.getByPlaceholder('ACE').fill('TESTER');
 await page.getByRole('button', { name: 'START', exact: true }).click();
 await page.locator('.loading').waitFor({ state: 'hidden' });
 await page.locator('#game-canvas').waitFor({ state: 'visible' });
 assert.equal(await page.title(), 'Ukodus — Play Sudoku');
 assert.equal(await page.evaluate(() => localStorage.getItem('ukodus_player_tag')), 'TESTER');
 const playerId = await page.evaluate(() => localStorage.getItem('ukodus_player_id'));
 assert.ok(playerId);
 // The actual worker must initialize the production WASM and return a usable puzzle.
 await page.waitForFunction(() => sessionStorage.getItem('smoke_worker_result') || sessionStorage.getItem('smoke_worker_error'), undefined, { timeout: 60000 });
 const workerError = await page.evaluate(() => sessionStorage.getItem('smoke_worker_error'));
 assert.equal(workerError, null);
 const generated = JSON.parse(await page.evaluate(() => sessionStorage.getItem('smoke_worker_result')) || '{}');
 assert.equal(generated.type, 'generated');
 assert.equal(generated.data.puzzle_string.length, 81);
 assert.equal(generated.data.solution_string.length, 81);
 for (const name of ['sudoku_wasm.js', 'sudoku_wasm_bg.wasm']) {
  const requests = wasmRequests.filter(url => url.pathname === `/wasm/${name}`);
  assert.ok(requests.length, `The game and worker must request ${name}`);
  assert.ok(requests.every(url => url.searchParams.get('v') === wasmAssetVersion),
   `${name} must use the current bundle's shared content hash`);
 }
 // Exercise version-two modular certificates in the actual shipped binary.
 // The fixture is the synthetic, satisfiable six-source research witness.
 const residueReplay = JSON.parse(await readFile(new URL('../tests/fixtures/arithmetic-residue-replay.json', import.meta.url), 'utf8'));
 const arithmetic = await page.evaluate(async ({ replay, version }) => {
  const wasm = await import(`/wasm/sudoku_wasm.js?v=${version}`);
  await wasm.default({ module_or_path: new URL(`/wasm/sudoku_wasm_bg.wasm?v=${version}`, location.origin) });
  const valid = wasm.verify_arithmetic_replay_json(JSON.stringify(replay));
  const changed = structuredClone(replay);
  changed.proof.terminal.Residue.modulus = 3;
  const tampered = wasm.verify_arithmetic_replay_json(JSON.stringify(changed));
  const exhausted = JSON.parse(wasm.search_arithmetic_json(JSON.stringify(replay.state),
   JSON.stringify({ max_sources: 6, max_weight: 2, beam_width: 64, max_combinations: 0 })));
  return { valid, tampered, exhausted };
 }, { replay: residueReplay, version: wasmAssetVersion });
 assert.equal(arithmetic.valid, true, 'Production WASM must replay the modulo-four certificate');
 assert.equal(arithmetic.tampered, false, 'Changing its modulus must invalidate the certificate');
 assert.equal(arithmetic.exhausted.budget_exhausted, true);
 assert.equal(arithmetic.exhausted.hint, null);
 await page.getByRole('button', { name: 'Toggle theme: light' }).click();
 await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark'
  && getComputedStyle(document.body).backgroundColor === 'rgb(21, 29, 48)');
 // Read a freshly emitted WASM state, never the save left by an earlier page.
 const captureGame = async () => {
  const serialized = await page.evaluate(() => {
   localStorage.removeItem('sudoku_save');
   window.dispatchEvent(new Event('beforeunload'));
   return localStorage.getItem('sudoku_save');
  });
  assert.ok(serialized, 'The live game must emit its current state');
  return JSON.parse(serialized);
 };
 // Read the engine's actual hint in the document, including the detailed view.
 await page.getByRole('button', { name: 'Hint', exact: true }).click();
 const hintPanel = page.getByRole('region', { name: 'Current hint' });
 await hintPanel.waitFor();
 assert.ok(await hintPanel.locator('h2').innerText());
 assert.ok(await hintPanel.locator('p').first().innerText());
 assert.match(await hintPanel.innerText(), /for details/);
 await page.locator('#game-canvas').press('?');
 assert.doesNotMatch(await hintPanel.innerText(), /for details/);
 await page.locator('#game-canvas').press('ArrowRight');
 await hintPanel.waitFor({ state: 'hidden' });
 const initialGame = await captureGame();
 const initialBoard = puzzle.replaceAll('0', '.');
 assert.equal(initialGame.puzzle, initialBoard);
 assert.equal(initialGame.current, initialBoard);
 // The engine starts with the center cell selected. Move to row 1, column 3,
 // an editable cell whose known solution is 4 (a given cell would ignore input).
 for (let row = initialGame.cursor_row; row > 0; row--) await page.locator('#game-canvas').press('ArrowUp');
 for (let col = initialGame.cursor_col; col > 2; col--) await page.locator('#game-canvas').press('ArrowLeft');
 for (let col = initialGame.cursor_col; col < 2; col++) await page.locator('#game-canvas').press('ArrowRight');
 await page.locator('#game-canvas').press('4');
 const playedGame = await captureGame();
 const playedBoard = `${initialBoard.slice(0, 2)}4${initialBoard.slice(3)}`;
 assert.equal(playedGame.current, playedBoard, 'Keyboard input must update the actual board');
 assert.equal(playedGame.mistakes, 0);
 // Reload invokes the real unload persistence handler and restores the same player/game.
 await page.evaluate(() => history.replaceState({}, '', '/play/'));
 await page.reload();
 await page.locator('.loading').waitFor({ state: 'hidden' });
 await page.locator('#game-canvas').waitFor({ state: 'visible' });
 const restoredGame = await captureGame();
 assert.equal(restoredGame.puzzle, playedGame.puzzle);
 assert.equal(restoredGame.current, playedBoard, 'Reload must restore the edited WASM board');
 assert.equal(restoredGame.cursor_row, 0);
 assert.equal(restoredGame.cursor_col, 2);
 // Make another move, then leave through SvelteKit navigation without manually
 // saving. This requires component teardown to persist the newly edited board.
 await page.locator('#game-canvas').press('ArrowRight');
 await page.locator('#game-canvas').press('6');
 const navigatedBoard = `${playedBoard.slice(0, 3)}6${playedBoard.slice(4)}`;
 await page.evaluate(() => { document.documentElement.dataset.smokeNavigation = 'same-document'; });
 await page.getByRole('link', { name: 'Home', exact: true }).click();
 await page.getByRole('heading', { name: 'Sudoku Galaxy', exact: true }).waitFor();
 assert.equal(await page.locator('html').getAttribute('data-smoke-navigation'), 'same-document');
 const navigationSave = JSON.parse(await page.evaluate(() => localStorage.getItem('sudoku_save')) || '{}');
 assert.equal(navigationSave.current, navigatedBoard, 'Leaving the game must save the last move');
 await page.getByRole('link', { name: 'Play', exact: true }).first().click();
 await page.locator('.loading').waitFor({ state: 'hidden' });
 await page.locator('#game-canvas').waitFor({ state: 'visible' });
 const returnedGame = await captureGame();
 assert.equal(returnedGame.puzzle, initialBoard);
 assert.equal(returnedGame.current, navigatedBoard, 'Returning to Play must restore the latest board');
 const saved = await page.evaluate(() => ({ game: localStorage.getItem('sudoku_save'), stats: localStorage.getItem('sudoku_stats'), id: localStorage.getItem('ukodus_player_id'), theme: localStorage.getItem('ukodus_theme') }));
 assert.equal(saved.id, playerId);
 assert.equal(saved.theme, 'dark');
 assert.ok(saved.game); assert.ok(saved.stats);
 assert.doesNotThrow(() => JSON.parse(saved.game || ''));
 assert.doesNotThrow(() => JSON.parse(saved.stats || ''));
 assert.equal(await page.getByPlaceholder('ACE').count(), 0);
 // Unlock on the live board, then follow client-side links without reloading.
 const konami = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
 assert.equal(returnedGame.secrets_unlocked, false);
 for (const key of konami) await page.locator('#game-canvas').press(key);
 assert.equal(await page.evaluate(() => localStorage.getItem('ukodus_secrets')), '1');
 assert.equal((await captureGame()).secrets_unlocked, true);
 await page.locator('#primary-navigation a[href="/how-to-play/"]').click();
 await page.getByRole('heading', { name: 'Master and Extreme' }).waitFor();
 await page.locator('.guide-nav a[href="/techniques/"]').click();
 await page.locator('#chains').waitFor();
 await page.locator('.guide-nav a[href="/difficulty/"]').click();
 await page.getByRole('heading', { name: '8 Difficulty Tiers' }).waitFor();
 assert.equal(await page.locator('html').getAttribute('data-smoke-navigation'), 'same-document');
 // Visit the prerendered Galaxy directly and verify that hydration enables its map and controls.
 const star = { id: 'smoke', puzzle_hash: 'smoke', short_code: 'M1A2B3C4', difficulty: 'Easy',
  se_rating: 2.3, techniques: ['NakedSingle'], play_count: 4 };
 await page.route('**/api/v1/galaxy/overview', route => route.fulfill({ json: { nodes: [star], edges: [] } }));
 await page.route('**/api/v1/galaxy/stats', route => route.fulfill({ json: { total_puzzles: 1, total_plays: 4 } }));
 await page.locator('#primary-navigation a[href="/galaxy/"]').click();
 await page.locator('.constellation-rail').getByText('Chains', { exact: true }).waitFor();
 assert.equal(await page.locator('html').getAttribute('data-smoke-navigation'), 'same-document');
 await page.reload();
 await page.locator('.constellation-rail').getByText('Chains', { exact: true }).waitFor();
 await page.getByRole('button', { name: 'Puzzle M1A2B3C4, Easy, 4 plays' }).waitFor();
 await page.getByRole('button', { name: 'Filter sky' }).click();
 await page.getByRole('complementary', { name: 'Galaxy filters' }).waitFor();
 assert.deepEqual(errors, []);
 console.log('Browser smoke passed for the sitemap without JavaScript, the interactive Galaxy, WASM gameplay, proof replay, and saved boards.');
} finally {
 await browser?.close();
 if (server.exitCode === null) {
  server.kill('SIGTERM');
  await once(server, 'exit');
 }
}
