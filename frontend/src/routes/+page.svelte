<script lang="ts">
	import AppHero from '$lib/components/ios/AppHero.svelte';
	import HintExample from '$lib/components/HintExample.svelte';
	import SeoHead from '$lib/components/SeoHead.svelte';
</script>

<SeoHead
	title="Ukodus — Sudoku for iPhone, iPad and the web"
	description="Watch Ukodus on iPhone and iPad, play free Sudoku in the browser, and explore puzzles by solving technique in the Galaxy."
	image="https://ukodus.now/assets/og-home.png" imageAlt="Ukodus on iPhone with its selected Sudoku box enlarged."
	url="https://ukodus.now/"
	jsonLd={[
		{
			'@context': 'https://schema.org',
			'@type': 'WebSite',
			name: 'Ukodus',
			url: 'https://ukodus.now/',
			description: 'A Sudoku puzzle universe with 46 solving techniques, 8 difficulty tiers, and a galaxy visualization.'
		},
		{
			'@context': 'https://schema.org',
			'@type': 'WebApplication',
			name: 'Ukodus — Play Sudoku',
			url: 'https://ukodus.now/play/',
			applicationCategory: 'GameApplication',
			operatingSystem: 'Web',
			offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
		}
	]}
/>

<main id="main-content" tabindex="-1" class="home">
	<AppHero home />
	<div class="wrap web-home">
	<section class="product-hero" id="browser" aria-labelledby="home-title">
		<div class="hero-copy">
			<p class="edition">Free online Sudoku</p>
			<h2 id="home-title">Sudoku <em>Galaxy</em></h2>
			<p class="lead">Find your next move with a hint that shows the logic. Then follow the same technique to another puzzle in the Galaxy.</p>
			<div class="hero-actions">
				<a class="btn primary desktop-play" href="/play/">Play Now <span aria-hidden="true">→</span></a>
				<a class="btn primary mobile-hint" href="#hint-example">Try a hint <span aria-hidden="true">↓</span></a>
				<a class="text-action" href="/galaxy/">Explore Galaxy <span aria-hidden="true">↗</span></a>
			</div>
		</div>
		<div id="hint-example" class="preview"><HintExample /></div>
	</section>

	<section class="atlas-feature" id="features" aria-labelledby="atlas-title">
		<a class="atlas-image" href="/galaxy/" aria-label="Open the interactive Sudoku Galaxy"><img src="/assets/galaxy-atlas.webp" width="1206" height="427" alt="A cluster of connected Sudoku puzzles in the Galaxy map" loading="lazy" /></a>
		<div class="atlas-copy">
			<h2 id="atlas-title">The puzzle atlas</h2>
			<p>Each bright star is a puzzle. Select one to see its difficulty and solving techniques, or follow a connection to a related board.</p>
			<a class="text-action" href="/galaxy/">Open the puzzle atlas <span aria-hidden="true">→</span></a>
		</div>
	</section>

	<section class="handbook" id="how" aria-labelledby="guides-title">
		<h2 id="guides-title">Solving guides</h2>
		<div class="guide-list">
			<a href="/how-to-play/"><img loading="lazy" width="124" height="84" src="/assets/guides/units.webp" alt=""/><strong>How to play</strong><span>Rules, controls and your first hint</span><i aria-hidden="true">→</i></a>
			<a href="/techniques/"><img loading="lazy" width="124" height="84" src="/assets/guides/pair.webp" alt=""/><strong>Solving techniques</strong><span>Singles, wings, chains and more</span><i aria-hidden="true">→</i></a>
			<a href="/difficulty/"><img loading="lazy" width="124" height="84" src="/assets/guides/scale.webp" alt=""/><strong>Difficulty ratings</strong><span>What makes one puzzle harder than another</span><i aria-hidden="true">→</i></a>
		</div>
	</section>

	</div>
</main>

<style>
	.home { padding-top: 0; }
	.web-home { padding-top: clamp(32px,5vw,72px); }
	.product-hero { display: grid; grid-template-columns: .91fr 1.09fr; gap: 0; align-items: stretch; }
	.hero-copy { display: flex; flex-direction: column; justify-content: end; align-items: start; padding: clamp(26px,4.3vw,60px); background: var(--paper2); border-block: 1px solid var(--border); }
	.edition { margin: 0 0 clamp(26px,5vw,72px); color: var(--muted); font: 500 12px/1.3 var(--mono); }
	#home-title { font-size: clamp(62px,7.2vw,110px); line-height: .92; letter-spacing: -.065em; margin: 0 0 26px; }
	#home-title em { display: block; font-weight: 450; color: var(--accent); }
	.lead { margin: 0; max-width: 36ch; color: var(--muted); font-size: clamp(15px,1.4vw,19px); line-height: 1.55; }
	.hero-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 20px; margin-top: 26px; }
	.mobile-hint { display: none; }
	.preview { display: grid; min-width: 0; scroll-margin-top: 80px; }
	.atlas-feature { display: grid; grid-template-columns: 1.16fr .84fr; align-items: center; gap: clamp(28px,5vw,80px); margin: clamp(48px,6vw,88px) 0; }
	.atlas-image { display: block; border-radius: 0; overflow: hidden; background: #101421; }
	.atlas-image img { display: block; width: 100%; height: auto; aspect-ratio: 2.25; object-fit: cover; transition: transform 220ms ease; }
	.atlas-image:hover img { transform: scale(1.025); }
	.home h2 { margin: 0; font-size: clamp(28px,3.2vw,48px); }
	.atlas-copy p { color: var(--muted); max-width: 42ch; line-height: 1.65; }
	.handbook { display: grid; grid-template-columns: .74fr 1.26fr; gap: 24px; border-top: 1px solid var(--border); padding-block: 36px; }
	.guide-list a { min-height: 66px; padding: 14px 5px; display: grid; grid-template-columns: clamp(68px,8vw,124px) 1fr 1.2fr auto; align-items: center; gap: 16px; border-bottom: 1px solid var(--border); }
	.guide-list a:hover { text-decoration: none; color: var(--accent); }
	.guide-list strong { font-size: 16px; font-weight: 600; }
	.guide-list span { font-size: 14px; }
	.guide-list span { color: var(--muted); }
	.guide-list i { font-style: normal; }
	@media(max-width:760px) {
		.product-hero { grid-template-columns: 1fr; gap: 8px; }
		.hero-copy { padding: 28px 24px; }
		.edition { margin-bottom: 20px; }
		#home-title { font-size: clamp(48px,8.2vw,64px); margin-bottom: 14px; }
		#home-title em { display: inline; }
		.hero-actions { margin-top: 16px; }
		.atlas-feature, .handbook { grid-template-columns: 1fr; }
		.atlas-feature { gap: 22px; }
		.guide-list a { grid-template-columns:70px 1fr auto;gap:3px 10px; }
		.guide-list span { grid-column: 2; }
		.guide-list i { grid-column: 3; grid-row: 1 / 3; }.guide-list img{grid-row:1/3}
	}
	@media(max-width:639px) { .desktop-play { display: none; } .mobile-hint { display: inline-flex; } }
 .guide-list img{width:100%;height:auto;aspect-ratio:1.48;object-fit:cover;border:1px solid var(--border)}
 .atlas-feature{background:#17233b;color:#f6f4e9;gap:0;overflow:hidden}.atlas-copy{padding:clamp(21px,3.3vw,59px)}.atlas-copy p{color:#ccdaea}.atlas-feature .text-action{color:#ddef9e}
 .atlas-image img{aspect-ratio:1.8;object-position:52% 50%}.atlas-image:focus-visible{outline-offset:-4px}.guide-list a:hover img{outline:2px solid var(--accent)}
</style>
