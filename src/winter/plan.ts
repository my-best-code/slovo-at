/** Раскладка снега и рисунков. Чистые функции: случайность приходит параметром,
 *  всё движение — в winter.css. */
export type Random = () => number;

export type FlakeKind = 'fluff' | 'small' | 'lace';
export type GuestKind = 'tree-fluffy' | 'tree-scribble' | 'toy-ball' | 'toy-drop' | 'toy-star' | 'heart-stitched';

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

/** Соседи по времени стоят не ближе трети ширины фото. */
const PLACES = [0.92, 0.45, 0.82, 0.22, 0.7, 0.34];
const GUESTS: GuestKind[] = ['toy-ball', 'tree-fluffy', 'heart-stitched', 'toy-star', 'tree-scribble', 'toy-drop'];

const between = (random: Random, [from, to]: [number, number]) => from + random() * (to - from);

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

export function planHeart(layer: { height: number; drop: number }, size: number, random: Random): Falling {
  return {
    ...falling(random, {
      x: between(random, [20, 85]),
      size,
      speed: 16,
      drop: layer.drop,
      height: layer.height,
      angle: 0,
    }),
    delay: 9,
  };
}

/** Каждый рисунок появляется один раз за круг. */
export function planGuests(random: Random): Guest[] {
  const kinds = [...GUESTS];
  for (let i = kinds.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [kinds[i], kinds[j]] = [kinds[j]!, kinds[i]!];
  }
  return kinds.map((kind, i) => ({
    kind,
    place: PLACES[i]!,
    thread: between(random, [20, 50]),
    degrees: kind.startsWith('tree') ? 1.2 : 2.4,
    swingSeconds: between(random, [3.2, 4.2]),
  }));
}
