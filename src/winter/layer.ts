import { watchActivity, watchStage } from './activity';
import { ART, DRIFT, drawing } from './art';
import { planFlakes, planGuests, planKeepsakes, planWinds, type Falling, type Guest, type Keepsake, type Random, type Wind } from './plan';
// ?inline: обычный import Astro встроил бы в <head> каждой страницы, даже без снега.
import css from './winter.css?inline';

/** Одно и то же зерно на всех страницах: при переходе снег продолжается, а не начинается заново. */
function seeded(seed: number): Random {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const svg = (shapes: string, box = '0 0 48 48', extra = '') =>
  `<svg viewBox="${box}" fill="none" focusable="false"${extra}>${shapes}</svg>`;
const style = (v: Record<string, string | number>) =>
  Object.entries(v)
    .map(([k, x]) => `--${k}:${x}`)
    .join(';');
const falling = (f: Falling) =>
  style({
    x: `${f.x.toFixed(1)}%`,
    size: `${f.size.toFixed(1)}px`,
    drop: f.drop.toFixed(1),
    fall: `${f.seconds.toFixed(1)}s`,
    delay: `${f.delay.toFixed(1)}s`,
    angle: `${f.angle.toFixed(0)}deg`,
    rest: f.rest.toFixed(1),
  });

const snow = (winds: Wind[], keepsakes: Keepsake[]) =>
  winds
    .map(
      (wind, group) =>
        `<div class="winter-wind" style="${style({ sway: `${wind.sway.toFixed(1)}px`, 'sway-time': `${wind.seconds.toFixed(1)}s`, 'sway-delay': `${wind.delay.toFixed(1)}s` })}">` +
        wind.flakes.map((flake) => `<span class="winter-flake" style="${falling(flake)}">${drawing(ART[flake.kind])}</span>`).join('') +
        keepsakes
          .filter((_item, i) => i % winds.length === group)
          .map((item) => `<span class="winter-keepsake is-${item.kind}" style="${falling(item)}"><i>${drawing(ART[item.kind])}</i></span>`)
          .join('') +
        '</div>',
    )
    .join('');

const visitors = (guests: Guest[]) =>
  guests
    .map((guest, turn) => {
      const kind = guest.kind.startsWith('tree') || guest.kind === 'mug' ? 'is-tree' : 'is-toy';
      return `<span class="winter-guest ${kind}" style="${style({ turn, place: guest.place, thread: `${guest.thread.toFixed(0)}px`, swing: `${guest.degrees}deg`, 'swing-time': `${guest.swingSeconds.toFixed(1)}s` })}"><i class="winter-thread"></i><span class="winter-drawing">${drawing(ART[guest.kind])}</span></span>`;
    })
    .join('');

export function mount(sky: HTMLElement): void {
  const random = seeded(2026);
  document.head.append(Object.assign(document.createElement('style'), { textContent: css }));
  document.documentElement.style.setProperty('--winter-now', `${((Date.now() / 1000) % 86400).toFixed(2)}s`);
  // Переход внутри сайта: снег уже шёл, долгое проявление не нужно. Ничего не храним (Datenschutz).
  if (document.referrer.startsWith(`${location.origin}/`)) sky.classList.add('is-continued');
  sky.innerHTML = `<div class="winter-stage">${snow(
    planWinds(5, planFlakes(36, { height: 800, drop: [34, 96] }, random, ['small', 'lace', 'small', 'fluff']), random),
    planKeepsakes({ height: 800, drop: 88, melt: true }, random),
  )}</div>`;

  const scene = { height: 440, drop: [104, 104] as [number, number] };
  const inside =
    `<div class="winter-stage"><div class="winter-snow">${snow(planWinds(3, planFlakes(26, scene, random), random), planKeepsakes({ height: 440, drop: 104 }, random))}</div>${visitors(planGuests(random))}</div>` +
    ['winter-drift is-far', 'winter-drift'].map((name) => svg(DRIFT, '0 0 480 24', ` class="${name}" preserveAspectRatio="none"`)).join('');
  for (const photo of document.querySelectorAll('.home-hero__img, .cover__image')) {
    const pane = document.createElement('div');
    pane.className = `winter winter-window${sky.classList.contains('is-continued') ? ' is-continued' : ''}`;
    pane.setAttribute('aria-hidden', 'true');
    pane.innerHTML = inside;
    photo.after(pane);
  }
  watchStage(document);
  watchActivity(window, document, (active) => document.documentElement.toggleAttribute('data-winter-asleep', !active));
}
