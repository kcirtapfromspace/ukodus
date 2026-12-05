<script lang="ts">
	import { examplePuzzle as grid } from '$lib/hint-example';
	import TourLink from './TourLink.svelte';
	let { home = false }: { home?: boolean } = $props();
</script>

<section class="app-cover" aria-labelledby="cover-title">
	<div class="cover-copy">
		<p class="platform">
			<span class="mini-grid" aria-hidden="true"></span> Ukodus for iPhone &amp; iPad
		</p>
		<h1 id="cover-title"><span><b>Sudoku,</b></span> <span><em>in your hands.</em></span></h1>
		<p class="intro">Pencil in a possibility. Follow a hint. See why a single number belongs.</p>
		<div class="actions">
			<a class="store" href="https://apps.apple.com/us/app/ukodus/id6758485043"
				>View on the App Store <span aria-hidden="true">↗</span></a
			>
			<TourLink chapters={home ? '/app/#tour' : '#tour'} />
		</div>
	</div>
	<div
		class="desk"
		role="img"
		aria-label="Ukodus on iPhone highlighting the center square of a Sudoku grid beside a printed puzzle and a pencil"
	>
		<div class="desk-grain"></div>
		<div class="stationery" aria-hidden="true">
			<div class="paper">
				<div class="paper-head"><strong>Ukodus.</strong><span>Sudoku</span></div>
				<div class="print-grid">
					{#each grid as digit}<span>{digit === '0' ? '' : digit}</span>{/each}
				</div>
				<div class="paper-foot"><span>Row 5 / Column 5</span><i>5</i></div>
			</div>
			<div class="pencil"></div>
			<div class="handset">
				<div class="glass">
					<img
						src="/assets/ios-tour/phone-hint.webp"
						width="810"
						height="1761"
						alt=""
						fetchpriority="high"
					/><i></i>
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	.app-cover {
		display: grid;
		grid-template-columns: 0.87fr 1.13fr;
		min-height: clamp(570px, 47vw, 705px);
		isolation: isolate;
		background: var(--cover, #f6f1e7);
		color: var(--cover-ink, #24221e);
	}
	.cover-copy {
		min-width: 0;
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		justify-content: center;
		padding: clamp(42px, 5.4vw, 94px) clamp(28px, 4.4vw, 76px) clamp(45px, 5vw, 86px)
			max(30px, calc((100vw - 1200px) / 2));
	}
	.platform {
		display: flex;
		gap: 10px;
		align-items: center;
		margin: 0 0 clamp(34px, 4vw, 60px);
		font: 600 12px/1.4 var(--sans);
		letter-spacing: 0.02em;
	}
	.mini-grid {
		width: 16px;
		height: 16px;
		border: 1px solid currentColor;
		background:
			repeating-linear-gradient(90deg, transparent 0 4px, currentColor 4px 5px),
			repeating-linear-gradient(0deg, transparent 0 4px, currentColor 4px 5px);
	}
	h1 {
		font: 480 clamp(62px, 6.45vw, 108px)/0.99 var(--serif);
		letter-spacing: -0.055em;
		margin: 0;
	}
	h1 span {
		display: block;
		overflow: clip;
		padding: 0.05em 0.08em 0.09em 0;
		margin: -0.05em -0.08em -0.09em 0;
		white-space: nowrap;
	}
	h1 b,
	h1 em {
		display: block;
		font-weight: inherit;
	}
	h1 em {
		color: var(--cover-accent, #835123);
		font-weight: 420;
	}
	.intro {
		margin: 27px 0;
		max-width: 31ch;
		font: 400 clamp(16px, 1.4vw, 21px)/1.55 var(--sans);
		color: var(--cover-muted, #504b42);
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 4px 18px;
	}
	.store {
		display: inline-flex;
		align-items: center;
		min-height: 47px;
		gap: 10px;
		font: 600 14px/1.2 var(--sans);
	}
	.store {
		padding: 0 18px;
		border-radius: 60px;
		background: var(--cover-ink, #25231e);
		color: var(--cover, #f6f1e7);
	}
	.store span {
		font-size: 18px;
	}
	.store:hover {
		transform: translateY(-2px);
		box-shadow: 0 5px 14px #30281a26;
		text-decoration: none;
	}
	.store {
		transition:
			transform 0.22s ease,
			box-shadow 0.22s ease;
	}
	.desk {
		container-type: inline-size;
		position: relative;
		overflow: hidden;
		isolation: isolate;
		background: linear-gradient(132deg, #f4d29c 0%, #ebbb78 47%, #d49b57 100%);
	}
	.desk-grain {
		position: absolute;
		inset: 0;
		background: url('/assets/ios-tour/grain.webp') repeat;
		mix-blend-mode: multiply;
		opacity: 0.28;
	}
	.stationery {
		position: absolute;
		inset: 0;
	}
	.paper {
		box-sizing: border-box;
		position: absolute;
		width: 75%;
		left: -12%;
		top: 13%;
		padding: 3.3% 3.6% 3%;
		background: linear-gradient(140deg, #fffaf0, #f1e7d5);
		color: #514936;
		border: 1px solid #978467;
		box-shadow:
			0 2px #dfd0b3,
			1px 4px #998567,
			2px 6px #e9d8b3,
			3px 8px #a68a5c,
			8px 15px 14px #5f442e40;
		transform: rotate(-15deg);
	}
	.paper-head,
	.paper-foot {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
	}
	.paper-head strong {
		font: 550 3.9cqw/1 var(--serif);
		letter-spacing: -0.06em;
	}
	.paper-head span,
	.paper-foot span {
		font: 500 1.35cqw var(--mono);
	}
	.print-grid {
		margin: 3% 0;
		display: grid;
		grid-template-columns: repeat(9, 1fr);
		border: 1px solid #8b7d66;
	}
	.print-grid span {
		aspect-ratio: 1;
		display: grid;
		place-items: center;
		font: 450 3.7cqw/1 var(--serif);
		border-right: 1px solid #bbaf99;
		border-bottom: 1px solid #bbaf99;
	}
	.print-grid span:nth-child(3n) {
		border-right-color: #8b7d66;
	}
	.print-grid span:nth-child(n + 19):nth-child(-n + 27),
	.print-grid span:nth-child(n + 46):nth-child(-n + 54) {
		border-bottom-color: #8b7d66;
	}
	.paper-foot i {
		font: italic 3.5cqw var(--serif);
	}
	.handset {
		position: absolute;
		width: min(41cqw, 31.5vh);
		min-width: 33cqw;
		left: 56%;
		top: 50%;
		transform: translate(-50%, -50%) rotate(9deg);
		padding: 0.98cqw;
		border-radius: 6.5cqw;
		border: 1px solid #67635f;
		background: linear-gradient(
			120deg,
			#575350,
			#e0ded6 16%,
			#66625e 35%,
			#2a2928 60%,
			#c5c1bb 87%,
			#827d78
		);
		box-shadow:
			inset 0 0 0.3cqw 0.13cqw #fffa,
			0.4cqw 0.5cqw 0 -0.03cqw #5b5751,
			1.4cqw 2.6cqw 1.8cqw -0.8cqw #58432cbf,
			2.8cqw 4.8cqw 4.6cqw -0.8cqw #5f422e70;
	}
	.glass {
		position: relative;
		overflow: hidden;
		background: #101010;
		padding: 0.58cqw;
		border-radius: 5.45cqw;
	}
	.glass img {
		display: block;
		width: 100%;
		height: auto;
		border-radius: 4.9cqw;
	}
	.glass i {
		position: absolute;
		top: 2.45%;
		width: 24%;
		height: 3%;
		left: 38%;
		border-radius: 99px;
		background: #141414;
	}
	.pencil {
		position: absolute;
		width: 50%;
		height: 2.5cqw;
		bottom: 14%;
		left: -4%;
		transform: rotate(-38deg);
		filter: drop-shadow(0.45cqw 0.85cqw 0.35cqw #59402777);
	}
	.pencil::before {
		content: '';
		position: absolute;
		inset: 0 6% 0 0;
		background: linear-gradient(#a54d14 0 16%, #efa22e 19% 49%, #d7801d 50% 76%, #a85b16 77%);
		border-radius: 0.2cqw;
	}
	.pencil::after {
		content: '';
		position: absolute;
		inset: 0 0 0 93%;
		clip-path: polygon(0 0, 100% 50%, 0 100%);
		background: linear-gradient(90deg, #e6c097 0 64%, #48433b 66%);
	}
	:global([data-theme='dark']) .app-cover {
		--cover: #28241e;
		--cover-ink: #fff4e0;
		--cover-muted: #d6cbb7;
		--cover-accent: #e7b67e;
	}
	:global([data-theme='high-contrast']) .app-cover {
		--cover: #000;
		--cover-ink: white;
		--cover-muted: white;
		--cover-accent: #ffd39e;
	}
	@media (prefers-reduced-motion: no-preference) {
		h1 b,
		h1 em {
			animation: unfold 0.85s cubic-bezier(0.16, 1, 0.3, 1) backwards;
		}
		h1 em {
			animation-delay: 0.09s;
		}
		.paper {
			animation: lay-paper 1.1s cubic-bezier(0.16, 1, 0.3, 1) backwards;
		}
		.handset {
			animation: lay-phone 1.28s cubic-bezier(0.16, 1, 0.3, 1) backwards;
		}
		.pencil {
			animation: lay-pencil 1.1s 0.15s cubic-bezier(0.16, 1, 0.3, 1) backwards;
		}
		@supports (animation-timeline: view()) {
			.stationery {
				animation: drift linear both;
				animation-timeline: view();
				animation-range: exit 0% exit 100%;
			}
		}
	}
	@keyframes unfold {
		from {
			transform: translateY(85%);
		}
	}
	@keyframes lay-paper {
		from {
			transform: translate(-5%, 4%) rotate(-20deg);
		}
	}
	@keyframes lay-phone {
		from {
			transform: translate(-46%, -56%) rotate(15deg);
		}
	}
	@keyframes lay-pencil {
		from {
			transform: translate(-13%, 18%) rotate(-44deg);
		}
	}
	@keyframes drift {
		to {
			transform: translateY(5%) rotate(-1.2deg);
		}
	}
	@media (min-width: 1600px) {
		.cover-copy {
			padding-left: max(7vw, calc((100vw - 1400px) / 2));
		}
		.handset {
			max-width: 325px;
			min-width: 0;
		}
	}
	@media (max-width: 850px) {
		.app-cover {
			min-height: 500px;
			grid-template-columns: 1fr 1fr;
		}
		.cover-copy {
			padding-inline: 26px;
		}
		h1 {
			font-size: clamp(48px, 6.5vw, 68px);
		}
		.platform {
			margin-bottom: 24px;
		}
		.intro {
			font-size: 16px;
		}
		.actions {
			gap: 2px 12px;
		}
		.handset {
			width: 48%;
		}
	}
	@media (max-width: 640px) {
		.app-cover {
			grid-template-columns: minmax(0, 1fr);
		}
		.cover-copy {
			padding: 30px max(22px, 5vw) 26px;
		}
		.platform {
			margin-bottom: 15px;
			font-size: 11px;
		}
		h1 {
			font-size: clamp(45px, 12.7vw, 70px);
		}
		h1 span {
			display: inline-block;
		}
		.intro {
			margin: 15px 0 13px;
			max-width: 33ch;
		}
		.desk {
			height: clamp(315px, 76vw, 395px);
		}
		.handset {
			top: 51%;
			left: 60%;
			width: min(37cqw, 158px);
			min-width: 0;
		}
		.paper {
			left: 0;
			top: 11%;
			width: 62%;
		}
		.pencil {
			bottom: 12%;
			left: 3%;
		}
	}
</style>
