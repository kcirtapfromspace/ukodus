<script lang="ts">
	import { examplePuzzle } from '$lib/hint-example';
	const steps = [
		{
			id: 'row',
			label: 'Check the row',
			explanation:
				'The row already contains 4, 8, 3 and 1. That leaves five possibilities for the center.'
		},
		{
			id: 'column',
			label: 'Check the column',
			explanation:
				'The column is missing 3, 4 and 5. Of the five possibilities left in the row, only 5 also fits the column.'
		},
		{
			id: 'place',
			label: 'Place the 5',
			explanation:
				'The center square has exactly one candidate. Placing the 5 completes this naked single.'
		}
	];
	const row = Array.from(examplePuzzle.slice(36, 45), Number);
	const column = Array.from(examplePuzzle)
		.filter((_, i) => i % 9 === 4)
		.map(Number);
</script>

<section class="lesson wrap" id="try-a-hint" aria-labelledby="lesson-title">
	<div class="spread" role="group" aria-labelledby="lesson-title">
		{#each steps as step, i}<input
				class="step"
				type="radio"
				name="deduction"
				id={'step-' + step.id}
				checked={i === 0}
			/>{/each}
		<div class="copy">
			<h2 id="lesson-title">Try the hint <em>yourself.</em></h2>
			<p>The film follows the center square. Work through the same move on the board.</p>
			<div class="steps">
				{#each steps as step, i}<label for={'step-' + step.id}
						><b aria-hidden="true">{i + 1}</b>{step.label}</label
					>{/each}
			</div>
			<div class="reason">
				{#each steps as step}<p class={step.id}>{step.explanation}</p>{/each}
			</div>
		</div>
		<div class="sheet">
			<div class="caption">Row 5 <span>×</span> Column 5</div>
			<div
				class="grid"
				role="img"
				aria-label="Sudoku example with row five and column five crossing at the center"
			>
				{#each examplePuzzle as value, i}
					<span
						aria-hidden="true"
						class:peer-row={Math.floor(i / 9) === 4}
						class:peer-col={i % 9 === 4}
						class:target={i === 40}
						style={'--order:' + (i % 9) + ';--vertical:' + Math.floor(i / 9)}
					>
						{#if i === 40}<b>5</b>{:else if value !== '0'}{value}{/if}
					</span>
				{/each}
			</div>
			<div class="candidates" aria-label="Possible digits for the center square">
				{#each [1, 2, 3, 4, 5, 6, 7, 8, 9] as digit}
					<span
						class:in-row={row.includes(digit)}
						class:in-column={column.includes(digit)}
						class:last={digit === 5}>{digit}</span
					>
				{/each}
			</div>
		</div>
	</div>
</section>

<style>
	.lesson {
		padding-block: clamp(44px, 6.5vw, 100px) 0;
	}
	.spread {
		position: relative;
		display: grid;
		grid-template-columns: 1.12fr 0.88fr;
		align-items: center;
		gap: clamp(28px, 6vw, 95px);
		padding: clamp(24px, 5vw, 78px);
		border: 1px solid var(--border);
		background: var(--surface-muted);
		border-radius: 18px;
	}
	.step {
		position: absolute;
		width: 1px;
		height: 1px;
		opacity: 0;
	}
	h2 {
		margin: 0;
		font: 480 clamp(35px, 4.1vw, 68px)/1.04 var(--serif);
		letter-spacing: -0.055em;
	}
	h2 em {
		font-weight: 420;
		color: var(--muted);
	}
	p {
		margin: 18px 0;
		max-width: 40ch;
		color: var(--muted);
		line-height: 1.65;
	}
	.steps {
		display: flex;
		flex-wrap: wrap;
		gap: 7px;
	}
	label {
		display: inline-flex;
		align-items: center;
		gap: 7px;
		min-height: 42px;
		padding: 8px 12px;
		border-radius: 7px;
		border: 1px solid var(--border);
		color: var(--ink);
		background: var(--paper);
		font: 550 13px var(--sans);
		cursor: pointer;
	}
	label b {
		font: 10px var(--mono);
		opacity: 0.8;
	}
	#step-row:checked ~ .copy [for='step-row'],
	#step-column:checked ~ .copy [for='step-column'],
	#step-place:checked ~ .copy [for='step-place'] {
		background: var(--ink);
		border-color: var(--ink);
		color: var(--paper);
	}
	#step-row:focus-visible ~ .copy [for='step-row'],
	#step-column:focus-visible ~ .copy [for='step-column'],
	#step-place:focus-visible ~ .copy [for='step-place'] {
		outline: 2px solid var(--focus);
		outline-offset: 3px;
	}
	.reason {
		min-height: 5.3em;
	}
	.reason p {
		display: none;
		font-size: 14px;
	}
	#step-row:checked ~ .copy .row,
	#step-column:checked ~ .copy .column,
	#step-place:checked ~ .copy .place {
		display: block;
	}
	.sheet {
		padding: clamp(14px, 2vw, 30px);
		background: var(--paper2);
		color: var(--ink);
		border: 1px solid var(--border);
		border-radius: 10px;
		box-shadow: 0 10px 22px -14px #27252755;
	}
	.caption {
		display: flex;
		align-items: center;
		gap: 9px;
		font: 11px var(--mono);
		margin-bottom: 13px;
	}
	.caption span {
		color: var(--muted);
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(9, 1fr);
		gap: 0;
		margin: 0;
		border: 1px solid var(--faint);
		border-radius: 0;
	}
	.grid > span {
		display: grid;
		place-items: center;
		aspect-ratio: 1;
		font: 500 clamp(12px, 1.5vw, 22px)/1 var(--sans);
		border-right: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
		transition:
			background-color 0.24s,
			color 0.24s;
	}
	.grid > span:nth-child(3n) {
		border-right-color: var(--faint);
	}
	.grid > span:nth-child(n + 19):nth-child(-n + 27),
	.grid > span:nth-child(n + 46):nth-child(-n + 54) {
		border-bottom-color: var(--faint);
	}
	.grid > span:nth-child(9n) {
		border-right: 0;
	}
	.grid > span:nth-child(n + 73) {
		border-bottom: 0;
	}
	#step-row:checked ~ .sheet .peer-row {
		background: var(--accent-soft);
		transition-delay: calc(var(--order) * 24ms);
	}
	#step-column:checked ~ .sheet .peer-col {
		background: var(--accent-soft);
		transition-delay: calc(var(--vertical) * 24ms);
	}
	.sheet .grid .target {
		outline: 2px solid var(--accent);
		outline-offset: -2px;
		color: var(--accent);
	}
	.target b {
		opacity: 0;
	}
	#step-place:checked ~ .sheet .target {
		background: var(--accent);
		color: var(--paper);
	}
	#step-place:checked ~ .sheet .target b {
		opacity: 1;
		animation: place-digit 0.36s cubic-bezier(0.18, 0.94, 0.28, 1.15);
	}
	@keyframes place-digit {
		from {
			transform: scale(1.55);
			opacity: 0.1;
		}
	}
	.candidates {
		display: grid;
		grid-template-columns: repeat(9, 1fr);
		text-align: center;
		margin-top: 10px;
		color: var(--ink);
	}
	.candidates span {
		font: 550 13px/1.8 var(--mono);
		border-radius: 4px;
	}
	.candidates .in-row,
	#step-column:checked ~ .sheet .in-column,
	#step-place:checked ~ .sheet .candidates span:not(.last) {
		color: var(--faint);
		text-decoration: line-through;
	}
	#step-column:checked ~ .sheet .last,
	#step-place:checked ~ .sheet .last {
		color: var(--paper);
		background: var(--ink);
	}
	@media (max-width: 760px) {
		.spread {
			grid-template-columns: 1fr;
			gap: 12px;
		}
		.sheet {
			width: min(100%, 395px);
			justify-self: center;
		}
		.reason {
			min-height: 0;
		}
		.grid > span {
			font-size: clamp(14px, 4vw, 20px);
		}
		label {
			font-size: 12px;
			padding-inline: 10px;
		}
	}
</style>
