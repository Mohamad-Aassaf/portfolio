/**
 * Geometria da escultura do hero: um prédio que, de frente, tem a silhueta de
 * um "M" e, de lado, a de um "A".
 *
 * Cada andar é cortado na horizontal. O M diz quais trechos do eixo X estão
 * cheios naquela altura, e o A diz o mesmo para o eixo Z. O cruzamento dos
 * dois dá as lajes do andar.
 */
export const FLOORS = 38;

const STROKE = 0.2; // espessura do traço das letras (a letra tem largura 1)

type Interval = [start: number, end: number];

export type Slab = { floor: number; x: number; y: number; z: number; width: number; depth: number };

/** Junta trechos que se sobrepõem. */
function merge(intervals: Interval[]): Interval[] {
  const result: Interval[] = [];
  for (const [start, end] of intervals.sort((a, b) => a[0] - b[0])) {
    const last = result.at(-1);
    if (last && start <= last[1]) last[1] = Math.max(last[1], end);
    else result.push([start, end]);
  }
  return result;
}

/** Um traço e o seu espelho do outro lado da letra. */
function mirrored(center: number): Interval[] {
  const half = STROKE / 2;
  return [
    [center - half, center + half],
    [1 - center - half, 1 - center + half],
  ];
}

/** Trechos cheios do M na altura t (0 = base, 1 = topo). */
export function sliceM(t: number): Interval[] {
  const legs = mirrored(STROKE / 2);
  if (t < 0.28) return merge(legs);
  const progress = (t - 0.28) / 0.72;
  return merge([...legs, ...mirrored(0.5 - 0.4 * progress)]);
}

/** Trechos cheios do A na altura t. */
export function sliceA(t: number): Interval[] {
  const center = 0.1 + 0.4 * t;
  const crossbar: Interval[] = t > 0.24 && t < 0.4 ? [[center, 1 - center]] : [];
  return merge([...mirrored(center), ...crossbar]);
}

export function buildSlabs(): Slab[] {
  const slabs: Slab[] = [];
  for (let floor = 0; floor < FLOORS; floor++) {
    const t = floor / (FLOORS - 1);
    for (const [x0, x1] of sliceM(t)) {
      for (const [z0, z1] of sliceA(t)) {
        slabs.push({
          floor,
          x: (x0 + x1) / 2 - 0.5,
          y: t - 0.5,
          z: (z0 + z1) / 2 - 0.5,
          width: x1 - x0,
          depth: z1 - z0,
        });
      }
    }
  }
  return slabs;
}
