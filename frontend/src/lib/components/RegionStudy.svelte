<script lang="ts">
	const solution =
		'534678912672195348198342567859761423426853791713924856961537284287419635345286179';
	const regions = ['Row', 'Column', 'Box'];
</script>

<figure class="region-study">
	<figcaption>One of each digit</figcaption>
	<fieldset>
		<legend class="sr-only">Highlight a region of the solved grid</legend>
		{#each regions as region, i}<label
				><input type="radio" name="unit-study" value={region} checked={i === 0} /><span
					>{region}</span
				></label
			>{/each}
	</fieldset>
	<div
		class="region-board"
		role="img"
		aria-label="A solved Sudoku. Each highlighted region contains the digits 1 through 9 exactly once."
	>
		{#each solution as digit, i}<span
				class:row={Math.floor(i / 9) === 4}
				class:col={i % 9 === 4}
				class:box={Math.floor(i / 27) === 1 && Math.floor((i % 9) / 3) === 1}
				style={'--x:' + (i % 9) + ';--y:' + Math.floor(i / 9)}>{digit}</span
			>{/each}
	</div>
</figure>

<style>
	.region-study {
		display: grid;
		grid-template-columns: 1fr auto;
		gap: 12px;
		align-items: center;
		margin: 0;
		background: var(--field);
		color: var(--on-field);
		padding: clamp(18px, 2.4vw, 38px);
	}
	figcaption {
		font: 550 13px var(--sans);
	}
	fieldset {
		border: 0;
		padding: 0;
		margin: 0;
		display: flex;
		gap: 2px;
	}
	label {
		position: relative;
		cursor: pointer;
	}
	fieldset input {
		position: absolute;
		opacity: 0;
		width: 1px;
		height: 1px;
		top: 50%;
	}
	label span {
		display: grid;
		place-items: center;
		padding: 0 10px;
		min-height: 38px;
		border: 1px solid #ffffff63;
		font: 550 12px var(--sans);
	}
	input:checked + span {
		background: var(--mark);
		color: var(--mark-ink);
		border-color: transparent;
	}
	input:focus-visible + span {
		outline: 2px solid white;
		outline-offset: 2px;
	}
	.region-board {
		grid-column: 1/-1;
		display: grid;
		grid-template-columns: repeat(9, 1fr);
		width: min(100%, 340px);
		justify-self: center;
		border: 2px solid #152544;
		background: #f9f7ef;
		color: #33435c;
	}
	.region-board span {
		display: grid;
		place-items: center;
		aspect-ratio: 1;
		border: solid #bfc8d3;
		border-width: 0 1px 1px 0;
		font: 470 clamp(14px, 1.6vw, 24px)/1 var(--serif);
		transition:
			background 0.2s,
			color 0.2s;
	}
	.region-board span:nth-child(3n) {
		border-right-color: #41506c;
	}
	.region-board span:nth-child(n + 19):nth-child(-n + 27),
	.region-board span:nth-child(n + 46):nth-child(-n + 54) {
		border-bottom-color: #41506c;
	}
	.region-study:has([value='Row']:checked) .row,
	.region-study:has([value='Column']:checked) .col,
	.region-study:has([value='Box']:checked) .box {
		background: #ddef9e;
		color: #172647;
	}
	.region-study:has([value='Row']:checked) .row {
		transition-delay: calc(var(--x) * 18ms);
	}
	.region-study:has([value='Column']:checked) .col {
		transition-delay: calc(var(--y) * 18ms);
	}
	@media (max-width: 760px) {
		.region-board {
			width: min(100%, 280px);
		}
	}
	@media (max-width: 375px) {
		.region-study {
			padding: 13px;
			gap: 8px;
		}
		label span {
			padding-inline: 6px;
		}
	}
</style>
