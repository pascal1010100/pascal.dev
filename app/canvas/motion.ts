// Exact critically damped spring solution (constant target per step).
export type Axis = { value: number; velocity: number };
export function springStep(axis: Axis, target: number, seconds: number, frequency = 12): Axis {
  const dt = Math.max(0, Math.min(.1, seconds));
  const displacement = axis.value - target;
  const c = axis.velocity + frequency * displacement;
  const decay = Math.exp(-frequency * dt);
  const value = target + (displacement + c * dt) * decay;
  const velocity = (axis.velocity - frequency * c * dt) * decay;
  if (Math.abs(value - target) < .0005 && Math.abs(velocity) < .004) return { value: target, velocity: 0 };
  return { value, velocity };
}
export const layoutSpring = { type: "spring", stiffness: 155, damping: 25, mass: .9 } as const;
export const motionKeys = ["scene", "material", "x", "y", "form", "camera", "zoom"] as const;
export type MotionKey = typeof motionKeys[number];
export type MotionTarget = Record<MotionKey, number>;
export function createMotion(target: MotionTarget): Record<MotionKey, Axis> {
  return { scene: { value: target.scene, velocity: 0 }, material: { value: target.material, velocity: 0 }, x: { value: target.x, velocity: 0 }, y: { value: target.y, velocity: 0 }, form: { value: target.form, velocity: 0 }, camera: { value: target.camera, velocity: 0 }, zoom: { value: target.zoom, velocity: 0 } };
}
export function stepMotion(current: Record<MotionKey, Axis>, target: MotionTarget, dt: number, instant: boolean) {
  return Object.fromEntries(motionKeys.map(key => [key, instant ? { value: target[key], velocity: 0 } : springStep(current[key], target[key], dt, key === "camera" || key === "zoom" ? 7 : key === "form" ? 6.5 : key === "scene" ? 9 : key === "material" ? 10 : 15)])) as Record<MotionKey, Axis>;
}
export function isSettled(current: Record<MotionKey, Axis>, target: MotionTarget) {
  return motionKeys.every(key => current[key].value === target[key] && current[key].velocity === 0);
}
