const turn = Math.PI * 2;
export const baseline = { strands: 66, segments: 210, phase: .28 * turn, twist: 1.5 };
export type FoldParameters = typeof baseline;
const tilt = .52;

function surface(t: number, latitude: number, { phase, twist }: FoldParameters) {
  const radius = 1.25 + .33 * Math.cos(3 * t + phase + latitude * 2.3);
  const band = .7 * latitude;
  return {
    x: (radius + band * Math.cos(t * twist)) * Math.cos(t),
    y: (radius + band * Math.cos(t * twist)) * Math.sin(t),
    z: band * Math.sin(t * twist) + .25 * Math.sin(2 * t + phase),
  };
}

function project(t: number, latitude: number, parameters: FoldParameters) {
  const point = surface(t, latitude, parameters);
  const along = surface(t + .001, latitude, parameters);
  const across = surface(t, latitude + .001, parameters);
  const ax = along.x - point.x;
  const ay = along.y - point.y;
  const az = along.z - point.z;
  const bx = across.x - point.x;
  const by = across.y - point.y;
  const bz = across.z - point.z;
  const nx = ay * bz - az * by;
  const ny = az * bx - ax * bz;
  const nz = ax * by - ay * bx;
  const length = Math.hypot(nx, ny, nz) || 1;
  const depth = 4.4 / (4.4 + point.z);

  return {
    x: point.x * depth * 1.16,
    y: (point.y * Math.cos(tilt) + point.z * Math.sin(tilt)) * depth,
    nx: nx / length,
    ny: (ny * Math.cos(tilt) + nz * Math.sin(tilt)) / length,
    nz: (-ny * Math.sin(tilt) + nz * Math.cos(tilt)) / length,
  };
}

export function createFold(parameters: FoldParameters = baseline) {
const { strands, segments } = parameters;
return Array.from({ length: strands }, (_, index) => {
  const fraction = index / (strands - 1);
  return {
    hue: 185 + 155 * fraction,
    points: Array.from({ length: segments + 1 }, (_, sample) =>
      project(sample / segments * turn, fraction * 2 - 1, parameters),
    ),
  };
});

}

export const fold = createFold();
