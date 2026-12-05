<script lang="ts">
	const groups = [
		{
			title: 'Play',
			links: [
				['Browser game', '/play/'],
				['Puzzle Galaxy', '/galaxy/'],
				['iPhone and iPad', '/app/']
			]
		},
		{
			title: 'Guides',
			links: [
				['How to play', '/how-to-play/'],
				['Solving techniques', '/techniques/'],
				['Difficulty levels', '/difficulty/']
			]
		},
		{
			title: 'Project',
			links: [
				['About', '/about/'],
				['Privacy', '/privacy/'],
				['AI reading guide', '/llms.txt'],
				['Source on GitHub', 'https://github.com/kcirtapfromspace/sudoku-core']
			]
		}
	];
</script>

<footer id="site-footer">
	<div class="wrap footer-inner">
		<div class="signature">
			<a href="/" aria-label="Ukodus homepage"
				><img src="/assets/icon-72.png" width="36" height="36" loading="lazy" alt="" />Ukodus</a
			><small>© {new Date().getFullYear()} Ukodus</small>
		</div>
		<nav aria-label="Footer">
			{#each groups as group}<div>
					<h2>{group.title}</h2>
					{#each group.links as [label, href]}<a {href}>{label}</a>{/each}
				</div>{/each}
		</nav>
	</div>
</footer>

<style>
	footer {
		background: #14213a;
		color: #f5f3e8;
		border-top: 1px solid #65748e;
	}
	.footer-inner {
		padding-block: clamp(32px, 4vw, 65px);
		display: grid;
		grid-template-columns: minmax(180px, 0.86fr) minmax(0, 1.55fr);
		gap: clamp(26px, 5vw, 85px);
	}
	.signature {
		display: flex;
		align-items: start;
		flex-direction: column;
		justify-content: space-between;
		gap: 16px;
	}
	.signature a {
		display: flex;
		align-items: center;
		gap: 12px;
		font: 500 clamp(30px, 3.6vw, 61px)/1 var(--serif);
		letter-spacing: -0.055em;
	}
	.signature img {
		border-radius: 7px;
	}
	small {
		color: #bac7df;
		font: 11px var(--mono);
	}
	nav {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 14px;
	}
	h2 {
		font: 550 12px var(--mono);
		margin: 0 0 11px;
		color: #dde9ac;
	}
	nav a {
		display: flex;
		align-items: center;
		color: #e3e8f5;
		min-height: 34px;
		font: 480 14px/1.4 var(--sans);
	}
	a:focus-visible {
		outline-color: #eef6ae;
	}
	@media (max-width: 690px) {
		.footer-inner {
			grid-template-columns: 1fr;
			gap: 23px;
		}
		.signature {
			flex-direction: row;
			align-items: center;
		}
		.signature img {
			width: 29px;
			height: 29px;
		}
		nav {
			gap: 7px;
		}
		nav a {
			font-size: 12px;
			min-height: 40px;
		}
		h2 {
			font-size: 11px;
		}
	}
</style>
