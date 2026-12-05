<section id="appearance" class="gallery" aria-labelledby="gallery-title">
	<div class="gallery-inner wrap">
		<input type="radio" name="appearance" id="look-light" checked /><input
			type="radio"
			name="appearance"
			id="look-dark"
		/>
		<input type="radio" name="ipad-view" id="view-all" checked /><input
			type="radio"
			name="ipad-view"
			id="view-center"
		/><input type="radio" name="ipad-view" id="view-keys" />
		<header>
			<div>
				<p>Ukodus on iPad</p>
				<h2 id="gallery-title">A wider <em>view.</em></h2>
			</div>
			<div class="switch" role="group" aria-label="iPad appearance">
				<label for="look-light"><i aria-hidden="true">☼</i> Light</label><label for="look-dark"
					><i aria-hidden="true">◐</i> Dark</label
				>
			</div>
		</header>
		<div class="workspace">
			<div class="display">
				<div class="capture">
					<img
						src="/assets/ios-native/ipad-light.webp"
						width="1210"
						height="834"
						loading="lazy"
						alt="Ukodus in landscape on iPad Pro with the center square selected and keypad beside it"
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
			<nav aria-label="iPad close-ups" class="angles">
				<label for="view-all"><span class="mini all" aria-hidden="true"></span>Full layout</label>
				<label for="view-center"
					><span class="mini center" aria-hidden="true"></span>Center square</label
				>
				<label for="view-keys"><span class="mini keys" aria-hidden="true"></span>Keypad</label>
			</nav>
		</div>
	</div>
</section>

<style>
	.gallery {
		--surface: #d7e1e7;
		--ink: #172a35;
		--rule: #7d909a;
		--picked: #20343f;
		--on: #fff;
		background: var(--surface);
		color: var(--ink);
		transition:
			background 0.5s,
			color 0.5s;
	}
	.gallery:has(#look-dark:checked) {
		--surface: #222737;
		--ink: #f5f5ef;
		--rule: #8c93a1;
		--picked: #e2e8fc;
		--on: #242838;
	}
	.gallery-inner {
		position: relative;
		padding-block: clamp(44px, 6vw, 95px);
	}
	input {
		position: absolute;
		width: 1px;
		height: 1px;
		opacity: 0;
	}
	header {
		display: flex;
		align-items: end;
		justify-content: space-between;
		gap: 12px;
		margin: 0 0 clamp(14px, 2vw, 28px);
	}
	header p {
		font: 550 12px var(--mono);
		color: inherit;
		margin: 0 0 11px;
	}
	h2 {
		font: 470 clamp(48px, 6.7vw, 108px)/0.93 var(--serif);
		letter-spacing: -0.06em;
		margin: 0;
		color: inherit;
	}
	h2 em {
		font-weight: 410;
	}
	label {
		cursor: pointer;
		font: 550 14px var(--sans);
		color: inherit;
	}
	.switch {
		display: inline-flex;
		align-self: end;
		border: 1px solid var(--rule);
		padding: 3px;
		border-radius: 25px;
	}
	.switch label {
		display: flex;
		align-items: center;
		gap: 5px;
		border-radius: 22px;
		padding: 8px 13px;
		min-height: 37px;
	}
	.switch i {
		font: 16px/1 var(--sans);
	}
	#look-light:checked ~ header [for='look-light'],
	#look-dark:checked ~ header [for='look-dark'] {
		background: var(--picked);
		color: var(--on);
	}
	.workspace {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(124px, 0.22fr);
		align-items: center;
		gap: clamp(15px, 2.8vw, 44px);
		padding-top: clamp(15px, 2vw, 29px);
		border-top: 1px solid var(--rule);
	}
	.display {
		overflow: hidden;
		position: relative;
		border: 1px solid var(--rule);
		border-radius: 5px;
		isolation: isolate;
		box-shadow: 0 8px 21px #14223518;
	}
	.capture {
		position: relative;
		transform-origin: 0 0;
		transition: transform 0.72s cubic-bezier(0.22, 0.7, 0.17, 1);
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
		transition: opacity 0.4s;
	}
	#look-dark:checked ~ .workspace .night {
		opacity: 1;
	}
	#view-center:checked ~ .workspace .capture {
		transform: translate(0, -54%) scale(2.05);
	}
	#view-keys:checked ~ .workspace .capture {
		transform: translate(-83%, -4%) scale(1.85);
	}
	.angles {
		display: grid;
		gap: 6px;
	}
	.angles label {
		display: flex;
		align-items: center;
		gap: 9px;
		border-bottom: 1px solid var(--rule);
		padding: 10px 3px;
		min-height: 46px;
		line-height: 1.2;
	}
	.mini {
		width: 26px;
		height: 18px;
		border: 1px solid currentColor;
		display: inline-block;
		flex: none;
		position: relative;
	}
	.mini::after {
		content: '';
		position: absolute;
		background: currentColor;
	}
	.all::after {
		inset: 2px;
	}
	.center::after {
		left: 4px;
		top: 7px;
		width: 6px;
		height: 6px;
	}
	.keys::after {
		right: 2px;
		top: 2px;
		width: 9px;
		height: 5px;
	}
	#view-all:checked ~ .workspace [for='view-all'],
	#view-center:checked ~ .workspace [for='view-center'],
	#view-keys:checked ~ .workspace [for='view-keys'] {
		border-bottom: 3px solid var(--ink);
		font-weight: 700;
	}
	#look-light:focus-visible ~ header [for='look-light'],
	#look-dark:focus-visible ~ header [for='look-dark'],
	#view-all:focus-visible ~ .workspace [for='view-all'],
	#view-center:focus-visible ~ .workspace [for='view-center'],
	#view-keys:focus-visible ~ .workspace [for='view-keys'] {
		outline: 2px solid currentColor;
		outline-offset: 3px;
	}
	@media (max-width: 720px) {
		.workspace {
			grid-template-columns: 1fr;
			gap: 11px;
		}
		.angles {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
		.angles label {
			font-size: 12px;
			gap: 6px;
		}
		.mini {
			width: 21px;
			height: 16px;
		}
		.switch label {
			padding: 6px 9px;
			font-size: 12px;
		}
		.switch i {
			display: none;
		}
		header {
			flex-wrap: wrap;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.gallery,
		.capture,
		.night {
			transition: none;
		}
	}
</style>
