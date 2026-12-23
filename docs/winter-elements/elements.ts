/** Новые зимние рисунки: сетка 48×48, цвета — переменные --winter-* из elements.css.
 *  Рисунок — стопка слоёв снизу вверх. move: слой двигается сам и лежит в отдельной
 *  HTML-обёртке <i class="…">; svg: '' — слой рисует сам CSS (свечение). */
export interface Layer {
  move?: string;
  svg: string;
}
export const NEW_ART = {
  linzer: [
    { svg: `<path fill="var(--winter-cookie)" fill-rule="evenodd" d="M22.9 5.4Q25.5 3.5 27.8 5.4Q30.2 7.4 33.2 7.5Q36.3 7.6 37 10.7Q37.7 13.8 40.6 15.2Q43.5 16.7 42.5 19.7Q41.6 22.7 42.8 25.5Q43.9 28.3 41.5 30.3Q39.1 32.2 38.9 35.5Q38.8 38.8 35.6 39.1Q32.4 39.4 30.4 41.6Q28.3 43.8 25.5 42.6Q22.8 41.3 19.7 42.5Q16.7 43.6 15.1 40.8Q13.6 37.9 10.7 37Q7.8 36.2 7.7 33.1Q7.6 30.1 5.4 27.8Q3.1 25.5 5.2 22.9Q7.2 20.4 6.7 17.3Q6.1 14.3 8.8 12.9Q11.5 11.5 12.8 8.6Q14 5.8 17.2 6.5Q20.4 7.3 22.9 5.4zM23.6 34.4C18 30.8 13.4 26.6 13.7 20.9c.2-4.1 3.4-6.4 6.4-5.9 2 .3 3.3 1.5 4.1 3.3 1.2-2 3-3 5.1-2.9 3.3.2 5.6 3 5.3 6.6-.5 5-5 8.5-9.2 12.1-.6.5-1.2.6-1.8.3z"/><path stroke="var(--winter-sugar)" stroke-width="2" stroke-linejoin="round" d="M23.6 34.4C18 30.8 13.4 26.6 13.7 20.9c.2-4.1 3.4-6.4 6.4-5.9 2 .3 3.3 1.5 4.1 3.3 1.2-2 3-3 5.1-2.9 3.3.2 5.6 3 5.3 6.6-.5 5-5 8.5-9.2 12.1-.6.5-1.2.6-1.8.3z"/><path stroke="var(--winter-sugar)" stroke-width="2.2" stroke-linecap="round" d="M13.4 13.1h.01M23.6 9.6h.01M35 13.4h.01M38.6 24h.01M34.2 34.2h.01M24.6 38.8h.01M13.2 33.4h.01M9.6 23.2h.01"/>` },
  ],
  kipferl: [
    { svg: `<g transform="rotate(166 24 24)"><path fill="var(--winter-cookie)" d="M10.4 11.2C5.2 16.5 3.4 25.6 7.4 32.6 11 39 17.4 42.4 24.4 42.3 31.6 42.2 37.8 38.4 41 32 44.4 25 42.6 16.2 37.3 11 34.8 8.6 31.4 11 32.4 14.2 33.9 19.2 32.2 25.4 24.2 25.6 16.2 25.8 14 19.4 15.4 14.4 16.3 11.2 12.9 8.7 10.4 11.2z"/><path stroke="var(--winter-sugar)" stroke-width="2.8" stroke-linecap="round" d="M11.2 16.8h.01M12.3 26.2h.01M20 32.4h.01M29.4 31.2h.01M36.6 24.4h.01"/><path stroke="var(--winter-sugar)" stroke-width="1.9" stroke-linecap="round" d="M8.7 22h.01M15.8 34.6h.01M24.8 37.8h.01M25.2 29.4h.01M34.4 35h.01M35.9 15.7h.01M38.9 19.9h.01M15.8 28.9h.01"/></g>` },
  ],
  letter: [
    { svg: `<path fill="var(--winter-paper)" stroke="var(--winter-paper-line)" stroke-width="2.2" stroke-linejoin="round" d="M6.6 12.2C18 11 30.4 10.9 41.4 11.8c1.2.1 1.9.9 2 2 .7 7 .6 14.2-.2 21-.1 1.2-.9 1.9-2 2-11.2.9-23 .8-34.4-.2-1.2-.1-1.9-.9-2-2-.7-6.8-.7-13.6 0-20.4.1-1.2.8-1.9 1.8-2z"/><path stroke="var(--winter-paper-line)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M6 13.4C11.6 18.8 17.4 23.4 24.2 27.2 30.8 23.3 36.7 18.6 42.3 13M6.2 35.2Q11 31.2 15.6 26.9M41.9 35.4Q37.3 31.2 32.7 26.9"/><path fill="var(--winter-seal)" stroke="var(--winter-seal)" stroke-width="2.6" stroke-linejoin="round" d="M24.3 19.6l2 4 4.4.7-3.2 3.1.7 4.4-3.9-2.1-4 2 .8-4.4-3.1-3.1 4.4-.6z"/>` },
  ],
  bell: [
    { move: 'winter-clapper', svg: `<path stroke="var(--winter-straw-shade)" stroke-width="1.8" stroke-linecap="round" d="M24 36v2"/><circle fill="var(--winter-straw-shade)" cx="24" cy="40.6" r="4.2"/>` },
    { svg: `<path stroke="var(--winter-thread)" stroke-width="1.4" d="M24 0v9"/><path fill="var(--winter-straw)" d="M24 8.6C30.6 8.5 34 13.3 34.6 20 35.1 26.7 36.7 30.6 40 34.2 41.4 35.8 40.6 38.3 38.4 38.5 29 39.5 19 39.5 9.7 38.6 7.5 38.4 6.7 35.9 8.1 34.3 11.3 30.7 12.9 26.8 13.4 20.1 13.9 13.4 17.4 8.7 24 8.6z"/><path fill="var(--winter-straw-shade)" fill-opacity=".55" d="M29.2 9.8C32.6 11.8 34.2 15.6 34.6 20 35.1 26.7 36.7 30.6 40 34.2 41.4 35.8 40.6 38.3 38.4 38.5 35.6 38.8 32.8 39 30 39.1 33.4 30 33 18 29.2 9.8z"/><path stroke="var(--winter-icing)" stroke-width="1.7" stroke-linecap="round" d="M12.4 27.2q2.7 3.3 5.7.3 2.9 3.3 5.9.2 3 3.1 5.9-.1 3 3 5.7-.5M9.8 34.7q14.2 1.7 28.5-.1"/><path fill="var(--winter-rose)" stroke="var(--winter-rose-shade)" stroke-width="1" stroke-linejoin="round" d="M23.6 8.6C19.6 4.2 14.6 3.3 13.6 5.8 12.5 8.6 16.8 11.7 23.6 10.3L19.4 17.2 22.3 16.4 24.1 11 26.2 16.5 29 17 24.7 10.3C31.4 11.5 35.7 8.2 34.4 5.5 33.2 3.1 28.3 4.3 24.5 8.6z"/><circle fill="var(--winter-rose-shade)" cx="24.1" cy="9.4" r="2.2"/>` },
  ],
  lantern: [
    { svg: `<path stroke="var(--winter-thread)" stroke-width="1.4" d="M24 7a3 3.2 0 1 1 .1 0"/><path fill="var(--winter-glass)" d="M13.7 17.5C20.5 16.9 27.6 16.9 34.4 17.5 35 24.5 35 32 34.3 39.2 27.5 39.8 20.5 39.8 13.8 39.2 13.1 32 13.1 24.5 13.7 17.5z"/><path fill="var(--winter-icing)" stroke="var(--winter-straw-shade)" stroke-width=".9" d="M20.2 31.7q3.9-1.1 7.7 0l.2 7.6q-4 .5-8 0z"/>` },
    { move: 'winter-glow', svg: `` },
    { move: 'winter-flame', svg: `<path fill="var(--winter-flame)" d="M24.2 19.6C27.3 23.3 28.6 25.7 28.2 28.1 27.9 30.4 26.2 31.6 24 31.6 21.7 31.6 20 30.3 19.8 28 19.6 25.6 21.9 23.6 24.2 19.6z"/><path fill="var(--winter-icing)" d="M24.2 25.2C25.7 27.1 26.1 28.2 25.8 29.4 25.6 30.3 24.9 30.8 24 30.8 23 30.8 22.3 30.2 22.2 29.3 22.1 28.1 23.2 27.2 24.2 25.2z"/>` },
    { svg: `<path fill="var(--winter-indigo)" stroke="var(--winter-indigo)" stroke-width="1.6" stroke-linejoin="round" d="M20.7 7.5q3.4-.8 6.7 0l.7 3.3C32 12 35.2 14 37 17.4Q24 16 11.2 17.5C12.9 14 16.1 12 20 10.8zM11.4 39.2q12.7 1.2 25.3-.1l1 4.6q-13.7 1.3-27.3.1z"/><path stroke="var(--winter-frame)" stroke-width="1.7" stroke-linecap="round" d="M13.7 18.2q-.8 10.5.1 20.7M34.4 18.1q.8 10.5-.1 20.8"/><path stroke="var(--winter-icing)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" d="M14.6 15.5q2.1-2.9 4.4-.4 2.3-2.8 4.9-.1 2.6-2.7 5 0 2.4-2.4 4.6.4M14.5 41.6h.01M19.2 41.9h.01M24 42h.01M28.8 41.9h.01M33.6 41.6h.01"/>` },
  ],
  mug: [
    { move: 'winter-steam', svg: `<path stroke="var(--winter-steam)" stroke-width="2.4" stroke-linecap="round" d="M16.6 16.8c-2.6-2.9 2.3-4.7.1-7.9-.9-1.3-.9-2.3-.2-3.5"/>` },
    { move: 'winter-steam is-late', svg: `<path stroke="var(--winter-steam)" stroke-width="2.4" stroke-linecap="round" d="M21.4 15.8c2.7-3-2.3-5 .1-8.3.9-1.2.9-2.3.2-3.6"/>` },
    { svg: `<path stroke="var(--winter-trunk)" stroke-width="3" stroke-linecap="round" d="M13.4 24.5L10.6 14.8"/><circle fill="var(--winter-straw)" stroke="var(--winter-straw-shade)" stroke-width="1.5" cx="29.2" cy="19.5" r="6"/><path stroke="var(--winter-icing)" stroke-width="1.3" stroke-linecap="round" d="M29.2 18v-2.6M30.5 18.7l2.2-1.3M30.5 20.3l2.2 1.3M29.2 21v2.6M27.9 20.3l-2.2 1.3M27.9 18.7l-2.2-1.3"/><path stroke="var(--winter-handle)" stroke-width="3.6" stroke-linecap="round" d="M34.6 26.8C40.5 24.4 43.9 27.5 42.9 32 42 36.2 38 38.7 33.4 38.2"/><path fill="var(--winter-rose)" d="M7.4 21.7C16.5 22.8 26.5 22.8 35.6 21.6 36.3 28.6 35.9 36 34 42.6 33.5 44.5 32.3 45.5 30.4 45.7 24.4 46.3 18.4 46.3 12.6 45.7 10.7 45.5 9.5 44.5 9 42.6 7.1 36 6.7 28.7 7.4 21.7z"/><path fill="var(--winter-rose-shade)" fill-opacity=".5" d="M35.6 21.6C36.3 28.6 35.9 36 34 42.6 33.5 44.5 32.3 45.5 30.4 45.7 28.6 45.9 26.7 46 24.9 46.1 30.6 40 31.5 30 30.5 22.2z"/><path stroke="var(--winter-icing)" stroke-width="1.7" stroke-linecap="round" d="M8 25.8q2.6 3.2 5.4.4 2.7 3.3 5.5.2 2.7 3.2 5.5.1 2.8 3.1 5.5-.2 2.7 2.7 5.2-.6"/><path fill="var(--winter-icing)" d="M20.7 41.6C17.3 39.3 14.7 37.1 14.9 34.1c.1-2 1.7-3.1 3.2-2.9 1.2.1 2.1.8 2.7 2 .7-1.2 1.8-1.8 3-1.7 1.9.1 3.2 1.7 3 3.6-.3 2.8-2.7 4.6-5.1 6.4-.3.3-.7.3-1 .1z"/>` },
  ],
} satisfies Record<string, Layer[]>;

export const drawing = (layers: Layer[]) =>
  layers
    .map(({ move, svg }) => {
      const box = svg && `<svg viewBox="0 0 48 48" fill="none" focusable="false">${svg}</svg>`;
      return move ? `<i class="${move}">${box}</i>` : box;
    })
    .join('');
