<script lang="ts">
	import BuildGallery from '$lib/components/BuildGallery.svelte';
	import SeoHead from '$lib/components/SeoHead.svelte';
</script>

<SeoHead
	title="About Ukodus — Sudoku Hints, Ratings and the Galaxy"
	description="Ukodus is an open-source Sudoku project with 46 solving techniques, 8 difficulty tiers, progressive hints with logical proofs, and a unique Galaxy visualization. No ads, no accounts."
	url="https://ukodus.now/about/"
	image="https://ukodus.now/assets/share/about.jpg"
	imageAlt="About Ukodus. The Rust engine in the browser, iOS and the terminal."
	jsonLd={{
		'@context': 'https://schema.org',
		'@type': 'AboutPage',
		name: 'About Ukodus',
		url: 'https://ukodus.now/about/'
	}}
/>

<main id="main-content" tabindex="-1" class="wrap study-main about">
	<section class="study-head"><div class="study-copy">
		<h1>Why <em>Ukodus?</em></h1>
		<p class="lead">
			Ukodus is an open-source Sudoku platform with 46 techniques in its solver catalog,
			technique-based difficulty ratings, progressive hints that teach you real solving logic,
			and a Galaxy map of puzzles grouped by solving technique. You can play without an account.
		</p>
		<div class="cta">
			<a class="btn primary" href="/play/">
				<span class="dot" aria-hidden="true"></span>
				Play Now
			</a>
			<a class="btn" href="/galaxy/">Explore Galaxy</a>
		</div>
	</div><BuildGallery /></section>

	<section class="section about-section">
		<h2>Ukodus features</h2>
		<p>The engine solves the puzzle and records the most difficult technique it used.
			Two puzzles with the same number of clues can receive different
			<a href="/difficulty/">difficulty ratings</a>.</p>
		<!-- svelte-ignore a11y_no_noninteractive_tabindex (Scrollable tables need keyboard focus.) -->
		<div class="table-wrap" tabindex="0" role="region" aria-label="Ukodus features">
			<table class="data-table compare-table">
				<thead>
					<tr>
						<th>Feature</th>
						<th>Ukodus</th>
					</tr>
				</thead>
				<tbody>
					<tr><td>Solving techniques</td><td>46 catalogued techniques</td></tr>
					<tr><td>Difficulty scale</td><td>SE-inspired engine scores</td></tr>
					<tr><td>Difficulty tiers</td><td>8 tiers (Beginner to Extreme)</td></tr>
					<tr><td>Hint system</td><td>Progressive: technique name, involved cells, full logical proof</td></tr>
					<tr><td>Puzzle visualization</td><td>Galaxy: interactive constellation atlas</td></tr>
					<tr><td>Cross-platform sharing</td><td>8-character codes (web, iOS, TUI)</td></tr>
					<tr><td>Account required</td><td>No</td></tr>
					<tr><td>Ads</td><td>None</td></tr>
					<tr><td>Open source</td><td>Yes (Rust, MIT license)</td></tr>
					<tr><td>Engine</td><td>Rust + WebAssembly</td></tr>
				</tbody>
			</table>
		</div>
	</section>

	<section class="section about-section">
		<h2>46 solving techniques</h2>
		<p>
			The Ukodus engine catalog includes logical patterns, verified Arithmetic Counting,
			legacy technique names, and a backtracking fallback. Puzzle scores reflect the hardest
			technique used by the solver on an <a href="/techniques/">SE-inspired engine scale</a>.
		</p>
		<p>
			The 46 techniques are organized into 10 families: Singles, Pairs & Triples, Intersections,
			Fish (from X-Wing to Kraken Fish), Wings, Chains, Rectangles, Almost Locked Sets (ALS),
			Forcing Chains, and specialized methods including Arithmetic Counting. Its 8.5 score is
			an uncalibrated estimate, with human solving difficulty still to be measured.
		</p>
		<p><a href="/techniques/">View the complete technique catalog with engine scores.</a></p>
	</section>

	<section class="section about-section">
		<h2>Hints that teach you</h2>
		<p>
			When you request a hint, Ukodus doesn't just reveal the answer. It shows you the solving
			technique in three progressive steps:
		</p>
		<ul>
			<li><strong>Step 1:</strong> The technique name (e.g. "X-Wing on digit 4")</li>
			<li><strong>Step 2:</strong> The involved cells highlighted on the board</li>
			<li><strong>Step 3:</strong> A full logical proof showing exactly why the elimination or placement is valid</li>
		</ul>
		<p>
			This means every hint is a learning opportunity. Over time, you'll recognize these
			patterns yourself and need fewer hints.
		</p>
	</section>

	<section class="section about-section">
		<h2>8 difficulty tiers</h2>
		<p>
			Ukodus offers <a href="/difficulty/">8 difficulty tiers</a>, each defined by the solving
			techniques required &mdash; not by how many clues are given:
		</p>
		<ul>
			<li><strong>Beginner</strong> (SE 1.5-2.0) &mdash; Hidden singles only</li>
			<li><strong>Easy</strong> (SE 2.0-2.5) &mdash; Naked singles</li>
			<li><strong>Medium</strong> (SE 2.5-3.4) &mdash; Pairs and intersections</li>
			<li><strong>Intermediate</strong> (SE 3.4-3.8) &mdash; Hidden triples, basic fish</li>
			<li><strong>Hard</strong> (SE 3.8-4.5) &mdash; Box/line reduction, wings</li>
			<li><strong>Expert</strong> (SE 4.5-5.5) &mdash; Fish, rectangles, advanced wings</li>
			<li><strong>Master</strong> (SE 5.5-7.0) &mdash; Chains, ALS, Medusa (secret tier)</li>
			<li><strong>Extreme</strong> (SE 7.0-11.0) &mdash; Forcing chains, backtracking (secret tier)</li>
		</ul>
	</section>

	<section class="section about-section">
		<h2>The Sudoku Galaxy</h2><a class="about-map" href="/galaxy/" aria-label="Explore the interactive puzzle atlas"><img loading="lazy" src="/assets/galaxy-atlas.webp" width="1206" height="427" alt="Connected Sudoku puzzles in the Galaxy constellation map"/></a>
		<p>
			The <a href="/galaxy/">Galaxy</a> is an interactive night-sky atlas where catalogued
			puzzles appear as bright stars. Constellations group puzzles by solving technique family,
			with connections showing catalog relationships or a shared named technique. New puzzles
			appear through live updates. Zoom, pan, filter by technique, and select a bright star
			to see its profile and play it. The faint background stars are decorative.
		</p>
	</section>

	<section class="section about-section">
		<h2>Built with Rust + WebAssembly</h2>
		<p>
			The engine is written in Rust and compiles to WebAssembly for the browser, native code
			for iOS (via UniFFI), and a terminal UI. The same solver, generator, and technique engine
			powers all three platforms &mdash; if you share a puzzle code between web and iOS, it's the
			exact same puzzle solved by the exact same engine.
		</p>
		<p>
			The full source is available at
			<a href="https://github.com/kcirtapfromspace/sudoku">github.com/kcirtapfromspace/sudoku</a>
			under the MIT license.
		</p>
	</section>

	<section class="section about-section">
		<h2>Frequently asked questions</h2>

		<details class="faq-item"><summary>How much does Ukodus cost?</summary>
			<p>The browser game is free. The native iPhone and iPad app is a paid download. See the <a href="https://apps.apple.com/us/app/ukodus/id6758485043">App Store listing</a> for your local price.</p>
		</details>

		<details class="faq-item"><summary>Do I need to create an account?</summary>
			<p>No. Just open <a href="/play/">ukodus.now/play</a> and start playing. Your progress saves to your browser's localStorage. For leaderboards, you pick a 3-6 character tag (like "ACE") &mdash; no email or password.</p>
		</details>

		<details class="faq-item"><summary>What makes the difficulty rating accurate?</summary>
			<p>Ukodus rates puzzles using an engine scale inspired by Sudoku Explainer (SE), based on the hardest technique used by its solver. The catalog includes a backtracking fallback. Arithmetic Counting's 8.5 score is uncalibrated.</p>
		</details>

		<details class="faq-item"><summary>How does the hint system work?</summary>
			<p>Press <kbd>?</kbd> for a hint. The first press shows the technique name. Press again to see the involved cells highlighted. Press again for the full logical proof. Press <kbd>!</kbd> to apply the hint to the board.</p>
		</details>

		<details class="faq-item"><summary>Can I share puzzles?</summary>
			<p>Yes. Click Share to get an 8-character code (like <code>M1A2B3C4</code>) or a URL. The code works across the web app, iOS app, and terminal UI &mdash; same engine, same puzzle.</p>
		</details>

		<details class="faq-item"><summary>What are the "secret" difficulty tiers?</summary>
			<p>Master (SE 5.5-7.0) and Extreme (SE 7.0-11.0) are hidden by default. They require advanced techniques like forcing chains, ALS chains, and 3D Medusa. They can be unlocked in the difficulty selection menu.</p>
		</details>

		<details class="faq-item"><summary>Is there an iOS app?</summary>
			<p>Yes. The iOS app uses the same Rust engine compiled to native code via UniFFI. It supports Game Center leaderboards and iCloud sync.</p>
		</details>

		<details class="faq-item"><summary>Where does my progress go?</summary>
			<p>The browser saves your board and player ID locally. Ukodus uses submitted game results for puzzle statistics and leaderboards. See our <a href="/privacy/">privacy policy</a> for details.</p>
		</details>
	</section>

	<section class="section" style="text-align: center; padding: 30px 0;">
		<div class="cta">
			<a class="btn primary" href="/play/">
				<span class="dot" aria-hidden="true"></span>
				Start Playing
			</a>
			<a class="btn" href="/techniques/">View 46 Techniques</a>
			<a class="btn" href="/galaxy/">Explore Galaxy</a>
			<a class="btn" href="https://apps.apple.com/us/app/sudoku/id6758485043">Download iOS App</a>
		</div>
	</section>
</main>

<style>
	.about-section p, .about-section li { max-width: 68ch; }
	.about-section ul { padding-left: 24px; }
	.compare-table { width: 100%; }
	.compare-table td:nth-child(2) { color: var(--ink); font-weight: 500; }
	.faq-item { max-width: 68ch; padding: 24px 0; border-bottom: 1px solid var(--border); }
	.faq-item:last-child { border-bottom: 0; }

	.faq-item p { margin: 0; color: var(--muted); line-height: 1.8; }

 .faq-item{border-block-start:1px solid var(--border);padding:0;margin:0}.faq-item summary{display:flex;justify-content:space-between;align-items:center;min-height:50px;cursor:pointer;font:550 16px var(--sans)}.faq-item summary::after{content:'+'}.faq-item[open] summary::after{content:'−'}.faq-item p{margin:0 0 16px;line-height:1.65;max-width:65ch}.faq-item summary::-webkit-details-marker{display:none}

 .about-map{display:block;max-width:65ch;overflow:hidden}.about-map img{display:block;width:100%;height:auto;transition:transform .4s}.about-map:hover img{transform:scale(1.035)}
 @media(min-width:820px){.about-section{display:grid;grid-template-columns:minmax(180px,.66fr) minmax(0,1.34fr);gap:12px clamp(24px,4vw,65px);align-items:start}.about-section>h2{grid-column:1;grid-row:1/3}.about-section>:not(h2){grid-column:2}.about-section .table-wrap{width:100%}.about-section .faq-item{max-width:none}.about-section>p{margin:0}}
</style>
