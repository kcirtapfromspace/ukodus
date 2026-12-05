<section id="appearance" class="gallery" aria-labelledby="gallery-title">
	<div class="gallery-inner wrap">
		<input type="radio" name="appearance" id="look-light" checked /><input
			type="radio"
			name="appearance"
			id="look-dark"
		/>
		<div class="copy">
			<p class="platform">Ukodus on iPad</p>
			<h2 id="gallery-title">A wider <em>view.</em></h2>
			<p>The board and keypad, side by side.</p>
			<div class="switch" role="group" aria-label="iPad appearance">
				<label for="look-light">Light</label><label for="look-dark">Dark</label>
			</div>
		</div>
		<div
			class="display"
			role="img"
			aria-label="Ukodus running in landscape on iPad Pro. Both appearances show the same selected center square."
		>
			<img
				src="/assets/ios-native/ipad-light.webp"
				width="1210"
				height="834"
				loading="lazy"
				alt=""
			/>
			<img
				class="night"
				src="/assets/ios-native/ipad-dark.webp"
				width="1210"
				height="834"
				loading="lazy"
				alt=""
			/>
		</div>
	</div>
</section>

<style>
	.gallery {
		position: relative;
		isolation: isolate;
		overflow: hidden;
		background: #dce6e5;
		color: #172a31;
		transition:
			background-color 0.55s,
			color 0.55s;
	}
	.gallery::before {
		content: '';
		position: absolute;
		z-index: -1;
		inset: 0;
		background: radial-gradient(ellipse at 73% 58%, #abbccf 0%, transparent 62%);
		transition: opacity 0.55s;
	}
	.gallery:has(#look-dark:checked) {
		background: #141325;
		color: #f1eaed;
	}
	.gallery:has(#look-dark:checked)::before {
		opacity: 0.16;
	}
	.gallery-inner {
		position: relative;
		display: grid;
		grid-template-columns: minmax(0, 0.63fr) minmax(0, 1.37fr);
		align-items: center;
		gap: clamp(28px, 5vw, 80px);
		padding-block: clamp(56px, 7vw, 120px);
	}
	input {
		position: absolute;
		opacity: 0;
		width: 1px;
		height: 1px;
	}
	h2 {
		margin: 12px 0 18px;
		font: 470 clamp(49px, 5.8vw, 91px)/0.96 var(--serif);
		letter-spacing: -0.06em;
	}
	h2 em {
		display: block;
		font-weight: 420;
	}
	p {
		line-height: 1.5;
		margin: 0 0 22px;
	}
	.platform {
		margin: 0;
		font: 550 13px/1.5 var(--sans);
	}
	.switch {
		display: inline-flex;
		gap: 2px;
		border-radius: 28px;
		padding: 3px;
		border: 1px solid currentColor;
	}
	label {
		cursor: pointer;
		display: inline-grid;
		place-items: center;
		min-height: 40px;
		min-width: 68px;
		border-radius: 24px;
		font: 550 13px var(--sans);
	}
	#look-light:checked ~ .copy [for='look-light'] {
		background: #203337;
		color: white;
	}
	#look-dark:checked ~ .copy [for='look-dark'] {
		background: #f6eff7;
		color: #242133;
	}
	#look-light:focus-visible ~ .copy [for='look-light'],
	#look-dark:focus-visible ~ .copy [for='look-dark'] {
		outline: 2px solid currentColor;
		outline-offset: 5px;
	}
	.display {
		position: relative;
		filter: drop-shadow(4px 22px 22px #1a263834);
	}
	img {
		display: block;
		width: 100%;
		height: auto;
	}
	.night {
		position: absolute;
		inset: 0;
		opacity: 0;
		transition: opacity 0.48s cubic-bezier(0.25, 0.7, 0.25, 1);
	}
	#look-dark:checked ~ .display .night {
		opacity: 1;
	}
	@media (max-width: 650px) {
		.gallery-inner {
			grid-template-columns: 1fr;
			gap: 25px;
			padding-block: 41px;
		}
		h2 {
			font-size: 52px;
			margin: 7px 0 8px;
		}
		h2 em {
			display: inline;
		}
		.copy p:not(.platform) {
			margin-bottom: 14px;
		}
	}
</style>
