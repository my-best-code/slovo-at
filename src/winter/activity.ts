/** Столько страницу никто не трогал — снег замирает, чтобы не тратить батарею. */
export const IDLE_MS = 2 * 60 * 1000;

const EVENTS = ['pointermove', 'pointerdown', 'keydown', 'wheel', 'scroll'] as const;

type Target = Pick<Window, 'addEventListener' | 'removeEventListener'>;
type Doc = Pick<Document, 'addEventListener' | 'removeEventListener' | 'visibilityState'>;

/** Вызывает set только при смене состояния; возвращает отписку. */
export function watchActivity(win: Target, doc: Doc, set: (active: boolean) => void): () => void {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let active: boolean | undefined;
  const change = (next: boolean) => {
    if (next === active) return;
    active = next;
    set(next);
  };
  const wake = () => {
    clearTimeout(timer);
    const visible = doc.visibilityState !== 'hidden';
    change(visible);
    if (visible) timer = setTimeout(() => change(false), IDLE_MS);
  };
  for (const event of EVENTS) win.addEventListener(event, wake, { passive: true, capture: true });
  doc.addEventListener('visibilitychange', wake);
  wake();
  return () => {
    clearTimeout(timer);
    for (const event of EVENTS) win.removeEventListener(event, wake, { capture: true });
    doc.removeEventListener('visibilitychange', wake);
  };
}
