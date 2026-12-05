<script lang="ts">
	import IPhoneDemo from '../IPhoneDemo.svelte';
	import TourLink from './TourLink.svelte';
	let { home = false }: { home?: boolean } = $props();
	const store = 'https://apps.apple.com/us/app/ukodus/id6758485043';
</script>

<section class="app-cover" aria-labelledby="cover-title">
	<div class="cover-inner">
		<div class="copy">
			<p class="identity">
				<img src="/assets/icon-72.png" alt="" width="32" height="32" /> Ukodus for iPhone and iPad
			</p>
			<h1 id="cover-title">Sudoku that <em>shows its work.</em></h1>
			<div class="actions">
				<a class="store" href={store}>View on the App Store <span aria-hidden="true">↗</span></a
				><TourLink chapters={home ? '/app/#tour' : '#tour'} />
			</div>
		</div>
		<IPhoneDemo />
	</div>
	<nav class="contents" aria-label="Explore the app">
		{#each [['Inside the app', 'Features', 'tour'], ['Try a hint', 'Hint', 'try-a-hint'], ['Photo import', 'Import', 'photo-import'], ['On iPad', 'iPad', 'appearance'], ['Last square', 'Finish', 'engine']] as [title, short, id]}
			<a href={(home ? '/app/' : '') + '#' + id} aria-label={title}
				><span class="wide">{title}</span><span class="small">{short}</span><span
					class="go"
					aria-hidden="true">↘</span
				></a
			>
		{/each}
	</nav>
</section>

<style>
	.app-cover {
		color: var(--ink);
		background: var(--paper);
		border-block: 1px solid var(--border);
	}
	.cover-inner {
		display: grid;
		grid-template-columns: minmax(0, 0.82fr) minmax(0, 1.18fr);
		max-width: 1760px;
		margin: auto;
	}
	.copy {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		justify-content: center;
		padding: clamp(32px, 5vw, 95px);
		min-width: 0;
	}
	.identity {
		display: flex;
		align-items: center;
		gap: 10px;
		font: 550 clamp(12px, 1.1vw, 16px)/1.2 var(--sans);
		margin: 0 0 clamp(25px, 3.5vw, 65px);
	}
	.identity img {
		border-radius: 8px;
	}
	h1 {
		font: 470 clamp(62px, 7.4vw, 132px)/0.91 var(--serif);
		letter-spacing: -0.073em;
		margin: 0;
		max-width: 7em;
		color: inherit;
	}
	h1 em {
		display: block;
		color: var(--accent);
		font-weight: 420;
	}
	.actions {
		display: flex;
		align-items: center;
		gap: 3px 18px;
		flex-wrap: wrap;
		margin-top: clamp(27px, 3.3vw, 52px);
	}
	.store {
		display: inline-flex;
		align-items: center;
		gap: 12px;
		background: var(--ink);
		color: var(--paper);
		border-radius: 24px;
		padding: 0 18px;
		min-height: 46px;
		font: 600 14px var(--sans);
	}
	.store:hover {
		background: var(--accent);
		text-decoration: none;
	}
	.contents {
		display: flex;
		justify-content: center;
		flex-wrap: wrap;
		border-top: 1px solid var(--border);
		padding: 0 5%;
		color: var(--ink);
	}
	.contents a {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: clamp(8px, 2vw, 40px);
		padding: 15px clamp(10px, 2vw, 35px);
		font: 550 13px var(--sans);
		border-inline-start: 1px solid var(--grid-strong);
	}
	.contents a:last-child {
		border-inline-end: 1px solid var(--grid-strong);
	}
	.contents a:hover {
		background: var(--accent-soft);
		text-decoration: none;
	}
	.contents .go {
		color: var(--accent);
	}
	.contents .small {
		display: none;
	}
	@media (max-width: 900px) {
		.copy {
			padding: 25px;
		}
		.identity {
			margin-bottom: 25px;
		}
		h1 {
			font-size: clamp(51px, 7.2vw, 69px);
		}
	}
	@media (max-width: 720px) {
		.cover-inner {
			grid-template-columns: minmax(0, 1fr);
		}
		.copy {
			padding: 27px max(6vw, 18px) 23px;
		}
		.identity {
			font-size: 12px;
			margin: 0 0 13px;
		}
		.identity img {
			width: 23px;
			height: 23px;
			border-radius: 6px;
		}
		h1 {
			font-size: clamp(46px, 9vw, 67px);
			max-width: 10em;
		}
		h1 em {
			display: inline;
		}
		.actions {
			margin-top: 13px;
		}
		.store {
			font-size: 13px;
			min-height: 42px;
		}
		.contents {
			flex-wrap: nowrap;
			overflow: auto;
			justify-content: flex-start;
			padding: 0;
		}
		.contents a {
			flex: 1 0 auto;
			font-size: 12px;
			gap: 9px;
			padding: 14px 12px;
		}
	}
	@media (max-width: 720px) {
		.contents {
			justify-content: stretch;
		}
		.contents a {
			flex: 1 1 auto;
			justify-content: center;
			gap: 3px;
			padding: 14px 2px;
		}
		.contents .wide {
			display: none;
		}
		.contents .small {
			display: inline;
		}
		.contents .go {
			font-size: 10px;
		}
	}
</style>
