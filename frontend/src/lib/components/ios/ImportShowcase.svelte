<script lang="ts">
	import { onMount } from 'svelte';
	import TourLink from './TourLink.svelte';

	let enhanced = $state(false);
	let reveal = $state(23);
	onMount(() => {
		enhanced = true;
	});
</script>

<section id="photo-import" class="import" aria-labelledby="import-heading">
	<div class="spread wrap">
		<div class="copy">
			<h2 id="import-heading">Bring your <em>own grid.</em></h2>
			<p>Open a puzzle from Photos. Check the digits Ukodus read, correct a square, and play.</p>
			<TourLink
				movie="/assets/ios-native/import.mp4"
				poster="/assets/ios-native/import.webp"
				label="Watch the import"
				title="Importing a puzzle"
				description="Correcting a recognized digit, validating the grid and opening the imported game on iPhone"
			/>
		</div>
		<div class="comparison" class:enhanced style={'--reveal:' + reveal + '%'}>
			<div class="boards">
				<img
					class="source"
					src="/assets/ios-native/import-source.webp"
					width="600"
					height="600"
					loading="lazy"
					alt="Original Sudoku grid imported from Photos"
				/>
				<img
					class="result"
					src="/assets/ios-native/import-result.webp"
					width="600"
					height="600"
					loading="lazy"
					alt="The same clues on the playable native Ukodus board"
				/>
				{#if enhanced}
					<div class="divider" aria-hidden="true"><span>‹ ›</span></div>
					<input
						type="range"
						min="0"
						max="100"
						step="1"
						bind:value={reveal}
						aria-label="Compare the original and imported grid"
						aria-valuetext={reveal + '% original image'}
					/>
				{/if}
			</div>
			<div class="legend"><span>Original image</span><span>In Ukodus</span></div>
		</div>
	</div>
</section>

<style>
	.import {
		overflow: hidden;
		color: #fff5eb;
		background: #30212e;
	}
	.spread {
		display: grid;
		align-items: center;
		grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
		gap: clamp(36px, 7vw, 120px);
		padding-block: clamp(48px, 6.7vw, 110px);
	}
	h2 {
		margin: 0;
		font: 470 clamp(55px, 6.3vw, 98px)/0.96 var(--serif);
		letter-spacing: -0.06em;
	}
	h2 em {
		display: block;
		font-weight: 420;
		color: #ffc99e;
	}
	p {
		font: 400 clamp(16px, 1.45vw, 21px)/1.52 var(--sans);
		max-width: 32ch;
		color: #eadce3;
		margin: 22px 0 13px;
	}
	.comparison {
		min-width: 0;
		background: #82564c;
		border-radius: 15px;
		padding: clamp(20px, 3.5vw, 58px);
		background-image: linear-gradient(135deg, #8e624e, #573b50);
	}
	.boards {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 8px;
		position: relative;
	}
	img {
		display: block;
		width: 100%;
		height: auto;
	}
	.enhanced .boards {
		display: block;
		max-width: 437px;
		margin: auto;
		isolation: isolate;
		box-shadow: 0 10px 24px #29142255;
	}
	.enhanced .result {
		position: absolute;
		inset: 0;
		clip-path: inset(0 0 0 var(--reveal));
	}
	.divider {
		position: absolute;
		inset: 0 auto 0 var(--reveal);
		width: 2px;
		background: #51345b;
		transform: translateX(-50%);
		pointer-events: none;
	}
	.divider span {
		position: absolute;
		left: 50%;
		top: 50%;
		transform: translate(-50%, -50%);
		display: grid;
		place-content: center;
		width: 41px;
		height: 41px;
		border-radius: 50%;
		border: 2px solid white;
		background: #38233f;
		color: white;
		font: 600 20px/1 var(--sans);
		white-space: pre;
		box-shadow: 0 2px 9px #1b102f50;
	}
	input {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		opacity: 0;
		cursor: ew-resize;
		margin: 0;
		appearance: none;
		touch-action: pan-y;
	}
	input::-webkit-slider-thumb {
		appearance: none;
		width: 1px;
	}
	input::-moz-range-thumb {
		width: 1px;
		border: 0;
	}
	.boards:focus-within {
		outline: 3px solid #fff1c9;
		outline-offset: 6px;
	}
	.legend {
		display: flex;
		max-width: 437px;
		margin: 14px auto 0;
		justify-content: space-between;
		font: 550 13px/1.4 var(--sans);
	}
	@media (max-width: 700px) {
		.spread {
			grid-template-columns: minmax(0, 1fr);
			gap: 21px;
		}
		h2 {
			font-size: clamp(45px, 10vw, 71px);
		}
		h2 em {
			display: inline;
		}
		p {
			margin: 13px 0 3px;
		}
		.comparison {
			padding: clamp(16px, 5vw, 32px);
		}
	}
</style>
