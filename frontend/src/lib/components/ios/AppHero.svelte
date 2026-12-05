<script lang="ts">
	import IPhoneDemo from '../IPhoneDemo.svelte';
	import TourLink from './TourLink.svelte';
	let { home = false }: { home?: boolean } = $props();
</script>

<section class="app-cover" aria-labelledby="cover-title">
	<div class="cover-inner wrap">
		<div class="cover-copy">
			<p>Ukodus for iPhone and iPad</p>
			<h1 id="cover-title">Sudoku that <em>shows its work.</em></h1>
			<div class="actions">
				<a class="store" href="https://apps.apple.com/us/app/ukodus/id6758485043"
					>View on the App Store <span aria-hidden="true">↗</span></a
				>
				<TourLink chapters={home ? '/app/#tour' : '#tour'} />
			</div>
		</div>
		<div class="native-preview">
			<IPhoneDemo />
		</div>
	</div>
</section>

<style>
	.app-cover {
		background: var(--paper2);
		border-bottom: 1px solid var(--border);
	}
	.cover-inner {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: clamp(24px, 5vw, 90px);
		align-items: center;
		padding-block: clamp(24px, 3.3vw, 52px);
	}
	.cover-copy {
		min-width: 0;
		padding-block: 18px;
	}
	.cover-copy p {
		color: var(--muted);
		margin: 0 0 22px;
		font: 550 15px/1.4 var(--sans);
	}
	h1 {
		margin: 0;
		font: 480 clamp(56px, 5.8vw, 88px)/1.01 var(--serif);
		letter-spacing: -0.055em;
	}
	h1 em {
		display: block;
		font-weight: 430;
		color: var(--accent);
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 6px 24px;
		margin-top: 30px;
	}
	.store {
		display: inline-flex;
		min-height: 46px;
		align-items: center;
		gap: 10px;
		padding: 0 19px;
		border-radius: 30px;
		color: var(--paper);
		background: var(--ink);
		font: 600 14px var(--sans);
	}
	.store:hover {
		text-decoration: none;
		background: var(--accent);
	}
	.native-preview {
		display: grid;
		justify-items: center;
		align-items: center;
		padding: clamp(18px, 2.2vw, 34px) 12px 12px;
		background: #e9ecf0;
		border-radius: 16px;
	}
	@media (max-width: 760px) {
		.cover-inner {
			gap: 18px;
		}
		.cover-copy p {
			font-size: 13px;
		}
		h1 {
			font-size: clamp(46px, 6.8vw, 62px);
		}
		.actions {
			gap: 3px 14px;
		}
	}
	@media (max-width: 640px) {
		.cover-inner {
			grid-template-columns: minmax(0, 1fr);
			padding-block: 22px 16px;
			gap: 16px;
		}
		.cover-copy {
			padding: 4px 4px 0;
		}
		.cover-copy p {
			margin-bottom: 12px;
		}
		h1 {
			font-size: clamp(43px, 10vw, 61px);
		}
		.actions {
			margin-top: 14px;
		}
		.native-preview {
			padding: 14px 8px 4px;
		}
	}
</style>
