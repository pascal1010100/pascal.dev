export const fieldShader = /* wgsl */ `
struct Frame { motion: vec4f, view: vec4f, identity: vec4f }
@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var<storage, read_write> points: array<vec4f>;

fn hash(n: f32) -> f32 { return fract(sin(n * 127.1 + 19.7) * 43758.5453); }

@compute @workgroup_size(64)
fn update(@builtin(global_invocation_id) id: vec3u) {
  let i = id.x;
  if (i >= u32(frame.motion.w)) { return; }
  let seed = f32(i);
  let t = frame.motion.x;
  let ring = hash(seed + 7.0);
  let phase = hash(seed + 23.0) * 6.2831853;
  let a = phase + t * (0.035 + ring * 0.10);
  let r = 0.42 + ring * 0.82;
  let wobble = 1.0 + 0.13 * sin(a * 3.0 + frame.identity.y + ring * 4.0 + t * 0.19);
  let x = cos(a) * r * wobble;
  let y = sin(a) * r * 0.47 + cos(a * 2.0 + ring * 5.0) * 0.14;
  let z = 0.5 + 0.5 * sin(a + ring * 2.0);
  let aspect = vec2f(min(frame.view.x,frame.view.y)) / frame.view.xy;
  let center = vec2f(frame.view.z * 2.0 - 1.0,0.0);
  let p = center + (vec2f(x,y) * frame.view.w + frame.motion.yz * (0.025 + z * 0.10)) * aspect;
  points[i] = vec4f(p,z,0.65 + 1.35 * hash(seed + 91.0));
}

@group(0) @binding(2) var<storage, read> drawPoints: array<vec4f>;
struct Vertex { @builtin(position) position: vec4f, @location(0) uv: vec2f, @location(1) depth: f32 }
@vertex
fn vertex(@builtin(vertex_index) v: u32, @builtin(instance_index) i: u32) -> Vertex {
  let corners = array<vec2f,6>(vec2f(-1,-1),vec2f(1,-1),vec2f(-1,1),vec2f(-1,1),vec2f(1,-1),vec2f(1,1));
  let p = drawPoints[i];
  let q = corners[v];
  var out: Vertex;
  out.position = vec4f(p.xy + q * p.w * 2.0 / frame.view.xy,0.0,1.0);
  out.uv = q;
  out.depth = p.z;
  return out;
}
@fragment
fn fragment(v: Vertex) -> @location(0) vec4f {
  let m = clamp(frame.identity.x,0.0,2.0);
  let c = mix(mix(vec3f(0.48,0.80,0.68),vec3f(0.94,0.55,0.31),min(m,1.0)),vec3f(0.73,0.65,0.96),max(m-1.0,0.0));
  let alpha = (1.0-smoothstep(0.15,1.0,length(v.uv))) * (0.10 + v.depth * 0.34);
  return vec4f(c*alpha,alpha);
}
`;
export const particleCapacity=4096;
export function particleCount(width) {return width<=900?1536:particleCapacity;}
export function workgroups(count) {return Math.ceil(count/64);}
