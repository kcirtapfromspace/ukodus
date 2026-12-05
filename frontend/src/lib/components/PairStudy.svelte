<script lang="ts">
	// Column two of the guide puzzle after placing the center 5 and the 2 at R5C2.
	const cells = [
		{ row: 4, notes: [1, 5] },
		{ row: 6, notes: [1, 5] },
		{ row: 9, notes: [1, 4, 5] }
	];
</script>

<figure class="pair-study">
	<figcaption>Naked pair <span>Column 2</span></figcaption>
	<div
		class="pair-cells"
		aria-label="Rows four and six both contain only 1 and 5. Row nine starts with 1, 4 and 5."
	>
		{#each cells as cell, i}<div class="sample">
				<small>R{cell.row} C2</small>
				<div class:target={i === 2} class="cell">
					{#each [1, 2, 3, 4, 5, 6, 7, 8, 9] as digit}<span
							class:removed={i === 2 && (digit === 1 || digit === 5)}
							>{cell.notes.includes(digit) ? digit : ''}</span
						>{/each}
				</div>
			</div>{/each}
	</div>
	<details>
		<summary
			><span class="before">Eliminate 1 and 5</span><span class="after">Restore candidates</span><b
				aria-hidden="true">↔</b
			></summary
		>
		<p>The pair reserves 1 and 5. Only 4 remains in row nine.</p>
	</details>
</figure>

<style>
	.pair-study {
		margin: 0;
		background: #192742;
		color: #f6f4e9;
		padding: clamp(21px, 3vw, 49px);
		display: flex;
		flex-direction: column;
		justify-content: center;
	}
	figcaption {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 12px;
		font: 470 clamp(24px, 2.9vw, 42px)/1 var(--serif);
	}
	figcaption span,
	small {
		font: 500 11px var(--mono);
		color: #c6d5ef;
	}
	.pair-cells {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 7px;
		margin: clamp(20px, 2.4vw, 36px) 0 14px;
	}
	.sample small {
		display: block;
		margin-bottom: 6px;
	}
	.cell {
		aspect-ratio: 1;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		grid-template-rows: repeat(3, 1fr);
		background: #f7f5ec;
		color: #1e2e4b;
		align-items: center;
		text-align: center;
		font: 480 clamp(14px, 2.25vw, 34px) var(--serif);
		outline: 1px solid #d4def3;
	}
	.target {
		background: #dce5fb;
	}
	.cell span {
		transition:
			opacity 0.35s,
			transform 0.35s;
	}
	figure:has(details[open]) .removed {
		opacity: 0;
		transform: scale(0.52);
	}
	figure:has(details[open]) .target {
		background: #ddef9e;
	}
	summary {
		list-style: none;
		cursor: pointer;
		min-height: 44px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		border-block: 1px solid #76859d;
		font: 550 14px var(--sans);
	}
	summary::-webkit-details-marker {
		display: none;
	}
	.after,
	details[open] .before {
		display: none;
	}
	details[open] .after {
		display: inline;
	}
	details p {
		font: 400 14px/1.45 var(--sans);
		margin: 10px 0 0;
	}
</style>
