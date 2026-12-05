import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/svelte';
import IPhoneDemo from '../src/lib/components/IPhoneDemo.svelte';
import ImportShowcase from '../src/lib/components/ios/ImportShowcase.svelte';
import TourFilm from '../src/lib/components/ios/TourFilm.svelte';
import TourLink from '../src/lib/components/ios/TourLink.svelte';

let visibility: (entries: { intersectionRatio: number }[]) => void;
let reduced = false;
let changePreference: () => void;
const disconnect = vi.fn();

beforeEach(() => {
  reduced = false;
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined);
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
  vi.stubGlobal('IntersectionObserver', class {
    constructor(callback: typeof visibility) { visibility = callback; }
    observe() {}
    disconnect = disconnect;
  });
  vi.stubGlobal('matchMedia', () => ({
    get matches() { return reduced; },
    addEventListener: (_: string, listener: () => void) => { changePreference = listener; },
    removeEventListener: vi.fn()
  }));
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

it('plays a visible film once and preserves a visitor’s playback choice on return', async () => {
  const view = render(TourFilm, { film: 'hint', description: 'Guided hint' });
  const video = screen.getByLabelText('Guided hint') as HTMLVideoElement;
  const play = vi.mocked(video.play);
  visibility([{ intersectionRatio: 0.2 }]);
  expect(play).not.toHaveBeenCalled();
  visibility([{ intersectionRatio: 0.8 }]);
  await fireEvent.play(video);
  await fireEvent.click(screen.getByRole('button', { name: 'Pause film' }));
  expect(video.pause).toHaveBeenCalledOnce();
  visibility([{ intersectionRatio: 0 }]);
  visibility([{ intersectionRatio: 1 }]);
  expect(play).toHaveBeenCalledOnce();
  Object.defineProperty(video, 'duration', { configurable: true, value: 9.5 });
  await fireEvent.loadedMetadata(video);
  await fireEvent.input(screen.getByRole('slider'), { target: { value: '4' } });
  expect(video.currentTime).toBe(4);
  await fireEvent.timeUpdate(video);
  expect(screen.getByRole('slider')).toHaveAttribute('aria-valuetext', '0:04');
  await fireEvent.ended(video);
  Object.defineProperty(video, 'ended', { configurable: true, value: true });
  await fireEvent.click(screen.getByRole('button', { name: 'Replay film' }));
  expect(video.currentTime).toBe(0);
  view.unmount();
  expect(disconnect).toHaveBeenCalledOnce();
});

it('respects motion preferences and pauses when the page becomes hidden', async () => {
  reduced = true;
  render(TourFilm, { film: 'notes', description: 'Native notes' });
  const video = screen.getByLabelText('Native notes') as HTMLVideoElement;
  visibility([{ intersectionRatio: 1 }]);
  expect(video.play).not.toHaveBeenCalled();
  reduced = false;
  changePreference();
  expect(video.play).toHaveBeenCalledOnce();
  reduced = true;
  changePreference();
  expect(video.pause).toHaveBeenCalledOnce();
  vi.spyOn(document, 'hidden', 'get').mockReturnValue(true);
  vi.spyOn(video, 'paused', 'get').mockReturnValue(false);
  document.dispatchEvent(new Event('visibilitychange'));
  expect(video.pause).toHaveBeenCalledTimes(2);
});

it('pauses the native preview when the full tour starts playing', async () => {
  render(TourFilm, { film: 'iphone', phone: true, description: 'iPhone preview' });
  const preview = screen.getByLabelText('iPhone preview') as HTMLVideoElement;
  vi.spyOn(preview, 'paused', 'get').mockReturnValue(false);
  const reel = document.createElement('video');
  document.body.append(reel);
  try {
    await fireEvent.play(reel);
    expect(preview.pause).toHaveBeenCalledOnce();
  } finally {
    reel.remove();
  }
});

it('loads the full cut on request and releases it when the dialog closes', async () => {
  render(TourLink, { chapters: '#tour' });
  const dialog = document.querySelector('dialog')!;
  dialog.showModal = () => dialog.setAttribute('open', '');
  dialog.close = () => { dialog.removeAttribute('open'); dialog.dispatchEvent(new Event('close')); };
  expect(dialog.querySelector('video')).toBeNull();
  await fireEvent.click(screen.getByRole('link', { name: 'Watch the tour' }));
  expect(dialog.querySelector('video')).toHaveAttribute('src', '/assets/ios-native/ukodus-tour.mp4');
  await fireEvent.click(screen.getByRole('link', { name: 'Explore each move' }));
  expect(dialog.querySelector('video')).toBeNull();
});

it('magnifies the box selected in the current native recording', async () => {
  const drawImage = vi.fn();
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({ drawImage } as unknown as CanvasRenderingContext2D);
  render(IPhoneDemo);
  async function paint() {
    const video = document.querySelector('video')!;
    Object.defineProperty(video, 'readyState', { configurable: true, value: 2 });
    await fireEvent.loadedData(video);
    return video;
  }
  const hint = await paint();
  expect(drawImage).toHaveBeenLastCalledWith(hint, 233, 400, 187, 187, 0, 0, 374, 374);
  await fireEvent.click(screen.getByRole('link', { name: 'Notes' }));
  const notes = await paint();
  expect(drawImage).toHaveBeenLastCalledWith(notes, 49, 216, 187, 187, 0, 0, 374, 374);
  drawImage.mockClear();
  await fireEvent.seeked(hint);
  expect(drawImage).not.toHaveBeenCalled();
});

it('seeks to a named moment before and after metadata is available', async () => {
  const { component } = render(TourFilm, { film: 'share', description: 'Sharing' });
  const video = screen.getByLabelText('Sharing') as HTMLVideoElement;
  vi.spyOn(video, 'load').mockImplementation(() => {});
  component.seekTo(7.4);
  expect(video.load).toHaveBeenCalledOnce();
  expect(video.pause).toHaveBeenCalledOnce();
  Object.defineProperty(video, 'readyState', { configurable: true, value: 1 });
  Object.defineProperty(video, 'duration', { configurable: true, value: 9 });
  await fireEvent.loadedMetadata(video);
  expect(video.currentTime).toBe(7.4);
  component.seekTo(3);
  expect(video.currentTime).toBe(3);
  visibility([{ intersectionRatio: 1 }]);
  expect(video.play).not.toHaveBeenCalled();
});

it('previews the import wipe once and yields it to keyboard control', async () => {
  let frame: FrameRequestCallback | undefined;
  const schedule = vi.fn((fn: FrameRequestCallback) => { frame = fn; return 19; });
  vi.stubGlobal('requestAnimationFrame', schedule);
  const cancel = vi.fn();
  vi.stubGlobal('cancelAnimationFrame', cancel);
  vi.spyOn(performance, 'now').mockReturnValue(100);
  const view = render(ImportShowcase);
  const slider = screen.getByRole('slider');
  reduced = true;
  visibility([{ intersectionRatio: 1 }]);
  expect(schedule).not.toHaveBeenCalled();
  reduced = false;
  visibility([{ intersectionRatio: 0.2 }]);
  expect(schedule).not.toHaveBeenCalled();
  visibility([{ intersectionRatio: 0.8 }]);
  frame!(1050);
  await fireEvent.focus(slider);
  expect(slider).toHaveAttribute('aria-valuetext', '75% original image');
  expect(cancel).toHaveBeenCalledWith(19);
  await fireEvent.input(slider, { target: { value: '42' } });
  expect(slider).toHaveAttribute('aria-valuetext', '42% original image');
  view.unmount();
  expect(disconnect).toHaveBeenCalled();
});
