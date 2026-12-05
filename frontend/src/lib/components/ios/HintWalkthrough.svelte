<script lang="ts">
	import { examplePuzzle } from '$lib/hint-example';
	const steps = [
		{
			id: 'row',
			label: 'Check the row',
			explanation: 'The row leaves 2, 5, 6, 7 and 9.'
		},
		{
			id: 'column',
			label: 'Check the column',
			explanation: 'The column leaves 3, 4 and 5. Only 5 fits both.'
		},
		{
			id: 'place',
			label: 'Place the 5',
			explanation: 'One candidate remains. This is a naked single.'
		}
	];
	const row = Array.from(examplePuzzle.slice(36, 45), Number);
	const column = Array.from(examplePuzzle)
		.filter((_, i) => i % 9 === 4)
		.map(Number);
</script>

<section class="lesson" id="try-a-hint" aria-labelledby="lesson-title">
	<div class="spread wrap" role="group" aria-labelledby="lesson-title">
		{#each steps as step, i}<input
				class="step"
				type="radio"
				name="deduction"
				id={'step-' + step.id}
				checked={i === 0}
			/>{/each}
		<div class="copy">
			<p class="locator">Guided hint · Row 5, column 5</p>
			<h2 id="lesson-title">Why <em>five?</em></h2>

			<div class="steps">
				{#each steps as step, i}<label for={'step-' + step.id}
						><b aria-hidden="true">{i + 1}</b>{step.label}</label
					>{/each}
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
			<div class="reason">
				{#each steps as step}<p class={step.id}>{step.explanation}</p>{/each}
			</div>
		</div>
		<div class="sheet">
			<div class="caption">The center square <span>R5 · C5</span></div>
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
		</div>
	</div>
</section>

<style>
	.spread {
		position: relative;
		display: grid;
		align-items: center;
	}
	.step {
		position: absolute;
		width: 1px;
		height: 1px;
		opacity: 0;
	}
	h2 {
		margin: 0;
		font: 470 68px/0.98 var(--serif);
		letter-spacing: -0.055em;
	}
	h2 em {
		font-weight: 420;
	}
	.steps {
		display: flex;
		flex-wrap: wrap;
	}
	label {
		display: inline-flex;
		align-items: center;
		gap: 7px;
		color: var(--ink);
		font: 550 13px var(--sans);
		cursor: pointer;
	}
	label b {
		font: 11px var(--mono);
	}
	#step-row:checked ~ .copy [for='step-row'],
	#step-column:checked ~ .copy [for='step-column'],
	#step-place:checked ~ .copy [for='step-place'] {
		background: var(--ink);
		color: var(--paper);
	}
	#step-row:focus-visible ~ .copy [for='step-row'],
	#step-column:focus-visible ~ .copy [for='step-column'],
	#step-place:focus-visible ~ .copy [for='step-place'] {
		outline: 2px solid var(--accent);
		outline-offset: 3px;
	}
	.reason p {
		display: none;
		line-height: 1.5;
		color: var(--muted);
	}
	#step-row:checked ~ .copy .row,
	#step-column:checked ~ .copy .column,
	#step-place:checked ~ .copy .place {
		display: block;
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(9, 1fr);
	}
	.grid > span {
		display: grid;
		place-items: center;
		aspect-ratio: 1;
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
		transition-delay: calc(var(--vertical) * 24ms);
	}
	.grid .target {
		outline: 2px solid var(--accent);
		outline-offset: -2px;
	}
	.target b {
		opacity: 0;
	}
	#step-place:checked ~ .sheet .target b {
		opacity: 1;
		animation: place-digit 0.36s ease-out;
	}
	@keyframes place-digit {
		from {
			transform: scale(1.5);
			opacity: 0.1;
		}
	}
	.candidates {
		display: grid;
		grid-template-columns: repeat(9, 1fr);
		text-align: center;
		color: var(--ink);
	}
	.candidates .in-row,
	#step-column:checked ~ .copy .in-column,
	#step-place:checked ~ .copy .candidates span:not(.last) {
		text-decoration: line-through;
	}
	.lesson {

		background: var(--paper);
		color: var(--ink);
		padding: 0;
	}
	.spread {
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
		grid-template-areas: 'board copy';
		gap: clamp(34px, 7vw, 112px);
		padding-block: clamp(50px, 6.6vw, 108px);
		border: 0;
	}
	.copy {
		grid-area: copy;
	}
	.sheet {
		grid-area: board;
		position: relative;
		background: transparent;
		box-shadow: none;
		border: 0;
		border-radius: 0;
		padding: 0;
		max-width: 540px;
		width: 100%;
	}
	h2 {
		font-size: clamp(68px, 8vw, 126px);
		color: var(--ink);
	}
	h2 em {
		color: var(--accent);
	}
	.copy .locator,
	.caption {
		font: 550 12px/1.3 var(--mono);
		margin: 0 0 15px;
		color: var(--muted);
	}
	.caption {
		display: flex;
		justify-content: space-between;
		padding-bottom: 10px;
		border-bottom: 1px solid var(--ink);
	}
	.grid {
		background: var(--paper2);
		border: 2px solid #283951;
	}
	.grid > span {
		font: 470 clamp(14px, 2vw, 31px)/1 var(--serif);
	}
	.steps {
		gap: 0;
		margin: 25px 0 20px;
		border-block: 1px solid var(--border);
	}
	label {
		border: 0;
		background: transparent;
		border-radius: 0;
		padding: 7px 10px;
		min-height: 44px;
		font-size: 13px;
	}
	.candidates {
		gap: 2px;
		margin-top: 0;
	}
	.candidates span {
		border-bottom: 2px solid var(--ink);
		border-radius: 0;
		font: 500 clamp(20px, 2.8vw, 46px)/1.4 var(--serif);
	}
	.candidates .in-row,
	#step-column:checked ~ .copy .in-column,
	#step-place:checked ~ .copy .candidates span:not(.last) {
		color: #707b8c;
		border-color: #b9bfcc;
		text-decoration-thickness: 1px;
	}
	#step-column:checked ~ .copy .last,
	#step-place:checked ~ .copy .last {
		color: #142547;
		background: #dbec9a;
		border-color: #496521;
	}
	#step-column:checked ~ .sheet .peer-row,
	#step-place:checked ~ .sheet .peer-row,
	#step-place:checked ~ .sheet .peer-col {
		background: #e9eef7;
	}
	#step-column:checked ~ .sheet .peer-col {
		background: #c9d5ff;
	}
	#step-place:checked ~ .sheet .target {
		background: #d7eb83;
		color: #1a2940;
		outline-color: #3b4b20;
	}
	.reason {
		min-height: 3.5em;
	}
	.reason p {
		margin: 15px 0 0;
		font-size: 15px;
	}
	@media (max-width: 760px) {
		.spread {
			grid-template-columns: minmax(0, 1fr);
			grid-template-areas: 'copy' 'board';
			gap: 17px;
		}
		.sheet {
			max-width: 415px;
		}
		.steps {
			margin: 15px 0 12px;
		}
		.reason {
			min-height: 2.3em;
		}
		.reason p {
			margin-top: 9px;
		}
		.caption {
			margin-bottom: 8px;
		}
		.candidates span {
			font-size: clamp(24px, 5vw, 34px);
		}
		h2 {
			font-size: clamp(62px, 12vw, 91px);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.grid span,
		.target b {
			animation: none !important;
			transition: none !important;
		}
	}
	@supports (animation-timeline: view()) {
		@media (prefers-reduced-motion: no-preference) {
			#step-row:checked ~ .sheet .peer-row {
				animation: read-across linear both;
				animation-timeline: view(block);
				animation-range: entry calc(10% + var(--order) * 3%) entry calc(56% + var(--order) * 3%);
			}
			@keyframes read-across {
				from {
					background: var(--paper2);
				}
				to {
					background: var(--accent-soft);
				}
			}
		}
	}
 :global([data-theme='dark']) .grid,:global([data-theme='high-contrast']) .grid{color:#172a48;background:#fffcf4}
 :global([data-theme='dark']) .peer-row,:global([data-theme='dark']) .peer-col,:global([data-theme='high-contrast']) .peer-row,:global([data-theme='high-contrast']) .peer-col{--accent-soft:#dce5ff}
</style>
