"use client";
import {useEffect,useLayoutEffect,useRef,useState} from "react";
import {createMotion,stepMotion,isSettled,springStep} from "../canvas/motion";
import type {MotionTarget} from "../canvas/motion";
import {createFiberRenderer} from "./fiberRenderer";
import LivingScene from "../canvas/LivingScene";
import styles from "./organism.module.css";
type Props={frame:MotionTarget;ambient:boolean;atlas:boolean};
const paths=Array.from({length:64},(_,i)=>{
 const s=i/63,sy=150+280*s;
 return "M -140 "+sy+" C 105 "+(80+400*s)+" 260 "+(480-390*s)+" 480 "+(290+90*s)+" S 800 "+(40+470*s)+" 1140 "+(170+320*s);
});
export default function FiberScene({frame,ambient,atlas}:Props){
 const canvas=useRef<HTMLCanvasElement>(null),latest=useRef({frame,ambient,atlas}),request=useRef(()=>{});
 const [ready,setReady]=useState(false),[generation,setGeneration]=useState(0),[failure,setFailure]=useState<string|null>(null);
 useLayoutEffect(()=>{latest.current={frame,ambient,atlas};request.current();},[frame,ambient,atlas]);
 useEffect(()=>{
  const el=canvas.current;if(!el)return;
  let renderer:ReturnType<typeof createFiberRenderer>=null,alive=true,visible=true,lost=false,raf=0,last=0,time=0,painted=false;
  let current=createMotion(latest.current.frame),memory={value:latest.current.atlas?1:0,velocity:0};
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
  setReady(false);setFailure(null);
  el.dataset.phase="initializing";
  function fail(reason:string){el!.dataset.phase="failed";el!.dataset.error=reason;console.error("Organism renderer:",reason);renderer?.dispose();renderer=null;setReady(false);setFailure(reason);stop();}
  try{renderer=createFiberRenderer(el);if(!renderer)throw new Error("Renderer allocation failed");el.dataset.phase="initialized";}catch(error){fail(error instanceof Error?error.message:String(error));}
  function stop(){cancelAnimationFrame(raf);raf=0;last=0;}
  function queue(){if(alive&&renderer&&!lost&&!document.hidden&&visible&&!raf)raf=requestAnimationFrame(draw);}
  function draw(now:number){
   raf=0;if(!alive||!renderer||lost||document.hidden||!visible)return;
   const next=latest.current,animate=next.ambient&&!reduced.matches;
   if(animate&&last&&now-last<25){queue();return;}
   if(!el!.clientWidth||!el!.clientHeight){last=0;return;}
   const dt=last?Math.min(.1,(now-last)/1000):1/60;last=now;
   current=stepMotion(current,next.frame,dt,!animate);
   const goal=next.atlas?1:0;memory=animate?springStep(memory,goal,dt,8):{value:goal,velocity:0};
   if(animate)time+=dt;
   try{
    const ok=renderer.draw({scene:current.scene.value,material:current.material.value,form:current.form.value,camera:current.camera.value,zoom:current.zoom.value,x:current.x.value,y:current.y.value,atlas:memory.value,time:reduced.matches?0:time,quality:animate?.72:1});
    if(ok&&!painted){painted=true;el!.dataset.phase="rendered";setReady(true);}
   }catch(error){fail(error instanceof Error?error.message:String(error));return;}
   if(animate||!isSettled(current,next.frame)||memory.value!==goal)queue();else last=0;
  }
  request.current=queue;
  const resize=new ResizeObserver(queue);resize.observe(el);
  const intersection=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)queue();else stop();});intersection.observe(el);
  const visibility=()=>document.hidden?stop():queue(),onLost=(e:Event)=>{e.preventDefault();lost=true;fail("WebGL context lost");},onRestore=()=>setGeneration(g=>g+1);
  reduced.addEventListener("change",queue);document.addEventListener("visibilitychange",visibility);el.addEventListener("webglcontextlost",onLost);el.addEventListener("webglcontextrestored",onRestore);queue();
  return()=>{alive=false;stop();request.current=()=>{};resize.disconnect();intersection.disconnect();reduced.removeEventListener("change",queue);document.removeEventListener("visibilitychange",visibility);el.removeEventListener("webglcontextlost",onLost);el.removeEventListener("webglcontextrestored",onRestore);renderer?.dispose();};
 },[generation]);
 return <div className={styles.field} data-fiber-stage data-render-status={failure?"fallback":ready?"rendered":"loading"}>
  {!ready&&!failure&&<svg viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice" className={styles.fallback} aria-hidden="true">{paths.map((p,i)=><path key={i} d={p} fill="none" stroke="currentColor" opacity={.09+i*.002} strokeWidth=".85"/>)}</svg>}
  <canvas ref={canvas} data-fiber-canvas data-ready={ready} aria-hidden="true"/>
  {failure&&<><LivingScene frame={frame} ambient={ambient}/><span className={styles.recovery} role="status">Vista 3D anterior · escena experimental no disponible</span></>}
 </div>;
}
