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
	image="https://ukodus.now/assets/ios-native/studio-cover.jpg"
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
			thumbnailUrl: 'https://ukodus.now/assets/ios-native/studio-cover.jpg',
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
	<ImportShowcase />
	<HintWalkthrough />
	<DeviceGallery />
	<section class="closing" id="engine" aria-labelledby="closing-title">
		<div class="wrap closing-inner">
			<div class="signoff">
				<img src="/assets/app-icon.png" alt="" width="66" height="66" loading="lazy" />
				<h2 id="closing-title">Play Ukodus.</h2>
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
					><a href="/assets/demos/tui.gif">Terminal demo</a><a href="/assets/demos/wasm.gif"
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
</style>
