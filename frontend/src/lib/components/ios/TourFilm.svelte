<script lang="ts">
	import { onMount } from 'svelte';
	let {
		film,
		description,
		phone = false,
		auto = true,
		height = 576,
		onprogress,
		onframe
	}: {
		film: string;
		description: string;
		phone?: boolean;
		auto?: boolean;
		height?: number;
		onprogress?: (fraction: number, seconds: number) => void;
		onframe?: (source: HTMLVideoElement) => void;
	} = $props();
	let video: HTMLVideoElement;
	let enhanced = $state(false);
	let playing = $state(false);
	let ended = $state(false);
	let time = $state(0);
	let duration = $state(0);
	let attempted = false;
	const format = (value: number) => '0:' + String(Math.floor(value)).padStart(2, '0');

	let pendingPosition: number | undefined;
	export function seekTo(seconds: number) {
		attempted = true;
		video.pause();
		if (video.readyState >= 1) video.currentTime = seconds;
		else {
			pendingPosition = seconds;
			video.load();
		}
	}

	function mirrorFrames(node: HTMLVideoElement) {
		if (!onframe) return;
		let frameId: number | undefined;
		function paint() {
			onframe?.(node);
		}
		function next() {
			paint();
			frameId = node.requestVideoFrameCallback(next);
		}
		if (typeof node.requestVideoFrameCallback === 'function')
			frameId = node.requestVideoFrameCallback(next);
		node.addEventListener('seeked', paint);
		node.addEventListener('loadeddata', paint);
		node.addEventListener('timeupdate', paint);
		return {
			destroy() {
				if (frameId !== undefined) node.cancelVideoFrameCallback(frameId);
				node.removeEventListener('seeked', paint);
				node.removeEventListener('loadeddata', paint);
				node.removeEventListener('timeupdate', paint);
			}
		};
	}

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
			} else if (
				auto &&
				!attempted &&
				!reduced.matches &&
				!connection?.saveData &&
				!document.querySelector('dialog[open]')
			) {
				play();
			}
		}
		function preferenceChanged() {
			if (reduced.matches) video.pause();
			else update();
		}
		function pauseForOtherVideo(event: Event) {
			if (event.target instanceof HTMLVideoElement && event.target !== video && !video.paused) {
				video.pause();
			}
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
		document.addEventListener('play', pauseForOtherVideo, true);
		reduced.addEventListener('change', preferenceChanged);
		return () => {
			observer.disconnect();
			document.removeEventListener('visibilitychange', update);
			document.removeEventListener('play', pauseForOtherVideo, true);
			reduced.removeEventListener('change', preferenceChanged);
		};
	});
</script>

<div class="film" class:phone>
	<video
		bind:this={video}
		use:mirrorFrames
		playsinline
		muted
		preload="none"
		controls={!enhanced}
		src={'/assets/ios-native/' + film + '.mp4'}
		poster={'/assets/ios-native/' + film + '.webp'}
		width={phone ? 654 : 768}
		height={phone ? 1362 : height}
		aria-label={description}
		onloadedmetadata={() => {
			duration = video.duration;
			if (pendingPosition !== undefined) {
				video.currentTime = pendingPosition;
				pendingPosition = undefined;
			}
		}}
		ontimeupdate={() => {
			time = video.currentTime;
			if (duration > 0) onprogress?.(time / duration, time);
		}}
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
				aria-label={(playing ? 'Pause' : ended ? 'Replay' : 'Play') +
					(phone ? ' iPhone preview' : ' film')}
			>
				{#if playing}<i class="pause" aria-hidden="true"></i>Pause{:else}<i
						class="play"
						aria-hidden="true"
					></i>{ended ? 'Replay' : 'Play'}{/if}
			</button>
			{#if !phone}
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
				<a
					class="enlarge"
					href={'/assets/ios-native/' + film + '.mp4'}
					aria-label="Open full-size film">⛶</a
				>
			{/if}
		</div>
	{/if}
</div>

<style>
	.film {
		overflow: hidden;
		border-radius: 12px;
		border: 1px solid var(--border);
		background: #242421;
		color: #f5f3eb;
	}
	video {
		display: block;
		width: 100%;
		height: auto;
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
		background: linear-gradient(
			to right,
			var(--track-ink, #f8dec1) var(--progress),
			var(--track-muted, #75756d) var(--progress)
		);
	}
	input::-moz-range-track {
		height: 3px;
		background: var(--track-muted, #75756d);
	}
	input::-moz-range-progress {
		height: 3px;
		background: var(--track-ink, #f8dec1);
	}
	input::-webkit-slider-thumb {
		appearance: none;
		width: 9px;
		height: 9px;
		margin-top: -3px;
		border-radius: 50%;
		background: var(--track-ink, #fff6e9);
	}
	input::-moz-range-thumb {
		border: 0;
		width: 9px;
		height: 9px;
		border-radius: 50%;
		background: var(--track-ink, #fff6e9);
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
	.phone {
		position: relative;
		border: 0;
		overflow: visible;
		background: transparent;
		color: white;
	}
	.phone video {
		width: auto;
		max-width: 100%;
		height: clamp(384px, 57svh, 627px);
		aspect-ratio: 654/1362;
		mask: url('/assets/ios-native/iphone-outline.png') center/100% 100% no-repeat;
	}
	.phone .transport {
		position: absolute;
		bottom: 0;
		right: -42px;
		min-height: 0;
		padding: 0;
	}
	.phone button {
		display: grid;
		place-items: center;
		width: 36px;
		height: 36px;
		min-width: 0;
		min-height: 0;
		border-radius: 50%;
		border: 1px solid #fff8;
		background: #231a22e8;
		color: #fff;
		font-size: 0;
		gap: 0;
	}
	.phone button:hover {
		background: #3a2334;
		color: white;
	}
	.phone button:focus-visible {
		outline-color: white;
	}
	@media (max-width: 680px) {
		.phone video {
			height: clamp(306px, 85vw, 425px);
		}
		.phone .transport {
			right: -37px;
		}
	}
</style>
