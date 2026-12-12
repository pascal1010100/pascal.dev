import {fiberVertices,fiberBudget} from "./fiberGeometry";
import type {MotionTarget} from "../canvas/motion";
type Frame=MotionTarget&{atlas:number;time:number;quality:number};
const vert=`
precision highp float;
attribute vec4 aFiber;
uniform vec4 uState;
uniform vec4 uView;
uniform float uTime;
uniform float uAspect;
varying vec4 vInk;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
void main(){
 float t=aFiber.x,s=aFiber.y,l=aFiber.z,seed=aFiber.w;
 float scene=uState.x,form=uState.y,material=uState.z,atlas=uState.w;
 float closeup=smoothstep(0.,1.,scene)*(1.-smoothstep(1.,2.,scene));
 float space=smoothstep(1.,2.,scene);
 float time=uTime*.12;
 float angle=l*1.256637+.34+form*.28;
 float x=t*3.12-1.46;
 float d=(t-.37)*4.1;
 float pinch=exp(-d*d);
 float spread=.09+.63*(1.-pinch)+.16*form;
 float twist=2.4*t+angle+.27*sin(t*6.+time);
 float ripple=.035*sin(t*35.+s*17.+l*2.+time*2.)+.016*sin(t*67.+s*37.+seed*5.);
 float y=.32*sin(6.1*t+angle)+.23*sin(3.2*t-angle)+s*spread*cos(twist)+ripple;
 float z=.25*sin(5.*t+angle)+s*spread*sin(twist)*.72;
 // Spread open for a text-bearing negative space; magnify fiber detail in Materia.
 y+=space*(.45+.12*sin(t*4.))*sin(angle);
 vec2 p=rot(.21*sin(angle)+.18*form+.075*uView.z)*vec2(x,y);
 p.x+=.16*sin(angle)+uView.z*.13*(1.-pinch);
 p.y+=uView.w*.15+.045*sin(time+angle+t*5.);
 z+=.12*uView.w*sin(t*5.);
 float perspective=1./(1.12-z*.28);
 p*=perspective*(1.+closeup*.31)*(1.+(uView.y-1.)*.22);
 p.x+=(uView.x-.5)*.55;
 p.y*=clamp(uAspect*.86,.88,1.36);
 gl_Position=vec4(p,0.,1.);
 vec3 mineral=mix(vec3(.14,.31,.23),vec3(.78,.86,.67),.5+.5*sin(t*5.+angle));
 vec3 copper=mix(vec3(.23,.13,.085),vec3(.94,.65,.39),.5+.5*sin(t*5.+angle));
 vec3 pearl=mix(vec3(.23,.25,.39),vec3(.83,.80,.90),.5+.5*sin(t*5.+angle));
 vec3 color=mix(mix(mineral,copper,clamp(material,0.,1.)),pearl,clamp(material-1.,0.,1.));
 float ridge=pow(.5+.5*cos(twist+s*2.1),4.);
 float fade=1.-smoothstep(.44,1.06,abs(s))*.75;
 float alpha=(.075+.095*ridge+.035*pinch)*fade*(.62+.38*seed)*(.78+.22*z);
 // The same fabric opens a quiet reading region, not a separate card.
 float textSide=mix(1.,-1.,closeup);
 float quiet=smoothstep(.05,.9,p.x*textSide)*(1.-smoothstep(.15,.85,abs(p.y+.02)));
 alpha*=1.-quiet*.84;
 alpha*=1.-atlas*.68*smoothstep(-.25,.75,p.x)*(1.-smoothstep(.1,.9,abs(p.y)));
 vInk=vec4(color,clamp(alpha,0.,.35));
}`;
const frag=`precision mediump float;varying vec4 vInk;void main(){gl_FragColor=vInk;}`;
export function createFiberRenderer(canvas:HTMLCanvasElement){
 const gl=canvas.getContext("webgl",{alpha:true,antialias:true,premultipliedAlpha:true,depth:false,powerPreference:"low-power"});
 if(!gl)return null;
 function compile(type:number,source:string){const g=gl!.createShader(type);if(!g)return null;gl!.shaderSource(g,source);gl!.compileShader(g);if(!gl!.getShaderParameter(g,gl!.COMPILE_STATUS)){gl!.deleteShader(g);return null;}return g;}
 const v=compile(gl.VERTEX_SHADER,vert),f=compile(gl.FRAGMENT_SHADER,frag);
 if(!v||!f){if(v)gl.deleteShader(v);if(f)gl.deleteShader(f);return null;}
 const program=gl.createProgram(),buffer=gl.createBuffer();
 if(!program||!buffer){gl.deleteShader(v);gl.deleteShader(f);if(program)gl.deleteProgram(program);if(buffer)gl.deleteBuffer(buffer);return null;}
 gl.attachShader(program,v);gl.attachShader(program,f);gl.linkProgram(program);gl.deleteShader(v);gl.deleteShader(f);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS)){gl.deleteProgram(program);gl.deleteBuffer(buffer);return null;}
 const data=fiberVertices();
 gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
 const a=gl.getAttribLocation(program,"aFiber");gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,4,gl.FLOAT,false,0,0);
 const u={state:gl.getUniformLocation(program,"uState"),view:gl.getUniformLocation(program,"uView"),time:gl.getUniformLocation(program,"uTime"),aspect:gl.getUniformLocation(program,"uAspect")};
 gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 return {draw(frame:Frame){
  if(gl.isContextLost())return false;
  const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return false;
  const scale=Math.min(window.devicePixelRatio||1,1.5,Math.sqrt(fiberBudget(w)*frame.quality/(w*h)));
  const rw=Math.max(1,Math.round(w*scale)),rh=Math.max(1,Math.round(h*scale));
  if(canvas.width!==rw||canvas.height!==rh){canvas.width=rw;canvas.height=rh;}
  gl.viewport(0,0,rw,rh);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
  gl.useProgram(program);gl.uniform4f(u.state,frame.scene,frame.form,frame.material,frame.atlas);
  gl.uniform4f(u.view,frame.camera,frame.zoom,frame.x,frame.y);gl.uniform1f(u.time,frame.time);gl.uniform1f(u.aspect,w/h);
  gl.drawArrays(gl.LINES,0,data.length/4);
  canvas.dataset.scene=frame.scene.toFixed(3);canvas.dataset.material=frame.material.toFixed(3);canvas.dataset.form=frame.form.toFixed(3);canvas.dataset.atlas=frame.atlas.toFixed(3);canvas.dataset.x=frame.x.toFixed(3);canvas.dataset.time=frame.time.toFixed(3);canvas.dataset.vertices=String(data.length/4);
  return true;
 },dispose(){gl.deleteBuffer(buffer);gl.deleteProgram(program);}};
}
