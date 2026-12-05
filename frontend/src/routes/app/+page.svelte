<script lang="ts">
	import SeoHead from '$lib/components/SeoHead.svelte';
	import AppHero from '$lib/components/ios/AppHero.svelte';
	import AppTour from '$lib/components/ios/AppTour.svelte';
	import HintWalkthrough from '$lib/components/ios/HintWalkthrough.svelte';
	import DeviceGallery from '$lib/components/ios/DeviceGallery.svelte';
	import ImportShowcase from '$lib/components/ios/ImportShowcase.svelte';
	const storeUrl = 'https://apps.apple.com/us/app/ukodus/id6758485043';
</script>

<SeoHead
	title="Ukodus for iPhone and iPad — See Sudoku in motion"
	description="Watch the native Ukodus Sudoku app in action. Try guided hints and pencil marks, compare an imported puzzle with the original, and see the native iPad layout."
	url="https://ukodus.now/app/"
	image="https://ukodus.now/assets/ios-native/grid-cover.jpg" imageAlt="Ukodus on iPhone and its synchronized center-box close-up."
	jsonLd={[
		{
			'@context': 'https://schema.org',
			'@type': 'MobileApplication',
			name: 'Ukodus.',
			operatingSystem: 'iOS, iPadOS',
			applicationCategory: 'GameApplication',
			url: 'https://ukodus.now/app/',
			downloadUrl: storeUrl,
			screenshot: 'https://ukodus.now/assets/ios-native/hint-screen.webp',
			description:
				'Native Sudoku for iPhone and iPad with pencil marks, guided hints, and technique-based difficulty.'
		},
		{
			'@context': 'https://schema.org',
			'@type': 'VideoObject',
			name: 'Ukodus on iOS',
			description:
				'Choose a difficulty, pencil in candidates, undo a move, place a guided hint, share a puzzle, and see the final statistics.',
			thumbnailUrl: 'https://ukodus.now/assets/ios-native/grid-cover.jpg',
			contentUrl: 'https://ukodus.now/assets/ios-native/ukodus-tour.mp4',
			uploadDate: '2026-12-04T19:10:00-07:00',
			duration: 'PT48.67S'
		},
		{
			'@context': 'https://schema.org',
			'@type': 'VideoObject',
			name: 'Importing a puzzle into Ukodus',
			description:
				'Review the digits read from a saved puzzle image, correct a square, validate the solution and open the game on iPhone.',
			thumbnailUrl: 'https://ukodus.now/assets/ios-native/import.webp',
			contentUrl: 'https://ukodus.now/assets/ios-native/import.mp4',
			uploadDate: '2026-12-04T19:35:00-07:00',
			duration: 'PT12.67S'
		}
	]}
/>

<main id="main-content" tabindex="-1" class="app-page">
	<AppHero />
	<AppTour />
	<HintWalkthrough />
	<ImportShowcase />
	<DeviceGallery />
	<section class="closing" id="engine" aria-labelledby="closing-title">
		<div class="wrap closing-inner">
			<div class="puzzle-finish" role="group" aria-labelledby="closing-title">
				{#each [2, 5, 9] as digit}<input
						type="radio"
						name="last-square"
						id={'last-' + digit}
						aria-describedby={'answer-' + digit}
					/>{/each}
				<p class="finish-label">Final row · R1</p>
				<h2 id="closing-title">One square <em>left.</em></h2>
				<div
					class="final-row"
					role="img"
					aria-label="Find the digit before 3, 4, 6, 7, 8, 9, 1, 2 in this row"
				>
					<span class="blank"><i>?</i><b>5</b></span>{#each '34678912' as digit, i}<span
							class={'clue digit-' + digit}
							style={'--i:' + i}>{digit}</span
						>{/each}
				</div>
				<div class="answer-line">
					<div class="answers" role="group" aria-label="Choose the missing digit">
						{#each [2, 5, 9] as digit}<label for={'last-' + digit}>{digit}</label>{/each}
					</div>
					<div class="feedback" aria-live="polite">
						<span class="prompt">Which digit fits?</span><span id="answer-2"
							>There’s already a 2 at the end of the row.</span
						><span id="answer-5"
							>Five completes the row. <a href="#film-finish">Watch the native finish ↗</a></span
						><span id="answer-9">There’s already a 9 in the seventh square.</span>
					</div>
				</div>
			</div>
			<div class="signoff">
				<img src="/assets/icon-72.png" alt="" width="66" height="66" loading="lazy" />
				<strong>Ukodus.</strong>
			</div>

			<div class="links">
				<a class="btn primary" href={storeUrl}
					>View on the App Store <span aria-hidden="true">↗</span></a
				><a class="text-action" href="/play/">Play in browser <span aria-hidden="true">→</span></a>
			</div>
			<details id="demos">
				<summary>Explore the Sudoku engine</summary>
				<p>
					The Rust engine checks each puzzle for a unique solution and rates it by the techniques
					needed to solve it.
				</p>
				<div class="engine-links">
					<a href="/difficulty/">Difficulty ratings</a><a href="/techniques/">Solving techniques</a
					><a href="https://github.com/kcirtapfromspace/sudoku-core">Source code</a><a
						href="/assets/demos/ios-demo.mp4">Full-screen gameplay recording</a
					><a href="/assets/demos/tui.mp4">Terminal demo</a><a href="/assets/demos/wasm.mp4"
						>WebAssembly demo</a
					>
				</div>
			</details>
		</div>
	</section>
</main>

<style>
	.app-page {
		padding: 0;
	}
	.closing {
		background: var(--paper2);
	}
	.closing-inner {
		display: grid;
		grid-template-columns: 1fr auto;
		align-items: center;
		gap: 25px;
		padding-block: clamp(45px, 5.5vw, 82px);
	}
	.signoff {
		display: flex;
		align-items: center;
		gap: clamp(12px, 2.2vw, 32px);
	}
	.signoff img {
		border-radius: 15px;
		width: clamp(48px, 5vw, 70px);
		height: auto;
	}
	h2 {
		margin: 0;
		font: 470 clamp(41px, 5.4vw, 83px)/1 var(--serif);
		letter-spacing: -0.06em;
	}
	p {
		margin: 0;
		color: var(--muted);
		line-height: 1.55;
	}
	.links,
	.engine-links {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 3px 22px;
	}
	.links .btn {
		border-radius: 30px;
	}
	details {
		grid-column: 1/-1;
		border-top: 1px solid var(--border);
		font-size: 13px;
	}
	summary {
		padding: 15px 0;
		cursor: pointer;
		color: var(--muted);
	}
	.engine-links a {
		display: inline-flex;
		align-items: center;
		min-height: 42px;
		text-decoration: underline;
		text-underline-offset: 4px;
	}
	@media (max-width: 770px) {
		.closing-inner {
			grid-template-columns: 1fr;
			gap: 16px;
		}
	}

	.closing {
		background: #162d55;
		color: #f9f6e9;
	}
	.closing-inner {
		gap: 25px;
		grid-template-columns: 1fr auto;
	}
	.puzzle-finish {
		grid-column: 1/-1;
		position: relative;
	}
	.puzzle-finish input {
		position: absolute;
		width: 1px;
		height: 1px;
		opacity: 0;
	}
	.finish-label {
		font: 550 12px var(--mono);
		color: #c8d9ee;
		margin: 0 0 12px;
	}
	h2 {
		color: inherit;
		font-size: clamp(53px, 7.8vw, 118px);
	}
	h2 em {
		color: #ddef9e;
		font-weight: 420;
	}
	.final-row {
		display: grid;
		grid-template-columns: repeat(9, minmax(0, 1fr));
		margin-top: clamp(17px, 2.3vw, 36px);
		border: 1px solid #aabbd1;
		background: #f9f6ea;
		color: #263c56;
	}
	.final-row span {
		display: grid;
		place-items: center;
		border-right: 1px solid #aab6bc;
		min-width: 0;
		aspect-ratio: 1.15;
		font: 450 clamp(23px, 5.6vw, 96px)/1 var(--serif);
		font-variant-numeric: lining-nums;
	}
	.final-row span:nth-child(3n) {
		border-right: 2px solid #34465e;
	}
	.final-row span:last-child {
		border: 0;
	}
	.blank {
		background: #d8e3ff;
		color: #294fad;
	}
	.blank i {
		font-style: normal;
	}
	.blank b {
		display: none;
		font-weight: 490;
	}
	.answer-line {
		display: flex;
		align-items: center;
		gap: 15px;
		margin-top: 12px;
		min-height: 45px;
	}
	.answers {
		display: flex;
		gap: 4px;
	}
	.answers label {
		display: grid;
		place-items: center;
		cursor: pointer;
		width: 44px;
		height: 42px;
		border: 1px solid #aebed5;
		border-radius: 5px;
		font: 550 18px var(--sans);
	}
	.feedback {
		color: #e8edf7;
		font: 500 14px/1.35 var(--sans);
	}
	.feedback span:not(.prompt),
	#last-5:checked ~ .final-row .blank i,
	.puzzle-finish:has(input:checked) .prompt {
		display: none;
	}
	#last-2:checked ~ .answer-line #answer-2,
	#last-5:checked ~ .answer-line #answer-5,
	#last-9:checked ~ .answer-line #answer-9,
	#last-5:checked ~ .final-row .blank b {
		display: inline;
	}
	#last-2:checked ~ .final-row .digit-2,
	#last-9:checked ~ .final-row .digit-9 {
		background: #ffdaa6;
		color: #432c1d;
	}
	#last-5:checked ~ .final-row .blank {
		background: #daef9a;
		color: #193b2b;
	}
	#last-2:checked ~ .answer-line [for='last-2'],
	#last-5:checked ~ .answer-line [for='last-5'],
	#last-9:checked ~ .answer-line [for='last-9'] {
		background: #e8eefc;
		color: #18304f;
	}
	#last-2:focus-visible ~ .answer-line [for='last-2'],
	#last-5:focus-visible ~ .answer-line [for='last-5'],
	#last-9:focus-visible ~ .answer-line [for='last-9'] {
		outline: 2px solid white;
		outline-offset: 3px;
	}
	.signoff {
		gap: 10px;
	}
	.signoff img {
		width: 34px;
		border-radius: 8px;
	}
	.signoff strong {
		font: 550 25px var(--serif);
	}
	.links .btn {
		color: #172d4d;
		background: #f7f5ec;
	}
	.links .text-action,
	.engine-links a {
		color: #e7f0fc;
	}
	details {
		border-color: #657993;
	}
	summary,
	details p {
		color: #ccdaec;
	}
	@media (prefers-reduced-motion: no-preference) {
		#last-5:checked ~ .final-row .clue {
			animation: verify 0.48s ease-out both;
			animation-delay: calc(var(--i) * 45ms);
		}
		@keyframes verify {
			0% {
				background: #d5eb9e;
			}
			100% {
				background: #f9f6ea;
			}
		}
	}
	@media (max-width: 770px) {
		.closing-inner {
			grid-template-columns: 1fr;
			gap: 16px;
		}
		.answer-line {
			gap: 9px;
		}
		.feedback {
			font-size: 12px;
		}
		.answers label {
			width: 36px;
			min-height: 40px;
		}
	}
	.feedback a {
		color: #e5f6af;
		text-decoration: underline;
		text-underline-offset: 3px;
	}
	@media (prefers-reduced-motion: no-preference) {
		#last-2:checked ~ .final-row .digit-2,
		#last-9:checked ~ .final-row .digit-9 {
			animation: find-duplicate 0.45s ease-out;
		}
		@keyframes find-duplicate {
			from {
				box-shadow: inset 0 0 0 3px #78441d;
			}
		}
	}
</style>
