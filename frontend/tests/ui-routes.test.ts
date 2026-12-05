import { afterEach, beforeEach, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/svelte';
import { tick } from 'svelte';
import Home from '../src/routes/+page.svelte';
import About from '../src/routes/about/+page.svelte';
import HowToPlay from '../src/routes/how-to-play/+page.svelte';
import Privacy from '../src/routes/privacy/+page.svelte';
import Difficulty from '../src/routes/difficulty/+page.svelte';
import Techniques from '../src/routes/techniques/+page.svelte';
import AppPage from '../src/routes/app/+page.svelte';
import { playerStore } from '../src/lib/stores/player.svelte';

beforeEach(() => { playerStore.secrets = false; });
afterEach(cleanup);

it.each([
  [() => render(Home), 'Sudoku Galaxy', 'https://ukodus.now/'],
  [() => render(About), 'Why Ukodus?', 'https://ukodus.now/about/'],
  [() => render(HowToPlay), 'How to Play Sudoku', 'https://ukodus.now/how-to-play/'],
  [() => render(Privacy), 'Privacy Policy', 'https://ukodus.now/privacy/']
] as const)('renders a public information page with its canonical URL', (renderPage, heading, url) => {
  renderPage();
  expect(screen.getByRole('heading', { name: heading })).toBeInTheDocument();
  expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute('href', url);
  expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toBeTruthy();
});

it('offers a direct path from the home page to playing and exploring puzzles', () => {
  render(Home);
  expect(screen.getByRole('link', { name: 'Play Now' })).toHaveAttribute('href', '/play/');
  expect(screen.getByRole('link', { name: 'Explore Galaxy' })).toHaveAttribute('href', '/galaxy/');
  const schemas = [...document.querySelectorAll('script[type="application/ld+json"]')].map((el) => JSON.parse(el.textContent!));
  expect(schemas.map((schema) => schema['@type'])).toEqual(['WebSite', 'WebApplication']);
});

it('updates the difficulty guide when secret tiers are unlocked', async () => {
  render(Difficulty);
  expect(screen.getByRole('heading', { name: '6 Difficulty Tiers' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: /Extreme/ })).not.toBeInTheDocument();
  playerStore.secrets = true;
  await tick();
  expect(screen.getByRole('heading', { name: '8 Difficulty Tiers' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Extreme/ })).toBeInTheDocument();
});

it('reveals secret technique families and individual techniques when unlocked', async () => {
  render(Techniques);
  expect(screen.getByRole('heading', { name: 'Solving Techniques' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Chains' })).not.toBeInTheDocument();
  expect(screen.queryByText('Hidden Quad', { exact: true })).not.toBeInTheDocument();
  expect(screen.queryByText('Arithmetic Counting', { exact: true })).not.toBeInTheDocument();
  playerStore.secrets = true;
  await tick();
  expect(screen.getByRole('heading', { name: 'Chains' })).toBeInTheDocument();
  expect(screen.getByText('Hidden Quad', { exact: true })).toBeInTheDocument();
  expect(screen.getByText('Arithmetic Counting', { exact: true })).toBeInTheDocument();
  expect(screen.getByText('8.5 (uncalibrated)', { exact: true })).toBeInTheDocument();
  expect(document.querySelectorAll('.technique-table tbody tr')).toHaveLength(46);
});

it('offers native films, appearance controls and a direct App Store link', async () => {
  render(AppPage);
  const features = screen.getByRole('navigation', { name: 'App features' });
  for (const link of features.querySelectorAll('a')) {
    const scene = document.querySelector(link.hash);
    expect(scene?.querySelector('video')).toHaveAttribute('preload', 'none');
    expect(scene?.querySelector('h3')).toHaveTextContent(link.textContent!.trim());
  }
  expect(features.querySelectorAll('a')).toHaveLength(6);
  expect(screen.getByRole('link', { name: 'Watch the tour' })).toHaveAttribute('href', '/assets/ios-native/ukodus-tour.mp4');
  for (const link of screen.getAllByRole('link', { name: 'View on the App Store' })) {
    expect(link).toHaveAttribute('href', 'https://apps.apple.com/us/app/ukodus/id6758485043');
  }
  await fireEvent.click(screen.getByRole('radio', { name: 'Dark' }));
  expect(screen.getByRole('radio', { name: 'Dark' })).toBeChecked();
  expect(screen.getByRole('link', { name: 'Play in browser' })).toHaveAttribute('href', '/play/');
});

it('filters available techniques by name, family and tier and restores the catalog on clear', async () => {
  render(Techniques);
  const search = screen.getByRole('searchbox', { name: 'Find a technique' });
  await fireEvent.input(search, { target: { value: 'x-wing' } });
  expect(screen.getByRole('status')).toHaveTextContent('2 matches');
  expect(screen.getByRole('heading', { name: 'Fish' })).toBeInTheDocument();
  expect(screen.queryByText('Swordfish', { exact: true })).not.toBeInTheDocument();
  await fireEvent.input(search, { target: { value: 'Beginner' } });
  expect(screen.getByRole('status')).toHaveTextContent('1 match');
  await fireEvent.input(search, { target: { value: 'intersections' } });
  expect(screen.getByText('Pointing Pair', { exact: true })).toBeInTheDocument();
  await fireEvent.input(search, { target: { value: 'Arithmetic Counting' } });
  expect(screen.getByRole('status')).toHaveTextContent('0 matches');
  await fireEvent.click(screen.getByRole('button', { name: 'Clear' }));
  expect(search).toHaveFocus();
  expect(screen.getByRole('heading', { name: 'Singles' })).toBeInTheDocument();
});
