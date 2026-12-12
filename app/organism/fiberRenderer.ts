import {membraneMesh,fiberBudget} from "./fiberGeometry";
import type {MotionTarget} from "../canvas/motion";
type Frame=MotionTarget&{atlas:number;time:number;quality:number};
const vert=`
precision highp float;
attribute vec3 aSurface;
uniform vec4 uState,uView;
uniform float uTime,uAspect;
varying vec3 vPosition,vNormal;
varying vec2 vUV;
varying float vLayer;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
vec3 surface(vec2 uv,float layer){
 float t=uv.x,s=uv.y*2.-1.,scene=uState.x,form=uState.y;
 float macro=smoothstep(0.,1.,scene)*(1.-smoothstep(1.,2.,scene));
 float space=smoothstep(1.,2.,scene);
 float clock=uTime*.17;
 float a=layer*1.19+.3+form*.3;
 float center=-.38+layer*.16;
 float x=mix(-3.7,3.5,t);
 float neck=exp(-pow(abs(t-.34)*5.,2.));
 float width=(.14+1.06*(1.-neck))*(1.+.14*form);
 float angle=1.9*t+a+.7*sin(t*4.+clock);
 float bend=.74*sin(t*5.2+a)+.36*sin(t*9.-a);
 float y=center+bend+s*width*cos(angle);
 float z=.53*cos(t*4.8+a)+s*width*sin(angle)+layer*.20;
 float micro=.035*sin(t*42.+s*19.+a)+.018*sin(t*77.-s*33.+a);
 y+=micro*cos(angle);z+=micro*sin(angle);
 // The reading region opens through actual displacement, not a flat alpha overlay.
 float side=mix(1.,-1.,macro);
 float gate=smoothstep(.03,2.3,x*side);
 y+=gate*(.56+space*.42+uState.w*.8)*cos(a);
 z-=gate*(.65+uState.w*.6);
 x+=.26*sin(a)+.24*uView.z*(1.-neck);
 vec3 p=vec3(x,y,z);
 p.yz=rot(.15*uView.w+.12*sin(clock+a))*p.yz;
 p.xz=rot(.18*uView.z+.1*sin(clock))*p.xz;
 p.xy=rot(.11*sin(a)+form*.065)*p.xy;
 p*=1.+macro*.27+(uView.y-1.)*.15;
 p.x+=(uView.x-.5)*1.1;
 return p;
}
void main(){
 vec2 uv=aSurface.xy;float l=aSurface.z;float e=.0015;
 vec3 p=surface(uv,l);
 vec3 tangent=surface(uv+vec2(e,0.),l)-surface(uv-vec2(e,0.),l);
 vec3 bitangent=surface(uv+vec2(0.,e),l)-surface(uv-vec2(0.,e),l);
 vNormal=normalize(cross(tangent,bitangent));vPosition=p;vUV=uv;vLayer=l;
 float near=.2,far=30.,distance=5.2-p.z;
 float lens=1.65;
 gl_Position=vec4(p.x*lens/uAspect,p.y*lens,((far+near)/(far-near))*distance-2.*far*near/(far-near),distance);
}`;
const frag=`
precision highp float;
uniform vec4 uState;
varying vec3 vPosition,vNormal;
varying vec2 vUV;
varying float vLayer;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){
 vec3 n=normalize(vNormal);vec3 view=normalize(vec3(0.,0.,5.2)-vPosition);
 if(dot(n,view)<0.)n=-n;
 float m=uState.z;
 vec3 dark=mix(mix(vec3(.055,.13,.092),vec3(.18,.09,.05),clamp(m,0.,1.)),vec3(.10,.105,.18),clamp(m-1.,0.,1.));
 vec3 light=mix(mix(vec3(.68,.79,.58),vec3(.91,.62,.36),clamp(m,0.,1.)),vec3(.76,.74,.88),clamp(m-1.,0.,1.));
 float warp=vUV.y*138.+2.1*sin(vUV.x*19.+vUV.y*9.+vLayer);
 float fiber=pow(.5+.5*cos(warp*6.28318),9.);
 float crossfiber=pow(.5+.5*cos((vUV.x*109.+3.2*sin(vUV.y*17.+vLayer))*6.28318),12.);
 float veins=pow(.5+.5*cos((vUV.y*19.+sin(vUV.x*12.))*6.28318),11.);
 float grain=hash(floor(vUV*vec2(520.,380.)));
 float pattern=clamp(.16+.51*fiber+.12*crossfiber+.20*veins+.08*grain,0.,1.);
 vec3 key=normalize(vec3(-.6,.8,1.));
 float diffuse=max(dot(n,key),0.);
 float rim=pow(1.-max(dot(n,view),0.),2.5);
 float back=max(dot(-n,normalize(vec3(.6,-.1,-1.))),0.);
 float spec=pow(max(dot(reflect(-key,n),view),0.),16.);
 float edge=pow(abs(vUV.y*2.-1.),11.);
 float fog=clamp((vPosition.z+1.4)/3.0,0.,1.);
 vec3 col=mix(dark,light,pattern)*(.28+.83*diffuse);
 col+=light*(rim*.28+back*.13+edge*.12+spec*.07);
 col=mix(dark*.7,col,.58+.42*fog);
 // Soft fiber edges; interiors remain depth-writing opaque surfaces.
 float fade=1.-smoothstep(.94,1.,abs(vUV.y*2.-1.));
 if(fade<.12)discard;
 gl_FragColor=vec4(col,1.);
}`;
export function createFiberRenderer(canvas:HTMLCanvasElement){
 const gl=canvas.getContext("webgl",{alpha:true,antialias:true,premultipliedAlpha:true,depth:true,powerPreference:"low-power"});
 if(!gl)throw new Error("WebGL context unavailable");
 function compile(type:number,source:string){const g=gl!.createShader(type);if(!g)return null;gl!.shaderSource(g,source);if(!gl!.getShaderParameter(g,gl!.COMPILE_STATUS)){const message=gl!.getShaderInfoLog(g);gl!.deleteShader(g);throw new Error("Shader compilation: "+message);}return g;}
 const v=compile(gl.VERTEX_SHADER,vert),f=compile(gl.FRAGMENT_SHADER,frag);
 if(!v||!f){if(v)gl.deleteShader(v);if(f)gl.deleteShader(f);return null;}
 const program=gl.createProgram(),buffer=gl.createBuffer(),index=gl.createBuffer();
 if(!program||!buffer||!index){gl.deleteShader(v);gl.deleteShader(f);if(program)gl.deleteProgram(program);if(buffer)gl.deleteBuffer(buffer);if(index)gl.deleteBuffer(index);return null;}
 gl.attachShader(program,v);gl.attachShader(program,f);gl.linkProgram(program);gl.deleteShader(v);gl.deleteShader(f);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS)){const message=gl.getProgramInfoLog(program);gl.deleteProgram(program);gl.deleteBuffer(buffer);gl.deleteBuffer(index);throw new Error("Shader link: "+message);}
 const mesh=membraneMesh();
 gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,mesh.vertices,gl.STATIC_DRAW);
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,index);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,mesh.indices,gl.STATIC_DRAW);
 const a=gl.getAttribLocation(program,"aSurface");gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,3,gl.FLOAT,false,0,0);
 const u={state:gl.getUniformLocation(program,"uState"),view:gl.getUniformLocation(program,"uView"),time:gl.getUniformLocation(program,"uTime"),aspect:gl.getUniformLocation(program,"uAspect")};
 let first=true;
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.disable(gl.CULL_FACE);
 return {draw(frame:Frame){
  if(gl.isContextLost())return false;
  const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return false;
  const scale=Math.min(window.devicePixelRatio||1,1.5,Math.sqrt(fiberBudget(w)*frame.quality/(w*h)));
  const rw=Math.max(1,Math.round(w*scale)),rh=Math.max(1,Math.round(h*scale));
  if(canvas.width!==rw||canvas.height!==rh){canvas.width=rw;canvas.height=rh;}
  gl.viewport(0,0,rw,rh);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.useProgram(program);gl.uniform4f(u.state,frame.scene,frame.form,frame.material,frame.atlas);
  gl.uniform4f(u.view,frame.camera,frame.zoom,frame.x,frame.y);gl.uniform1f(u.time,frame.time);gl.uniform1f(u.aspect,w/h);
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,index);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,3,gl.FLOAT,false,0,0);
  gl.drawElements(gl.TRIANGLES,mesh.indices.length,gl.UNSIGNED_SHORT,0);
  if(first){const error=gl.getError();if(error!==gl.NO_ERROR)throw new Error("WebGL draw error "+error);first=false;}
  canvas.dataset.scene=frame.scene.toFixed(3);canvas.dataset.material=frame.material.toFixed(3);canvas.dataset.form=frame.form.toFixed(3);canvas.dataset.atlas=frame.atlas.toFixed(3);canvas.dataset.x=frame.x.toFixed(3);canvas.dataset.time=frame.time.toFixed(3);canvas.dataset.vertices=String(mesh.vertices.length/3);canvas.dataset.triangles=String(mesh.indices.length/3);canvas.dataset.depth=String(gl.getParameter(gl.DEPTH_BITS));
  return true;
 },dispose(){gl.deleteBuffer(buffer);gl.deleteBuffer(index);gl.deleteProgram(program);}};
}
