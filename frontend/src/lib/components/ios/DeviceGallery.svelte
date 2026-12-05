<section id="appearance" class="gallery" aria-labelledby="gallery-title">
	<div class="gallery-inner wrap">
		<input type="radio" name="appearance" id="look-light" checked />
		<input type="radio" name="appearance" id="look-dark" />
		<div class="copy">
			<h2 id="gallery-title">The same grid,<br /><em>in a different light.</em></h2>
			<p>
				A pocket-sized board on iPhone. Room to spread out on iPad. See the same puzzle in both
				appearances.
			</p>
			<div class="switch" role="group" aria-label="App appearance">
				<label for="look-light"><i class="sun" aria-hidden="true"></i>Light</label>
				<label for="look-dark"><i class="moon" aria-hidden="true"></i>Dark</label>
			</div>
		</div>
		<div
			class="display"
			role="img"
			aria-label="The same Sudoku puzzle on iPad and iPhone in the selected appearance"
		>
			<div class="pool"></div>
			<div class="devices">
				{#each ['pad', 'phone'] as kind}
					<div class={'device ' + kind}>
						<div class="screens">
							<img
								src={'/assets/ios-tour/' + kind + '-light.webp'}
								loading="lazy"
								width={kind === 'pad' ? 1100 : 670}
								height={kind === 'pad' ? 1596 : 1457}
								alt=""
							/>
							<img
								class="night"
								src={'/assets/ios-tour/' + kind + '-dark.webp'}
								loading="lazy"
								width={kind === 'pad' ? 1100 : 670}
								height={kind === 'pad' ? 1596 : 1457}
								alt=""
							/>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>

<style>
	.gallery {
		background: #20242b;
		color: #f4f0ea;
		overflow: hidden;
		isolation: isolate;
	}
	.gallery-inner {
		display: grid;
		grid-template-columns: 0.8fr 1.2fr;
		gap: 36px;
		position: relative;
		align-items: center;
		min-height: clamp(550px, 47vw, 700px);
	}
	input {
		position: absolute;
		opacity: 0;
		width: 1px;
		height: 1px;
	}
	.copy {
		z-index: 2;
		padding-block: 48px;
	}
	h2 {
		font: 470 clamp(38px, 4.35vw, 73px)/1.04 var(--serif);
		letter-spacing: -0.06em;
		margin: 0;
	}
	h2 em {
		color: #d0c5ad;
		font-weight: 430;
	}
	p {
		max-width: 34ch;
		margin: 24px 0;
		color: #d2d4d8;
		font-size: 16px;
		line-height: 1.65;
	}
	.switch {
		display: inline-flex;
		padding: 4px;
		background: #14171c;
		border: 1px solid #747981;
		border-radius: 80px;
	}
	label {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 8px;
		min-height: 42px;
		min-width: 82px;
		padding: 6px 12px;
		border-radius: 40px;
		color: #e1e1df;
		font: 550 13px var(--sans);
		cursor: pointer;
		transition:
			color 0.25s,
			background 0.25s;
	}
	.sun {
		width: 13px;
		height: 13px;
		border: 1px solid currentColor;
		border-radius: 50%;
		background: radial-gradient(circle, currentColor 33%, transparent 40%);
	}
	.moon {
		width: 12px;
		height: 12px;
		border-radius: 50%;
		box-shadow: inset -4px -1px currentColor;
	}
	#look-light:checked ~ .copy [for='look-light'],
	#look-dark:checked ~ .copy [for='look-dark'] {
		background: #eeeae0;
		color: #23262c;
	}
	#look-light:focus-visible ~ .copy [for='look-light'],
	#look-dark:focus-visible ~ .copy [for='look-dark'] {
		outline: 2px solid #f6ca90;
		outline-offset: 3px;
	}
	.display {
		position: relative;
		height: 100%;
		min-width: 0;
		container-type: inline-size;
	}
	.pool {
		position: absolute;
		inset: -40% -34%;
		pointer-events: none;
		background: radial-gradient(ellipse closest-side, #79756688, transparent);
		transition: opacity 0.7s ease;
	}
	.devices {
		position: absolute;
		inset: 0;
	}
	.device {
		position: absolute;
		background: linear-gradient(130deg, #dbd6c8, #646360 28%, #b6b3a9 52%, #4c4c4b 78%, #c6c3b6);
		border: 1px solid #adada7;
		box-shadow:
			1px 2px 0 1px #3c3a39,
			10px 25px 25px #11131699,
			28px 38px 34px #11131672;
	}
	.pad {
		width: 58%;
		left: 12%;
		bottom: 2%;
		padding: 0.8cqw;
		border-radius: 4cqw;
		transform: rotate(-7deg);
	}
	.phone {
		width: 30%;
		right: 7%;
		bottom: 4%;
		padding: 0.66cqw;
		border-radius: 4.4cqw;
		transform: rotate(7deg);
	}
	.screens {
		position: relative;
		background: #121314;
		overflow: hidden;
	}
	.pad .screens {
		padding: 2cqw;
		border-radius: 3.25cqw;
	}
	.phone .screens {
		padding: 0.4cqw;
		border-radius: 3.7cqw;
	}
	img {
		display: block;
		width: 100%;
		height: auto;
	}
	.pad img {
		border-radius: 1.35cqw;
	}
	.phone img {
		border-radius: 3.25cqw;
	}
	.phone .screens::after {
		content: '';
		position: absolute;
		left: 39%;
		top: 2.5%;
		width: 22%;
		height: 3%;
		border-radius: 20px;
		background: #101010;
	}
	.night {
		position: absolute;
		opacity: 0;
		transition: opacity 0.55s ease;
	}
	.pad .night {
		top: 2cqw;
		left: 2cqw;
		width: calc(100% - 4cqw);
	}
	.phone .night {
		top: 0.4cqw;
		left: 0.4cqw;
		width: calc(100% - 0.8cqw);
	}
	#look-dark:checked ~ .display .night {
		opacity: 1;
	}
	#look-dark:checked ~ .display .pool {
		opacity: 0.32;
	}
	@media (prefers-reduced-motion: no-preference) {
		@supports (animation-timeline: view()) {
			.devices {
				animation: arrive linear both;
				animation-timeline: view();
				animation-range: entry 0% entry 85%;
			}
		}
	}
	@keyframes arrive {
		from {
			transform: translateY(5.5%) scale(0.975);
		}
	}
	@media (max-width: 900px) {
		.gallery-inner {
			min-height: 475px;
			gap: 12px;
		}
		.pad {
			width: 64%;
			bottom: 10%;
			left: 7%;
		}
		.phone {
			width: 33%;
			bottom: 9%;
			right: 3%;
		}
	}
	@media (max-width: 640px) {
		.gallery-inner {
			grid-template-columns: 1fr;
			gap: 0;
		}
		.copy {
			padding: 48px 6px 15px;
		}
		p {
			margin: 16px 0;
		}
		.display {
			height: clamp(300px, 78vw, 425px);
		}
		.pad {
			width: min(53%, 225px);
			left: 18%;
			bottom: 3%;
		}
		.phone {
			width: min(27%, 112px);
			right: 11%;
			bottom: 5%;
		}
	}
</style>
