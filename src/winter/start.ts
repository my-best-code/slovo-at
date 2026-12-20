import { inSeason } from './season';

const sky = document.querySelector<HTMLElement>('.winter-sky');
// Старый браузер без единиц cqh: снега нет, страница как обычно.
if (sky && inSeason(sky.dataset.until, new Date()) && CSS.supports('height', '1cqh')) {
  const run = () => void import('./layer').then(({ mount }) => mount(sky)).catch(() => {});
  const soon = () => ('requestIdleCallback' in window ? requestIdleCallback(run, { timeout: 2000 }) : setTimeout(run, 200));
  if (document.readyState === 'complete') soon();
  else addEventListener('load', soon, { once: true });
}
