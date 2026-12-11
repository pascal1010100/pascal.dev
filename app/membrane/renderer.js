import * as THREE from "three/webgpu";
import {uniform,positionLocal,sin} from "three/tsl";
import {membranePoint,finishes,limitTension} from "./geometry";

export async function createMembrane(canvas,forceWebGL=false){
 const renderer=new THREE.WebGPURenderer({canvas,alpha:false,antialias:true,forceWebGL});
 let dead=false;
 const resources=[];
 const keep=x=>{resources.push(x);return x;};
 const dispose=()=>{if(dead)return;dead=true;for(const item of resources.reverse())item.dispose();renderer.dispose();};
 try{
 await renderer.init();
 renderer.setPixelRatio(1);
 renderer.toneMapping=THREE.ACESFilmicToneMapping;
 renderer.toneMappingExposure=1.1;
 const scene=new THREE.Scene();
 scene.background=new THREE.Color(0x0a101b);
 const camera=new THREE.PerspectiveCamera(38,1,.1,60);
 camera.position.set(0,0,6.8);
 // An authored procedural environment, not a remote HDR dependency.
 const env=document.createElement("canvas");env.width=512;env.height=256;
 const ctx=env.getContext("2d");
 ctx.fillStyle="#182437";ctx.fillRect(0,0,512,256);
 for(const [x,y,w,h,c] of [[38,35,80,140,"#edfaff"],[280,15,52,185,"#a3c3ff"],[420,90,34,120,"#df91b1"],[155,180,130,30,"#768a9d"]]){
  ctx.fillStyle=c;ctx.fillRect(x,y,w,h);
 }
 const texture=keep(new THREE.CanvasTexture(env));texture.mapping=THREE.EquirectangularReflectionMapping;texture.colorSpace=THREE.SRGBColorSpace;
 scene.environment=texture;scene.environmentIntensity=1.6;
 const light=new THREE.DirectionalLight(0xddeaff,3.5);light.position.set(-3,4,5);scene.add(light);
 const rim=new THREE.DirectionalLight(0xe8a6d7,2);rim.position.set(4,-2,-3);scene.add(rim);
 const root=new THREE.Group();scene.add(root);
 const segments=128,sides=40,geometry=keep(new THREE.BufferGeometry());
 const vertices=new Float32Array((segments+1)*(sides+1)*3);
 const indices=[];
 for(let i=0;i<segments;i++)for(let j=0;j<sides;j++){
 const a=i*(sides+1)+j,b=a+sides+1;
 indices.push(a,b,a+1,b,b+1,a+1);
 }
 geometry.setIndex(indices);geometry.setAttribute("position",new THREE.BufferAttribute(vertices,3));
 function shape(t){
 for(let i=0;i<=segments;i++)for(let j=0;j<=sides;j++){
  const p=membranePoint(i/segments,j/sides,t);vertices.set(p,(i*(sides+1)+j)*3);
 }
 geometry.attributes.position.needsUpdate=true;geometry.computeVertexNormals();geometry.computeBoundingSphere();
 }
 shape(0);
 const phase=uniform(0),roughness=uniform(.12);
 const material=keep(new THREE.MeshPhysicalNodeMaterial({color:0xc9f4f5,metalness:0,roughness:.12,transmission:.94,ior:1.46,thickness:.7,iridescence:.35,clearcoat:1,clearcoatRoughness:.1,side:THREE.DoubleSide,attenuationColor:new THREE.Color(0x9ad4df),attenuationDistance:3}));
 // The TSL node modulates roughness across the surface and over time.
 material.roughnessNode=roughness.add(sin(positionLocal.x.mul(12).add(positionLocal.z.mul(8)).add(phase)).mul(.035));
 const mesh=new THREE.Mesh(geometry,material);root.add(mesh);
 // Real opaque objects behind the glass provide visible transmission detail.
 const lines=keep(new THREE.BufferGeometry());const points=[];
 for(let i=-14;i<=14;i++){const x=i*.24;points.push(x,-2.4,-1.9,x,2.4,-1.9);}
 lines.setAttribute("position",new THREE.Float32BufferAttribute(points,3));
 const lineMaterial=keep(new THREE.LineBasicMaterial({color:0x5b7594,transparent:true,opacity:.42}));
 const grid=new THREE.LineSegments(lines,lineMaterial);grid.rotation.z=-.32;scene.add(grid);
 const barGeo=keep(new THREE.PlaneGeometry(.11,5.5));
 for(let i=0;i<5;i++){const barMat=keep(new THREE.MeshBasicMaterial({color:[0x426a90,0x9dd9e3,0x586bb4,0xbc8dc3,0x537e9b][i]}));const bar=new THREE.Mesh(barGeo,barMat);bar.position.set((i-2)*.77,0,-2);bar.rotation.z=-.32;scene.add(bar);}
 let width=0,height=0,lastT=-1,lastFinish="";
 return {backend:renderer.backend.isWebGPUBackend?"WebGPU":"WebGL 2",draw(frame){
  if(dead)return false;
  const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return false;
  const scale=Math.min(window.devicePixelRatio||1,1.4,Math.sqrt((w<650?280000:720000)/(w*h)));
  const rw=Math.max(1,Math.round(w*scale)),rh=Math.max(1,Math.round(h*scale));
  if(rw!==width||rh!==height){width=rw;height=rh;renderer.setSize(rw,rh,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
  const t=limitTension(frame.tension);
  if(Math.abs(lastT-t)>.001){shape(t);lastT=t;}
  const finish=finishes.find(f=>f.id===frame.finish)||finishes[0];
  if(lastFinish!==finish.id){material.color.setHex(finish.color);roughness.value=finish.roughness;material.transmission=finish.transmission;material.ior=finish.ior;material.iridescence=finish.iridescence;material.thickness=finish.thickness;lastFinish=finish.id;}
  phase.value=frame.time*.7;
  root.rotation.set(.22+frame.y*.6+Math.sin(frame.time*.32)*.10,-.37+frame.x*.75+Math.sin(frame.time*.24)*.18,-.19+Math.sin(frame.time*.2)*.07);
  root.position.x=camera.aspect>1.4?Math.min(1.05,camera.aspect*.53):0;
  camera.position.z=camera.aspect<.8?8.8:6.8;
  renderer.render(scene,camera);
  canvas.dataset.finish=finish.id;canvas.dataset.tension=t.toFixed(3);canvas.dataset.frame=String(frame.time);return true;
 },dispose};
 }catch(error){dispose();throw error;}
}
