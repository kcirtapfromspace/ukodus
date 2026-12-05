<section id="appearance" class="gallery" aria-labelledby="gallery-title">
	<div class="gallery-inner wrap">
		<input type="radio" name="appearance" id="look-light" checked /><input
			type="radio"
			name="appearance"
			id="look-dark"
		/>
		<div class="copy">
			<h2 id="gallery-title">On iPad.</h2>
			<p>The same puzzle, in landscape.</p>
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
		color: #f6f5f0;
		background: #22252a;
	}
	.gallery-inner {
		position: relative;
		display: grid;
		grid-template-columns: 0.52fr 1.48fr;
		align-items: center;
		gap: clamp(24px, 4vw, 70px);
		padding-block: clamp(42px, 6vw, 90px);
	}
	input {
		position: absolute;
		opacity: 0;
		width: 1px;
		height: 1px;
	}
	h2 {
		margin: 0;
		font: 480 clamp(40px, 4.6vw, 70px)/1.05 var(--serif);
		letter-spacing: -0.05em;
	}
	p {
		color: #d7d9dc;
		line-height: 1.6;
		margin: 14px 0 22px;
	}
	.switch {
		display: inline-flex;
		gap: 3px;
		border-radius: 25px;
		padding: 3px;
		background: #17191d;
		border: 1px solid #656870;
	}
	label {
		cursor: pointer;
		display: inline-grid;
		place-items: center;
		min-height: 40px;
		min-width: 67px;
		border-radius: 22px;
		font: 550 13px var(--sans);
	}
	#look-light:checked ~ .copy [for='look-light'],
	#look-dark:checked ~ .copy [for='look-dark'] {
		background: #f2f0e8;
		color: #24262b;
	}
	#look-light:focus-visible ~ .copy [for='look-light'],
	#look-dark:focus-visible ~ .copy [for='look-dark'] {
		outline: 2px solid white;
		outline-offset: 3px;
	}
	.display {
		position: relative;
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
		transition: opacity 0.32s ease;
	}
	#look-dark:checked ~ .display .night {
		opacity: 1;
	}
	@media (max-width: 650px) {
		.gallery-inner {
			grid-template-columns: 1fr;
			gap: 22px;
		}
		.copy p {
			margin: 10px 0 14px;
		}
	}
</style>
