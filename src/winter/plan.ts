/** Раскладка снега и рисунков. Чистые функции: случайность приходит параметром,
 *  всё движение — в winter.css. */
export type Random = () => number;

export type FlakeKind = 'fluff' | 'small' | 'lace';
export type KeepsakeKind = 'heart' | 'linzer' | 'kipferl' | 'letter';
export type GuestKind = 'tree-fluffy' | 'tree-scribble' | 'toy-ball' | 'toy-drop' | 'toy-star' | 'heart-stitched' | 'bell' | 'lantern' | 'mug';

/** Доля падения в общем цикле памятных предметов (соответствует @keyframes winter-keepsake). */
export const KEEPSAKE_FALL = 0.3;

export interface Falling {
  /** Левый край, % ширины слоя. */
  x: number;
  size: number;
  /** Где хлопье кончается, % высоты слоя. */
  drop: number;
  seconds: number;
  /** Отрицательная: снег уже идёт, когда слой проявляется. */
  delay: number;
  /** Постоянный поворот, чтобы копии одного рисунка отличались. */
  angle: number;
  /** Место для prefers-reduced-motion, % высоты слоя. */
  rest: number;
}
export interface Flake extends Falling {
  kind: FlakeKind;
}
export interface Keepsake extends Falling {
  kind: KeepsakeKind;
}
/** Ветер качает группу хлопьев целиком: отдельная анимация на каждое хлопье
 *  вдвое дороже для процессора (замер в vocab: 22 % против 11 %). */
export interface Wind {
  /** Половина размаха в px и секунды в одну сторону. */
  sway: number;
  seconds: number;
  delay: number;
  flakes: Flake[];
}
export interface Guest {
  kind: GuestKind;
  /** 0 — левый край фото, 1 — правый. */
  place: number;
  thread: number;
  degrees: number;
  swingSeconds: number;
}

/** Размер в px, скорость в px/с. */
const FLAKES: Record<FlakeKind, { size: [number, number]; speed: [number, number] }> = {
  fluff: { size: [8, 13], speed: [16, 22] },
  small: { size: [11, 16], speed: [20, 26] },
  lace: { size: [18, 25], speed: [24, 30] },
};
/** Состав снега на фото; повторяется по списку. */
const MIX: FlakeKind[] = ['fluff', 'small', 'fluff', 'lace', 'fluff', 'small', 'fluff', 'small'];
const GOLDEN = 0.618034;

/** Падающие по очереди предметы: размер в px и доля пути на небе. */
const KEEPSAKES: Record<KeepsakeKind, { size: number; reach: number }> = {
  heart: { size: 22, reach: 0.92 },
  linzer: { size: 26, reach: 1 },
  kipferl: { size: 24, reach: 0.88 },
  letter: { size: 28, reach: 0.7 },
};
const KEEPSAKE_KINDS: readonly KeepsakeKind[] = ['heart', 'linzer', 'kipferl', 'letter'];

/** Соседи по времени (включая последнего и первого) стоят не ближе трети ширины фото. */
const PLACES = [0.92, 0.45, 0.82, 0.28, 0.72, 0.2, 0.62, 0.14, 0.54];
const GUESTS: readonly GuestKind[] = ['toy-ball', 'tree-fluffy', 'heart-stitched', 'toy-star', 'tree-scribble', 'toy-drop', 'bell', 'lantern', 'mug'];

const between = (random: Random, [from, to]: [number, number]) => from + random() * (to - from);

function shuffle<T>(items: readonly T[], random: Random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j]!, copy[i]!];
  }
  return copy;
}

function falling(
  random: Random,
  opts: {
    x: number;
    size: number;
    speed: number;
    drop: number;
    height: number;
    angle: number;
  },
): Falling {
  const seconds = ((opts.drop / 100) * opts.height + 32) / opts.speed;
  return {
    x: opts.x,
    size: opts.size,
    drop: opts.drop,
    seconds,
    delay: -random() * seconds,
    angle: opts.angle,
    rest: random() * opts.drop * 0.9,
  };
}

/** height — высота слоя, для которой заданы скорости; в более высоком снег чуть быстрее. */
export function planFlakes(
  count: number,
  layer: { height: number; drop: [number, number] },
  random: Random,
  mix: FlakeKind[] = MIX,
): Flake[] {
  const start = random();
  return Array.from({ length: count }, (_, i) => {
    const kind = mix[i % mix.length]!;
    return {
      kind,
      ...falling(random, {
        // Шаг золотого сечения: хлопья ложатся ровно, без столбцов и дыр.
        x: ((start + i * GOLDEN) % 1) * 100,
        size: between(random, FLAKES[kind].size),
        speed: between(random, FLAKES[kind].speed),
        drop: between(random, layer.drop),
        height: layer.height,
        angle: random() * 360,
      }),
    };
  });
}

export function planWinds(groups: number, flakes: Flake[], random: Random): Wind[] {
  return Array.from({ length: groups }, (_, group) => {
    const seconds = between(random, [4, 6]);
    return {
      // Соседние группы начинают в разные стороны.
      sway: between(random, [8, 16]) * (group % 2 ? -1 : 1),
      seconds,
      delay: -random() * seconds,
      flakes: flakes.filter((_flake, i) => i % groups === group),
    };
  });
}

/** Четыре предмета (сердечко, печенье, письмо) падают строго по очереди в общем цикле. */
export function planKeepsakes(layer: { height: number; drop: number; melt?: boolean }, random: Random): Keepsake[] {
  const seconds = ((layer.drop / 100) * layer.height + 32) / 16;
  const cycle = seconds / KEEPSAKE_FALL;
  const kinds = shuffle(KEEPSAKE_KINDS, random);
  const start = random();
  return kinds.map((kind, i) => {
    const drop = layer.melt ? layer.drop * KEEPSAKES[kind].reach : layer.drop;
    return {
      kind,
      x: 12 + ((start + i * GOLDEN) % 1) * 76,
      size: KEEPSAKES[kind].size,
      drop,
      // В --fall идёт полный цикл, иначе очереди разойдутся по фазе.
      seconds: cycle,
      delay: 6 + (i * cycle) / kinds.length,
      angle: 0,
      rest: between(random, [0.1, 0.8]) * drop,
    };
  });
}

/** Каждый рисунок появляется один раз за круг. */
export function planGuests(random: Random): Guest[] {
  return shuffle(GUESTS, random).map((kind, i) => {
    let degrees = 2.4;
    let swingSeconds = between(random, [3.2, 4.2]);
    if (kind === 'bell') {
      degrees = 4.5;
      swingSeconds = 1.6; // период должен совпадать с .winter-clapper в winter.css
    } else if (kind === 'lantern') {
      degrees = 1.4;
      swingSeconds = between(random, [4.6, 5.4]);
    } else if (kind === 'mug') {
      degrees = 0;
      swingSeconds = 4;
    } else if (kind.startsWith('tree')) {
      degrees = 1.2;
    }
    return {
      kind,
      place: PLACES[i]!,
      thread: between(random, [20, 50]),
      degrees,
      swingSeconds,
    };
  });
}
