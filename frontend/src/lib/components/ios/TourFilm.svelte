<script lang="ts">
	import { onMount } from 'svelte';
	let { film, description }: { film: string; description: string } = $props();
	let video: HTMLVideoElement;
	let enhanced = $state(false);
	let playing = $state(false);
	let ended = $state(false);
	let time = $state(0);
	let duration = $state(0);
	let attempted = false;
	const format = (value: number) => '0:' + String(Math.floor(value)).padStart(2, '0');

	function play() {
		attempted = true;
		if (video.ended) video.currentTime = 0;
		void video.play().catch(() => {
			playing = false;
		});
	}

	onMount(() => {
		if (!window.IntersectionObserver || !window.matchMedia) return;
		enhanced = true;
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
		const connection = (navigator as Navigator & { connection?: { saveData?: boolean } })
			.connection;
		let visible = false;
		function update() {
			if (!visible || document.hidden) {
				if (!video.paused) video.pause();
			} else if (!attempted && !reduced.matches && !connection?.saveData) {
				play();
			}
		}
		function preferenceChanged() {
			if (reduced.matches) video.pause();
			else update();
		}
		const observer = new IntersectionObserver(
			([entry]) => {
				visible = entry.intersectionRatio >= 0.5;
				update();
			},
			{ threshold: [0, 0.5] }
		);
		observer.observe(video);
		document.addEventListener('visibilitychange', update);
		reduced.addEventListener('change', preferenceChanged);
		return () => {
			observer.disconnect();
			document.removeEventListener('visibilitychange', update);
			reduced.removeEventListener('change', preferenceChanged);
		};
	});
</script>

<div class="film">
	<video
		bind:this={video}
		playsinline
		muted
		preload="none"
		controls={!enhanced}
		src={'/assets/ios-tour/' + film + '.mp4'}
		poster={'/assets/ios-tour/' + film + '.webp'}
		width="1120"
		height="660"
		aria-label={description}
		onloadedmetadata={() => (duration = video.duration)}
		ontimeupdate={() => (time = video.currentTime)}
		onplay={() => {
			playing = true;
			ended = false;
		}}
		onpause={() => (playing = false)}
		onended={() => {
			ended = true;
			playing = false;
		}}
	>
	</video>
	{#if enhanced}
		<div class="transport">
			<button
				type="button"
				onclick={() => (playing ? video.pause() : play())}
				aria-label={(playing ? 'Pause' : ended ? 'Replay' : 'Play') + ' film'}
			>
				{#if playing}<i class="pause" aria-hidden="true"></i>Pause{:else}<i
						class="play"
						aria-hidden="true"
					></i>{ended ? 'Replay' : 'Play'}{/if}
			</button>
			<input
				type="range"
				aria-label="Film position"
				aria-valuetext={format(time)}
				min="0"
				max={duration || 1}
				step=".05"
				value={time}
				disabled={!duration}
				oninput={(event) => {
					video.currentTime = Number(event.currentTarget.value);
				}}
				style={'--progress:' + (duration ? (100 * time) / duration : 0) + '%'}
			/>
			<span class="clock">{format(time)}</span>
			<a class="enlarge" href={'/assets/ios-tour/' + film + '.mp4'} aria-label="Open full-size film"
				>⛶</a
			>
		</div>
	{/if}
</div>

<style>
	.film {
		overflow: hidden;
		border-radius: 15px;
		background: #242421;
		color: #f5f3eb;
	}
	video {
		display: block;
		width: 100%;
		height: auto;
		aspect-ratio: 1120/660;
	}
	.transport {
		display: flex;
		gap: 16px;
		padding: 0 20px;
		align-items: center;
		min-height: 50px;
	}
	button {
		display: inline-flex;
		align-items: center;
		gap: 9px;
		min-width: 64px;
		min-height: 44px;
		background: none;
		border: 0;
		color: inherit;
		font: 550 12px var(--sans);
		padding: 0;
	}
	button:hover {
		color: #f7c88c;
	}
	.play {
		width: 0;
		height: 0;
		border-block: 5px solid transparent;
		border-left: 8px solid currentColor;
	}
	.pause {
		width: 8px;
		height: 10px;
		border-inline: 3px solid currentColor;
	}
	input {
		appearance: none;
		flex: 1;
		min-width: 0;
		height: 28px;
		border: 0;
		cursor: pointer;
		background: transparent;
		accent-color: #f8dec1;
	}
	input::-webkit-slider-runnable-track {
		height: 3px;
		border-radius: 4px;
		background: linear-gradient(to right, #f8dec1 var(--progress), #75756d var(--progress));
	}
	input::-moz-range-track {
		height: 3px;
		background: #75756d;
	}
	input::-moz-range-progress {
		height: 3px;
		background: #f8dec1;
	}
	input::-webkit-slider-thumb {
		appearance: none;
		width: 9px;
		height: 9px;
		margin-top: -3px;
		border-radius: 50%;
		background: #fff6e9;
	}
	input::-moz-range-thumb {
		border: 0;
		width: 9px;
		height: 9px;
		border-radius: 50%;
		background: #fff6e9;
	}
	.enlarge {
		display: grid;
		place-items: center;
		min-width: 32px;
		min-height: 44px;
		color: inherit;
		font: 21px var(--sans);
	}
	.clock {
		font: 11px var(--mono);
		font-variant-numeric: tabular-nums;
	}
	@media (max-width: 640px) {
		.transport {
			gap: 10px;
			padding-inline: 14px;
		}
		.film {
			border-radius: 10px;
		}
	}
</style>
