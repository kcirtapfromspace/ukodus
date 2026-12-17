import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import RootLayout from '../src/routes/+layout.svelte';
import PlayLayout from '../src/routes/play/+layout.svelte';
import { prerender, trailingSlash } from '../src/routes/+layout';
import { ssr as playSsr } from '../src/routes/play/+page';
import { ssr as galaxySsr } from '../src/routes/galaxy/+page';
import { playerStore } from '../src/lib/stores/player.svelte';
import { posthogStore } from '../src/lib/stores/posthog.svelte';

const navigation = vi.hoisted(() => ({ afterNavigate: vi.fn() }));
vi.mock('$app/navigation', () => navigation);
vi.mock('$app/state', () => ({ page: { url: new URL('https://ukodus.now/play/') } }));
vi.mock('../src/lib/stores/posthog.svelte', () => ({
  posthogStore: { init: vi.fn(), identifyPlayer: vi.fn(), capturePageView: vi.fn() }
}));

const children = createRawSnippet(() => ({ render: () => '<main>Route content</main>' }));

beforeEach(() => {
  localStorage.clear();
  playerStore.id = 'saved-player';
  playerStore.tag = 'ACE';
  playerStore.secrets = false;
  document.body.classList.remove('secrets-unlocked');
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  document.body.classList.remove('secrets-unlocked');
});

const code = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

it('unlocks immediately with either letter case and announces it briefly', async () => {
  vi.useFakeTimers();
  render(RootLayout, { children });
  for (const key of [...code.slice(0, 8), 'Shift', 'B', 'A']) await fireEvent.keyDown(window, { key });
  expect(playerStore.secrets).toBe(true);
  expect(localStorage.getItem('ukodus_secrets')).toBe('1');
  expect(document.body).toHaveClass('secrets-unlocked');
  expect(screen.getByRole('status')).toHaveTextContent('Master and Extreme unlocked');
  await vi.advanceTimersByTimeAsync(5000);
  expect(screen.getByRole('status')).toBeEmptyDOMElement();
});

it('ignores typing, shortcuts and interrupted codes, then accepts a fresh attempt', async () => {
  render(RootLayout, { children });
  const input = document.createElement('input');
  screen.getByRole('main').appendChild(input);
  for (const key of code) await fireEvent.keyDown(input, { key });
  for (const key of code) await fireEvent.keyDown(window, { key, metaKey: key === 'b' });
  for (const key of [...code.slice(0, 8), 'x', 'b', 'a']) await fireEvent.keyDown(window, { key });
  expect(playerStore.secrets).toBe(false);
  await fireEvent.keyDown(window, { key: 'ArrowUp' });
  for (const key of code) await fireEvent.keyDown(window, { key });
  expect(playerStore.secrets).toBe(true);
});

it('receives an unlock from another open tab', async () => {
  render(RootLayout, { children });
  window.dispatchEvent(new StorageEvent('storage', { key: 'ukodus_secrets', newValue: '1' }));
  expect(playerStore.secrets).toBe(true);
  expect(document.body).toHaveClass('secrets-unlocked');
});

it('renders the shared navigation and route content while restoring the player identity', () => {
  playerStore.secrets = true;
  render(RootLayout, { children });
  expect(screen.getByRole('main')).toHaveTextContent('Route content');
  expect(screen.getByRole('navigation', { name: 'Primary' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Privacy' })).toHaveAttribute('href', '/privacy/');
  expect(document.body).toHaveClass('secrets-unlocked');
  expect(posthogStore.init).toHaveBeenCalledOnce();
  expect(posthogStore.identifyPlayer).toHaveBeenCalledWith('saved-player', 'ACE');
});

it('initializes analytics for an anonymous visitor without unlocking secret styles', () => {
  playerStore.id = '';
  render(RootLayout, { children });
  expect(posthogStore.init).toHaveBeenCalledOnce();
  expect(posthogStore.identifyPlayer).not.toHaveBeenCalled();
  expect(document.body).not.toHaveClass('secrets-unlocked');
});

it('omits an unset player tag and captures only navigations with a destination URL', () => {
  playerStore.tag = '';
  render(RootLayout, { children });
  expect(posthogStore.identifyPlayer).toHaveBeenCalledWith('saved-player', undefined);
  const afterNavigate = navigation.afterNavigate.mock.calls[0][0];
  afterNavigate({ to: null });
  afterNavigate({ to: {} });
  expect(posthogStore.capturePageView).not.toHaveBeenCalled();
  afterNavigate({ to: { url: new URL('https://ukodus.now/galaxy/?family=singles') } });
  expect(posthogStore.capturePageView).toHaveBeenCalledExactlyOnceWith('https://ukodus.now/galaxy/?family=singles');
});

it('renders gameplay children and prerenders the Play and Galaxy pages for static hosting', () => {
  render(PlayLayout, { children });
  expect(screen.getByRole('main')).toHaveTextContent('Route content');
  expect({ prerender, trailingSlash, playSsr, galaxySsr }).toEqual({
    prerender: true, trailingSlash: 'always', playSsr: true, galaxySsr: true
  });
});
