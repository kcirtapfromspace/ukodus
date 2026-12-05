<script lang="ts">
	const builds = [
		{
			key: 'web',
			label: 'Browser',
			film: '/assets/demos/wasm.mp4',
			poster: '/assets/demos/wasm.webp',
			alt: 'Sudoku running in the WebAssembly browser build'
		},
		{
			key: 'ios',
			label: 'iPhone',
			film: '/assets/ios-native/hint.mp4',
			poster: '/assets/ios-native/hint.webp',
			alt: 'The native iPhone hint showing why the selected square takes 5'
		},
		{
			key: 'terminal',
			label: 'Terminal',
			film: '/assets/demos/tui.mp4',
			poster: '/assets/demos/tui.webp',
			alt: 'Keyboard-driven Sudoku running in the terminal'
		}
	];
	let gallery: HTMLElement;
	function stopFilms() {
		for (const video of gallery.querySelectorAll('video')) if (!video.paused) video.pause();
	}
</script>

<figure bind:this={gallery} class="build-gallery">
	<figcaption>One engine, three views</figcaption>
	<div class="build-options" role="group" aria-label="Choose a build">
		{#each builds as build, i}
			<div class="build-option">
				<input
					type="radio"
					name="build-view"
					id={'build-' + build.key}
					checked={i === 0}
					onchange={stopFilms}
				/><label for={'build-' + build.key}>{build.label}</label>
				<div class="build-frame">
					<video
						src={build.film}
						poster={build.poster}
						controls
						preload="none"
						playsinline
						muted
						aria-label={build.alt}
					></video>
				</div>
			</div>{/each}
	</div>
</figure>

<style>
	.build-gallery {
		margin: 0;
		display: grid;
		gap: 12px;
		align-content: center;
		background: #192740;
		color: #f7f4eb;
		padding: clamp(18px, 2.5vw, 39px);
	}
	figcaption {
		font: 470 clamp(22px, 2.6vw, 39px)/1.08 var(--serif);
		letter-spacing: -0.04em;
	}
	.build-options {
		position: relative;
		display: flex;
		gap: 5px;
		align-items: flex-end;
		aspect-ratio: 1.27;
	}
	.build-option input {
		position: absolute;
		opacity: 0;
		width: 1px;
		height: 1px;
	}
	.build-option label {
		cursor: pointer;
		display: grid;
		place-items: center;
		padding: 0 14px;
		min-height: 39px;
		border: 1px solid #8c9ab3;
		font: 550 13px var(--sans);
	}
	input:checked + label {
		background: var(--mark);
		color: var(--mark-ink);
	}
	input:focus-visible + label {
		outline: 2px solid #fff;
		outline-offset: 2px;
	}
	.build-frame {
		position: absolute;
		inset: 0 0 49px;
		background: #0d1526;
		display: none;
	}
	input:checked ~ .build-frame {
		display: grid;
		place-items: center;
	}
	video {
		display: block;
		width: 100%;
		height: 100%;
		min-height: 0;
		object-fit: contain;
	}
 @media(prefers-reduced-motion:no-preference){input:checked ~ .build-frame video{animation:change-view .27s ease-out}@keyframes change-view{from{opacity:.45;transform:scale(.992)}}}
</style>
