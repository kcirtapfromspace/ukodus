<script lang="ts">
	import IPhoneDemo from '../IPhoneDemo.svelte';
	import TourLink from './TourLink.svelte';
	let { home = false }: { home?: boolean } = $props();
	const store = 'https://apps.apple.com/us/app/ukodus/id6758485043';
</script>

<section class="app-cover" class:home aria-labelledby="cover-title">
	<picture class="art" aria-hidden="true">
		<source media="(max-width: 680px)" srcset="/assets/ios-native/glass-mobile.webp" />
		<img
			src="/assets/ios-native/glass-studio.webp"
			width="1500"
			height="1000"
			fetchpriority="high"
			alt=""
		/>
	</picture>
	<div class="cover-inner">
		<div class="copy">
			<p class="identity">
				<img src="/assets/app-icon.png" alt="" width="32" height="32" /> Ukodus for iPhone and iPad
			</p>
			<h1 id="cover-title">Sudoku that <em>shows its work.</em></h1>
			<div class="actions">
				<a class="store" href={store}>View on the App Store <span aria-hidden="true">↗</span></a>
				<TourLink chapters={home ? '/app/#tour' : '#tour'} />
			</div>
		</div>
		<div class="native-preview"><IPhoneDemo /></div>
		<a class="explore" href={home ? '/app/#tour' : '#tour'}
			><span aria-hidden="true">↓</span> Explore the app</a
		>
	</div>
</section>

<style>
	.app-cover {
		position: relative;
		isolation: isolate;
		overflow: hidden;
		margin: 8px clamp(8px, 1.15vw, 22px) 0;
		border-radius: 20px;
		background: #291422;
		color: #fff8ed;
	}
	.art,
	.art img,
	.app-cover::before {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}
	.art {
		z-index: -2;
	}
	.art img {
		display: block;
		object-fit: cover;
		object-position: 50% 51%;
	}
	.app-cover::before {
		content: '';
		z-index: -1;
		background: linear-gradient(
			90deg,
			rgba(27, 12, 29, 0.75),
			rgba(31, 12, 31, 0.37) 40%,
			transparent 70%
		);
	}
	.cover-inner {
		position: relative;
		width: min(1480px, 100%);
		margin-inline: auto;
		display: grid;
		grid-template-columns: 1.04fr 0.96fr;
		align-items: center;
		min-height: clamp(580px, calc(86svh - 48px), 820px);
		padding: clamp(36px, 4.7vw, 78px) clamp(35px, 6.3vw, 110px);
	}
	.copy {
		min-width: 0;
		align-self: center;
		padding-bottom: 18px;
	}
	.identity {
		display: flex;
		align-items: center;
		gap: 12px;
		margin: 0 0 clamp(22px, 3.1vw, 48px);
		color: #fff2ef;
		font: 550 clamp(13px, 1.2vw, 17px)/1.3 var(--sans);
	}
	.identity img {
		display: block;
		width: 32px;
		height: 32px;
		border-radius: 8px;
	}
	h1 {
		margin: 0;
		max-width: 9.3em;
		color: #fff8ee;
		font: 470 clamp(65px, 7.9vw, 128px)/0.92 var(--serif);
		letter-spacing: -0.067em;
		text-wrap: initial;
	}
	h1 em {
		display: block;
		max-width: 6.3em;
		margin-top: 0.065em;
		font-weight: 420;
		color: #ffccae;
	}
	.actions {
		display: flex;
		gap: 6px 24px;
		align-items: center;
		flex-wrap: wrap;
		margin-top: clamp(25px, 3vw, 45px);
	}
	.store {
		display: inline-flex;
		align-items: center;
		gap: 13px;
		min-height: 48px;
		padding: 0 21px;
		border-radius: 30px;
		font: 600 14px var(--sans);
		background: #fffaef;
		color: #281725;
		transition:
			background 0.2s,
			transform 0.2s;
	}
	.store:hover {
		background: #ffe2c8;
		text-decoration: none;
		transform: translateY(-2px);
	}
	.native-preview {
		display: grid;
		place-content: center;
		padding-left: clamp(0px, 3vw, 50px);
	}
	.explore {
		position: absolute;
		bottom: 24px;
		left: clamp(35px, 6.3vw, 110px);
		display: inline-flex;
		align-items: center;
		gap: 10px;
		min-height: 42px;
		font: 500 13px var(--sans);
	}
	.explore span {
		display: grid;
		place-items: center;
		width: 29px;
		height: 29px;
		border: 1px solid #fff9;
		border-radius: 50%;
		transition: transform 0.2s;
	}
	.explore:hover span {
		transform: translateY(3px);
	}
	.app-cover :global(a:focus-visible) {
		outline-color: #fff;
	}
	@media (prefers-reduced-motion: no-preference) {
		.copy,
		.native-preview {
			animation: arrive 0.78s cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
		}
		.native-preview {
			animation-delay: 0.1s;
		}
		.art img {
			animation: develop 1.5s cubic-bezier(0.2, 0.7, 0.2, 1) both;
		}
	}
	@keyframes arrive {
		from {
			transform: translateY(14px);
			opacity: 0.35;
		}
	}
	@keyframes develop {
		from {
			transform: scale(1.035);
		}
	}
	@media (max-width: 900px) {
		.cover-inner {
			padding-inline: 34px;
			gap: 16px;
		}
		.explore {
			left: 34px;
		}
		h1 {
			font-size: clamp(53px, 7.6vw, 75px);
		}
		.actions {
			gap: 4px 16px;
		}
	}
	@media (max-width: 680px) {
		.app-cover {
			margin: 5px 6px 0;
			border-radius: 16px;
		}
		.cover-inner {
			grid-template-columns: minmax(0, 1fr);
			min-height: 0;
			gap: 20px;
			padding: 28px 22px 21px;
		}
		.app-cover::before {
			background: linear-gradient(165deg, #211122d6 1%, #27132a88 27%, transparent 56%);
		}
		.art img {
			object-position: 50% 52%;
		}
		.copy {
			padding: 0;
		}
		.identity {
			font-size: 12px;
			gap: 8px;
			margin: 0 0 15px;
		}
		.identity img {
			width: 25px;
			height: 25px;
			border-radius: 6px;
		}
		h1 {
			font-size: clamp(46px, 11.2vw, 70px);
			line-height: 0.96;
		}
		h1 em {
			max-width: none;
		}
		.actions {
			margin-top: 13px;
			gap: 4px 16px;
		}
		.store {
			padding: 0 15px;
			min-height: 42px;
			font-size: 13px;
		}
		.native-preview {
			padding: 0;
		}
		.explore {
			display: none;
		}
		.home .explore {
			display: inline-flex;
			position: static;
			justify-self: center;
			min-height: 36px;
			margin-top: -10px;
			background: #291523cb;
			padding: 0 13px;
			border-radius: 24px;
		}
		.home .explore span {
			border: 0;
			width: auto;
		}
	}
	@media (max-width: 359px) {
		.cover-inner {
			padding-inline: 14px;
		}
		.actions {
			gap: 8px;
		}
	}
</style>
