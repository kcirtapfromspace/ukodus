<script lang="ts">
	import SeoHead from '$lib/components/SeoHead.svelte';
	import AppHero from '$lib/components/ios/AppHero.svelte';
	import AppTour from '$lib/components/ios/AppTour.svelte';
	import HintWalkthrough from '$lib/components/ios/HintWalkthrough.svelte';
	import DeviceGallery from '$lib/components/ios/DeviceGallery.svelte';
	const storeUrl = 'https://apps.apple.com/us/app/ukodus/id6758485043';
</script>

<SeoHead
	title="Ukodus for iPhone and iPad — See Sudoku in motion"
	description="Watch the native Ukodus Sudoku app in action. Explore guided hints, pencil marks, technique-based difficulty, and light and dark boards on iPhone and iPad."
	url="https://ukodus.now/app/"
	image="https://ukodus.now/assets/ios-tour/app-cover.jpg"
	jsonLd={[
		{
			'@context': 'https://schema.org',
			'@type': 'MobileApplication',
			name: 'Ukodus.',
			operatingSystem: 'iOS, iPadOS',
			applicationCategory: 'GameApplication',
			url: 'https://ukodus.now/app/',
			downloadUrl: storeUrl,
			screenshot: 'https://ukodus.now/assets/ios-tour/phone-hint.webp',
			description:
				'Native Sudoku for iPhone and iPad with pencil marks, guided hints, and technique-based difficulty.'
		},
		{
			'@context': 'https://schema.org',
			'@type': 'VideoObject',
			name: 'Ukodus on iOS',
			description:
				'See a guided hint place a five, pencil two candidates into a cell, and adjust the native difficulty slider.',
			thumbnailUrl: 'https://ukodus.now/assets/ios-tour/app-cover.jpg',
			contentUrl: 'https://ukodus.now/assets/ios-tour/ukodus-tour.mp4',
			uploadDate: '2026-12-04T17:09:00-07:00',
			duration: 'PT29S'
		}
	]}
/>

<main id="main-content" tabindex="-1" class="app-page">
	<AppHero />
	<AppTour />
	<DeviceGallery />
	<HintWalkthrough />
	<section class="closing wrap" id="engine" aria-labelledby="closing-title">
		<img src="/assets/app-icon.png" alt="" width="66" height="66" loading="lazy" />
		<h2 id="closing-title">Play Ukodus.</h2>
		<p>Available for iPhone and iPad. You can also play a puzzle for free in your browser.</p>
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
				<a href="/difficulty/">Difficulty ratings</a><a href="/techniques/">Solving techniques</a><a
					href="https://github.com/kcirtapfromspace/sudoku-core">Source code</a
				><a href="/assets/demos/ios-demo.mp4">Full-screen gameplay recording</a><a
					href="/assets/demos/tui.gif">Terminal demo</a
				><a href="/assets/demos/wasm.gif">WebAssembly demo</a>
			</div>
		</details>
	</section>
</main>

<style>
	.app-page {
		padding: 0;
	}
	.closing {
		text-align: center;
		padding-block: clamp(56px, 7vw, 100px);
	}
	.closing > img {
		border-radius: 16px;
		box-shadow: 0 8px 18px #302b221a;
	}
	h2 {
		margin: 20px 0 12px;
		font: 480 clamp(44px, 5.3vw, 86px)/1 var(--serif);
		letter-spacing: -0.065em;
	}
	p {
		max-width: 42ch;
		margin: 0 auto;
		color: var(--muted);
		line-height: 1.65;
	}
	.links,
	.engine-links {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: 4px 22px;
		margin-top: 22px;
	}
	.links .btn {
		border-radius: 50px;
	}
	details {
		border-top: 1px solid var(--border);
		margin: 44px auto 0;
		max-width: 680px;
		font-size: 13px;
	}
	summary {
		padding: 18px 8px;
		cursor: pointer;
		color: var(--muted);
	}
	.engine-links {
		margin-top: 8px;
	}
	.engine-links a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		text-decoration: underline;
		text-underline-offset: 4px;
	}
</style>
