<script lang="ts">
	import '../app.css';
	import Header from '$lib/components/Header.svelte';
	import { isSolvingGuide } from '$lib/guides';
	import GuideNav from '$lib/components/GuideNav.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import { posthogStore } from '$lib/stores/posthog.svelte';
	import { themeStore } from '$lib/stores/theme.svelte';
	import { playerStore, SECRETS_KEY } from '$lib/stores/player.svelte';
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import { onMount } from 'svelte';

	let { children } = $props();
	const code = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
	let progress = 0;
	let showUnlock = $state(false);
	let noticeTimer: ReturnType<typeof setTimeout>;

	function trackKonami(event: KeyboardEvent) {
		if (playerStore.secrets) return;
		if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing ||
			(event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable], [role="dialog"]'))) {
			progress = 0;
			return;
		}
		if (event.repeat || event.key === 'Shift') return;
		const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
		if (key === code[progress]) progress++;
		else progress = key === 'ArrowUp' ? (progress === 2 ? 2 : 1) : 0;
		if (progress !== code.length) return;

		// Leave arrow navigation intact, but don't let the final A move the board.
		event.preventDefault();
		progress = 0;
		playerStore.setSecrets(true);
		showUnlock = true;
		noticeTimer = setTimeout(() => showUnlock = false, 5000);
	}

	function syncUnlock(event: StorageEvent) {
		if (event.key === SECRETS_KEY && event.newValue === '1' && !playerStore.secrets) {
			playerStore.setSecrets(true);
		}
	}

	onMount(() => {
		// Initialize theme
		themeStore;
		document.body.classList.toggle('secrets-unlocked', playerStore.secrets);
		// Initialize PostHog
		posthogStore.init();
		if (playerStore.id) {
			posthogStore.identifyPlayer(playerStore.id, playerStore.tag || undefined);
		}
		return () => clearTimeout(noticeTimer);
	});

	afterNavigate(({ to }) => {
		if (to?.url) {
			posthogStore.capturePageView(to.url.href);
		}
	});
</script>

<svelte:window onkeydowncapture={trackKonami} onstorage={syncUnlock} />

<div class:sky-shell={page.url.pathname.startsWith('/galaxy')}>
<a class="skip-link" href="#main-content">Skip to content</a>
<Header />
<div role="status" class="unlock-notice">{#if showUnlock}Master and Extreme unlocked. New techniques are available in Guides and Galaxy.{/if}</div>

{#if isSolvingGuide(page.url.pathname)}
	<div class="guide-spread wrap"><GuideNav />{@render children()}</div>
{:else}
	{@render children()}
{/if}

<Footer />
</div>

<style>
 .unlock-notice:not(:empty) {position:fixed;bottom:24px;left:50%;transform:translateX(-50%);width:max-content;max-width:90vw;padding:12px 18px;border-radius:var(--radius);background:var(--ink);color:var(--paper);box-shadow:var(--shadow);font-weight:550;pointer-events:none;z-index:100}
 .guide-spread {padding-top:14px}
 .guide-spread :global(main.wrap) {width:100%;padding-top:16px}
 .sky-shell { color-scheme: dark; min-height: 100dvh; color: var(--ink); background: #080d15; --paper: #080d15; --paper2: #101a29; --ink: #e6eef9; --muted: #9cacc3; --faint: #8da1bd; --grid: #a3b9d810; --grid-strong: #a3b9d828; --border: #93abc533; --surface: #0f1928; --surface-hover: #1c2c42; --surface-muted: #1b2637; --accent: #ccdef5; --accent2: #aac9f0; --focus: #c3defe; }
 :global([data-theme='high-contrast']) .sky-shell { --ink: #fff; --muted: #e0ebfa; --faint: #c8d9ef; --border: #bed5f299; --grid-strong: #bed5f266; }
</style>
