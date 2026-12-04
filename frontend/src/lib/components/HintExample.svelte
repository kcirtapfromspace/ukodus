<script lang="ts">
	let { linkToGame = true }: { linkToGame?: boolean } = $props();

	const puzzle = '530070000600195000098000060800060003400803001700020006060000280000419005000080079';
	const center = 40;
</script>

<section class="example" aria-label="Sudoku hint example">
	<div class="sheet">
		<div class="sheet-heading"><strong>Hint preview</strong><span>Row 5 · Column 5</span></div>
		<div class="board" role="img" aria-label="Sudoku board with the center cell selected. Its row contains 4, 8, 3 and 1. Its column contains 7, 9, 6, 2, 1 and 8.">
			{#each puzzle.split('') as digit, i}
				<span class:peer={Math.floor(i / 9) === 4 || i % 9 === 4} class:selected={i === center}
					class:box-right={i % 9 === 2 || i % 9 === 5}
					class:box-bottom={Math.floor(i / 9) === 2 || Math.floor(i / 9) === 5} aria-hidden="true">
					{#if i === center}<b class="question">?</b><b class="answer">5</b>{:else if digit !== '0'}{digit}{/if}
				</span>
			{/each}
		</div>
		<details>
			<summary><span class="closed">Reveal the hint</span><span class="opened">Hide the hint</span><span class="disclosure" aria-hidden="true">+</span></summary>
			<p><strong>The center cell is 5.</strong> Its row is missing 2, 5, 6, 7 and 9. Its column is missing 3, 4 and 5. Only 5 fits both.</p>
		</details>
	</div>
	{#if linkToGame}
		<a class="example-link full-game" href={'/play/?p=' + puzzle}>Play this puzzle <span aria-hidden="true">↗</span></a>
		<a class="example-link single-guide" href="/techniques/#singles">More about singles <span aria-hidden="true">→</span></a>
	{/if}
</section>

<style>
	.example { --tile: #fbfaff; --print: #352f46; --rule: #dbd7e3; --box-rule: #9f97ae; --pencil: #6343a0; --wash: #ece6fa;
		display: grid; justify-items: center; align-content: center; gap: 10px; padding: clamp(28px, 5vw, 62px) 20px 18px;
		background: radial-gradient(ellipse at 85% 6%, #e4dff7 0, transparent 57%), radial-gradient(ellipse at 8% 95%, #ab91be 0, transparent 62%), linear-gradient(135deg,#b8afd8,#c2b9e0 58%,#d9cadd);
		border-radius: 18px; }
	.sheet { width: min(100%, 346px); padding: clamp(14px, 2.1vw, 24px) clamp(16px, 2.4vw, 27px) 4px; border: 1px solid #ffffffa8; border-radius: 12px; background: var(--tile); color: var(--print);
		box-shadow: 0 21px 35px -18px #34234a6b, 0 4px 7px -3px #48325835; }
	.sheet-heading, summary { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
	.sheet-heading { margin-bottom: 16px; }
	.sheet-heading strong, summary { font: 600 14px/1.3 var(--sans); }
	.sheet-heading > span { font: 10px var(--mono); color: #655e73; }
	.board { display: grid; grid-template-columns: repeat(9,minmax(0,1fr)); aspect-ratio: 1; border: 1.5px solid var(--box-rule); }
	.board > span { display: grid; place-items: center; border-right: 1px solid var(--rule); border-bottom: 1px solid var(--rule); font: 500 clamp(16px,2.1vw,23px)/1 var(--sans); font-variant-numeric: tabular-nums; }
	.board > span:nth-child(9n) { border-right: 0; }
	.board > span:nth-last-child(-n+9) { border-bottom: 0; }
	.board > .box-right { border-right: 1.5px solid var(--box-rule); }
	.board > .box-bottom { border-bottom: 1.5px solid var(--box-rule); }
	.peer { background: var(--wash); }
	.selected { color: white; background: var(--pencil); outline: 2px solid var(--pencil); outline-offset: -1px; }
	.selected b { font-weight: 600; }
	summary { list-style: none; min-height: 48px; color: var(--pencil); border-radius: 3px; }
	summary::-webkit-details-marker { display: none; }
	summary:hover { text-decoration: underline; text-underline-offset: 3px; }
	summary:focus-visible { outline-color: var(--pencil); outline-offset: 1px; }
	.disclosure { font: 22px/1 var(--sans); transition: transform 180ms ease; }
	.opened, .answer, details[open] .closed, .sheet:has(details[open]) .question { display: none; }
	details[open] .opened, .sheet:has(details[open]) .answer { display: inline; }
	details[open] .disclosure { transform: rotate(45deg); }
	details p { margin: 0 0 16px; line-height: 1.6; font-size: 14px; }
	.example-link { display: inline-flex; align-items: center; gap: 10px; min-height: 44px; padding-inline: 8px; color: #382b4c; font-size: 12px; font-weight: 600; }
	.example-link:focus-visible { outline-color: #382b4c; }
	:global([data-theme='dark']) .example { background: radial-gradient(ellipse at 90% 5%, #514661, transparent 65%), #383144; }
	:global([data-theme='dark']) .example-link { color: #f0e8ff; }
	:global([data-theme='high-contrast']) .example { background: var(--paper); border: 1px solid var(--border); }
	:global([data-theme='high-contrast']) .sheet { --tile: #000; --print: #fff; --rule: #888; --box-rule: #fff; --wash: #303030; --pencil: #ffe28f; }
	:global([data-theme='high-contrast']) .selected { color: #000; }
	:global([data-theme='high-contrast']) .sheet-heading > span, :global([data-theme='high-contrast']) .example-link { color: #fff; }
	.single-guide { display: none; }
	@media (max-width: 639px) {
		.full-game { display: none; }
		.single-guide { display: inline-flex; }
	}
</style>
