import { vertexSource, fragmentSource } from "./shader";
import { opticalProfile } from "./optics";
import {studyFragmentSource} from "../estudio-forma/studyShader";

export type SceneFrame = { scene: number; material: number; form: number; camera: number; zoom: number; x: number; y: number; time: number; quality: number };
export type Renderer = { draw: (frame: SceneFrame) => boolean; dispose: () => void };

export function createRenderer(canvas: HTMLCanvasElement, origin = false, study = false): Renderer | null {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: false, depth: false, powerPreference: "low-power" });
  if (!gl) return null;
  const compile = (type: number, source: string) => {
    const s = gl.createShader(type);
    if (!s) return null;
    gl.shaderSource(s, source); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { gl.deleteShader(s); return null; }
    return s;
  };
  const vertex = compile(gl.VERTEX_SHADER, vertexSource), fragment = compile(gl.FRAGMENT_SHADER, study ? studyFragmentSource : fragmentSource);
  if (!vertex || !fragment) { if(vertex)gl.deleteShader(vertex); if(fragment)gl.deleteShader(fragment); return null; }
  const program = gl.createProgram();
  if (!program) { gl.deleteShader(vertex); gl.deleteShader(fragment); return null; }
  gl.attachShader(program, vertex); gl.attachShader(program, fragment); gl.linkProgram(program);
  gl.deleteShader(vertex); gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { gl.deleteProgram(program); return null; }
  const buffer = gl.createBuffer();
  if (!buffer) { gl.deleteProgram(program); return null; }
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
  const position=gl.getAttribLocation(program,"aPosition");
  gl.enableVertexAttribArray(position); gl.vertexAttribPointer(position,2,gl.FLOAT,false,0,0);
  const uniforms = { resolution: gl.getUniformLocation(program,"uResolution"), gesture: gl.getUniformLocation(program,"uGesture"), scene: gl.getUniformLocation(program,"uScene"), material: gl.getUniformLocation(program,"uMaterial"), time: gl.getUniformLocation(program,"uTime"), optics: gl.getUniformLocation(program,"uOptics"), form: gl.getUniformLocation(program,"uForm"), camera: gl.getUniformLocation(program,"uCamera"), origin: gl.getUniformLocation(program,"uOrigin") };
  return {
    draw(frame) {
      if (gl.isContextLost()) return false;
      const b={ width:canvas.clientWidth, height:canvas.clientHeight };
      if(!b.width || !b.height) return false;
      const dpr=Math.min(window.devicePixelRatio||1,1.5);
      const budget=(b.width<560?210000:440000)*frame.quality;
      const scale=Math.min(dpr,Math.sqrt(budget/(b.width*b.height)));
      const w=Math.max(1,Math.round(b.width*scale)),h=Math.max(1,Math.round(b.height*scale));
      if(canvas.width!==w || canvas.height!==h){canvas.width=w;canvas.height=h;}
      gl.viewport(0,0,w,h); gl.useProgram(program);
      gl.uniform2f(uniforms.resolution,w,h);
      gl.uniform2f(uniforms.gesture,frame.x,frame.y);
      gl.uniform1f(uniforms.scene,frame.scene);
      gl.uniform1f(uniforms.material,Math.max(0,Math.min(2,frame.material)));
      gl.uniform1f(uniforms.time,frame.time);
      gl.uniform1f(uniforms.form,Math.max(0,Math.min(2,frame.form)));
      const compact=window.matchMedia('(max-width: 900px)').matches;
      const center=compact ? .5 : Math.max(.25,Math.min(.75,frame.camera));
      const zoom=compact ? Math.min(1.05,frame.zoom) : Math.max(.85,Math.min(1.4,frame.zoom));
      gl.uniform2f(uniforms.camera,center,zoom);gl.uniform1f(uniforms.origin,origin?1:0);
      // The ambient light and projected field use the same camera as the object.
      canvas.parentElement?.style.setProperty("--stage-camera",(center*100).toFixed(2)+"%");
      canvas.parentElement?.style.setProperty("--field-zoom",zoom.toFixed(3));
      const optics = opticalProfile(frame.material);
      gl.uniform4f(uniforms.optics,optics.roughness,optics.metallic,optics.iridescence,optics.coat);
      gl.drawArrays(gl.TRIANGLES,0,3);
      canvas.dataset.renderedScene=frame.scene.toFixed(3);
      canvas.dataset.renderedMaterial=frame.material.toFixed(3);
      canvas.dataset.renderedForm=frame.form.toFixed(3);
      canvas.dataset.renderedCamera=center.toFixed(3);
      canvas.dataset.renderedX=frame.x.toFixed(3);
      canvas.dataset.renderedTime=frame.time.toFixed(4);
      return true;
    },
    dispose(){gl.deleteBuffer(buffer);gl.deleteProgram(program);}
  };
}
