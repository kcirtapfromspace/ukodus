<script lang="ts">
	import TourFilm from './ios/TourFilm.svelte';
	const takes = [
		{
			film: 'iphone',
			label: 'Hint',
			box: 5,
			cell: 'R5 · C5',
			detail: 'Only five fits.',
			x: 233,
			y: 400,
			description: 'Ukodus Sudoku gameplay on iPhone'
		},
		{
			film: 'iphone-notes',
			label: 'Notes',
			box: 1,
			cell: 'R1 · C3',
			detail: 'Two possibilities.',
			x: 49,
			y: 216,
			description: 'Penciling two candidates into one iPhone square'
		},
		{
			film: 'iphone-undo',
			label: 'Undo',
			box: 1,
			cell: 'R1 · C3',
			detail: 'Bring a four back.',
			x: 49,
			y: 216,
			description: 'Undoing and restoring a move on iPhone'
		}
	];
	let selected = $state(0);
	let take = $derived(takes[selected]);
	let lens = $state<HTMLCanvasElement>();
	function choose(event: MouseEvent, index: number) {
		if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
		event.preventDefault();
		selected = index;
	}
	function mirror(frame: HTMLVideoElement) {
		const ctx = lens?.getContext('2d');
		if (ctx && frame.readyState >= 2)
			ctx.drawImage(frame, take.x, take.y, 187, 187, 0, 0, 374, 374);
	}
</script>

<div class="handset-demo">
	<div class="device-position">
		{#key selected}<TourFilm
				film={take.film}
				phone
				description={take.description}
				onframe={mirror}
			/><i
				class="box-outline"
				aria-hidden="true"
				style={`left:${(100 * take.x) / 654}%;top:${(100 * take.y) / 1362}%`}
			></i>{/key}
	</div>
	<div class="detail">
		{#key selected}
			<figure>
				<figcaption><span>Box {take.box}</span><span>{take.cell}</span></figcaption>
				<div class="lens">
					<img
						src={'/assets/ios-native/box-' + take.label.toLowerCase() + '.webp'}
						width="187"
						height="187"
						alt={'Detail of box ' + take.box + ' on the iPhone board'}
					/><canvas bind:this={lens} width="374" height="374" aria-hidden="true"></canvas>
				</div>
				<p>{take.detail}</p>
			</figure>
		{/key}
		<nav class="takes" aria-label="iPhone demos">
			{#each takes as item, i}<a
					href={'/assets/ios-native/' + item.film + '.mp4'}
					aria-current={i === selected ? 'true' : undefined}
					onclick={(e) => choose(e, i)}>{item.label}</a
				>{/each}
		</nav>
	</div>
</div>

<style>
	.handset-demo {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 0.87fr);
		align-items: center;
		gap: clamp(16px, 2.9vw, 56px);
		padding: clamp(30px, 3.5vw, 72px) clamp(20px, 3.3vw, 63px);
		min-width: 0;
		color: #fff;
		background: var(--field);
	}
	.device-position {
		position: relative;
		justify-self: center;
		width: min(100%, min(29.1svh, 296px));
		filter: drop-shadow(2px 15px 11px #101b5c66);
	}
	.device-position :global(.phone video) {
		width: 100%;
		height: auto;
	}
	.device-position :global(.phone .transport) {
		right: 0;
		bottom: -8px;
	}
	.device-position :global(.phone button) {
		width: 36px;
		height: 36px;
		background: #101d4c;
		border-color: #c7cdf7;
	}
	.detail {
		min-width: 0;
		max-width: 278px;
	}
	figure {
		margin: 0;
	}
	figcaption {
		display: flex;
		justify-content: space-between;
		color: #e3e8ff;
		font: 500 clamp(10px, 0.88vw, 13px)/1.5 var(--mono);
		padding-bottom: 8px;
	}
	.lens {
		position: relative;
		background: white;
		border: 4px solid #f9faf8;
		box-shadow: 4px 5px 0 #142875;
	}
	.lens img,
	.lens canvas {
		display: block;
		width: 100%;
		height: auto;
	}
	.lens canvas {
		position: absolute;
		inset: 0;
	}
	p {
		color: #fff6e9;
		font: 450 clamp(26px, 3.2vw, 53px)/1.03 var(--serif);
		letter-spacing: -0.05em;
		margin: 15px 0 25px;
		min-height: 2.06em;
		max-width: 7.4em;
	}
	.takes {
		display: inline-flex;
		max-width: 100%;
		gap: 2px;
		border-top: 1px solid #b1bdf68c;
		padding-top: 7px;
		flex-wrap: wrap;
	}
	.takes a {
		display: grid;
		place-items: center;
		font: 600 clamp(11px, 1vw, 14px) var(--sans);
		min-height: 39px;
		padding: 0 clamp(5px, 0.75vw, 12px);
		border-radius: 3px;
		color: #f4f5ff;
	}
	.takes a[aria-current] {
		background: var(--mark);
		color: #17254c;
	}
	.takes a:hover {
		text-decoration: underline;
	}
	@media (prefers-reduced-motion: no-preference) {
		figure {
			animation: cut 0.35s ease-out;
		}
		@keyframes cut {
			from {
				opacity: 0.45;
				transform: translateY(5px);
			}
		}
	}
	@media (max-width: 720px) {
		.handset-demo {
			grid-template-columns: minmax(0, 1fr) minmax(0, 0.85fr);
			padding: 22px max(6vw, 18px);
			gap: 6vw;
		}
		.device-position {
			width: min(100%, 190px);
		}
		.detail {
			max-width: 192px;
		}
		.lens {
			border-width: 3px;
		}
		p {
			font-size: clamp(23px, 6.3vw, 36px);
			margin: 13px 0 16px;
		}
		.takes a {
			font-size: 12px;
			padding: 0 6px;
		}
		.takes {
			gap: 0;
		}
	}
	@media (max-width: 360px) {
		.takes a {
			font-size: 11px;
			padding: 0 4px;
		}
	}

	.box-outline {
		position: absolute;
		pointer-events: none;
		width: 28.6%;
		height: 13.73%;
		border: 1.5px solid #3e53b4;
		box-shadow: 0 0 0 1px #fffc;
	}
	@media (prefers-reduced-motion: no-preference) {
		.box-outline {
			animation: isolate-box 0.44s ease-out;
		}
		@keyframes isolate-box {
			from {
				transform: scale(1.12);
				opacity: 0;
			}
		}
	}
</style>
