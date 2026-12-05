<script lang="ts">
	import { tick } from 'svelte';
	let {
		chapters,
		movie = '/assets/ios-native/ukodus-tour.mp4',
		poster = '/assets/ios-native/tour-poster.webp',
		label = 'Watch the tour',
		title = 'Ukodus on iOS',
		description = 'Ukodus on iPhone, from choosing a puzzle to finishing a game'
	}: {
		chapters?: string;
		movie?: string;
		poster?: string;
		label?: string;
		title?: string;
		description?: string;
	} = $props();
	const titleId = $props.id();
	let dialog: HTMLDialogElement;
	let trigger: HTMLAnchorElement;
	let followingChapters = false;
	let player = $state<HTMLVideoElement>();
	let showing = $state(false);

	function closed() {
		showing = false;
		if (!followingChapters) trigger.focus({ preventScroll: true });
		followingChapters = false;
	}

	async function open(event: MouseEvent) {
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.showModal)
			return;
		event.preventDefault();
		showing = true;
		dialog.showModal();
		await tick();
		void player?.play().catch(() => {});
	}
</script>

<a bind:this={trigger} class="watch" href={movie} onclick={open}
	><i aria-hidden="true"></i> {label}</a
>
<dialog bind:this={dialog} aria-labelledby={titleId} onclose={closed}>
	<div class="head">
		<h2 id={titleId}>{title}</h2>
		<form method="dialog">
			<button type="submit" aria-label="Close film">Close <span aria-hidden="true">×</span></button>
		</form>
	</div>
	{#if showing}
		<video
			bind:this={player}
			controls
			playsinline
			muted
			{poster}
			src={movie}
			width="804"
			height="1748"
			aria-label={description}
			>{#if chapters}<track
					kind="chapters"
					src="/assets/ios-native/chapters.vtt"
					srclang="en"
					label="Features"
				/>{/if}</video
		>
	{/if}
	{#if chapters}<div class="foot">
			<a
				href={chapters}
				onclick={() => {
					followingChapters = true;
					dialog.close();
				}}>Explore each move <span aria-hidden="true">↓</span></a
			>
		</div>{/if}
</dialog>

<style>
	.watch {
		display: inline-flex;
		align-items: center;
		gap: 9px;
		min-height: 47px;
		padding-inline: 3px;
		font: 600 14px/1.2 var(--sans);
	}
	.watch i {
		width: 0;
		height: 0;
		border-block: 4px solid transparent;
		border-left: 6px solid currentColor;
	}
	dialog {
		color-scheme: dark;
		color: #f9f6ef;
		background: #252520;
		border: 1px solid #77766d;
		border-radius: 16px;
		width: min(calc(100% - 24px), max(265px, 34dvh));
		max-height: 94dvh;
		overflow: auto;
		overscroll-behavior: contain;
		padding: 0;
		box-shadow: 0 30px 120px #0009;
	}
	dialog::backdrop {
		background: #131310cd;
		backdrop-filter: blur(8px);
	}
	dialog[open] {
		animation: open-film 0.28s cubic-bezier(0.2, 0.8, 0.2, 1);
	}
	@keyframes open-film {
		from {
			opacity: 0.4;
			transform: translateY(9px) scale(0.99);
		}
	}
	.head,
	.foot {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 10px 16px;
		padding: 6px 18px;
	}
	h2 {
		margin: 0;
		font: 550 15px var(--sans);
		letter-spacing: 0;
	}
	button,
	.foot a {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		min-height: 44px;
		border: 0;
		background: none;
		color: inherit;
		font: 550 13px var(--sans);
	}
	button span {
		font-size: 20px;
	}
	video {
		display: block;
		width: 100%;
		height: auto;
		height: min(68dvh, 720px);
		object-fit: contain;
		background: #171714;
	}
	.foot {
		flex-wrap: wrap;
	}
	.foot a {
		text-decoration: underline;
		text-underline-offset: 4px;
	}
</style>
