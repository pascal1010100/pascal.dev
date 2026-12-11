"use client";
import { useEffect, useRef, useState } from "react";
import FoldPrint from "../laboratorio/FoldPrint";
import { createRenderer } from "./renderer";
import type { Renderer, SceneFrame } from "./renderer";
import styles from "./canvas.module.css";

export default function LivingScene({frame}: {frame: SceneFrame}) {
  const canvas=useRef<HTMLCanvasElement>(null);
  const target=useRef(frame);
  const request=useRef<()=>void>(()=>{});
  const [ready,setReady]=useState(false);
  const [generation,setGeneration]=useState(0);
  useEffect(()=>{target.current=frame;request.current();},[frame]);
  useEffect(()=>{
    const el=canvas.current;
    if(!el)return;
    let renderer:Renderer|null=null;
    let raf=0,active=true,visible=true,lost=false;
    let current={...target.current};
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
    const stop=()=>{cancelAnimationFrame(raf);raf=0;};
    const draw=()=>{
      raf=0;
      if(!active||!visible||lost||document.hidden||!renderer)return;
      const next=target.current;
      const d=Math.max(Math.abs(next.scene-current.scene),Math.abs(next.material-current.material),Math.abs(next.x-current.x),Math.abs(next.y-current.y));
      const snap=reduced.matches||d<.003;
      const f=snap?1:.22;
      current={scene:current.scene+(next.scene-current.scene)*f,material:current.material+(next.material-current.material)*f,x:current.x+(next.x-current.x)*f,y:current.y+(next.y-current.y)*f};
      try {setReady(renderer.draw(current));} catch {setReady(false);stop();return;}
      if(!snap)raf=requestAnimationFrame(draw);
    };
    const queue=()=>{if(active&&visible&&!lost&&!document.hidden&&!raf)raf=requestAnimationFrame(draw);};
    request.current=queue;
    try{renderer=createRenderer(el);}catch{renderer=null;}
    const resize=typeof ResizeObserver!=="undefined"?new ResizeObserver(queue):null;
    resize?.observe(el);
    const intersection=typeof IntersectionObserver!=="undefined"?new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)queue();else stop();}):null;
    intersection?.observe(el);
    const visibility=()=>{if(document.hidden)stop();else queue();};
    const onLost=(e:Event)=>{e.preventDefault();lost=true;stop();setReady(false);};
    const onRestore=()=>setGeneration(g=>g+1);
    window.addEventListener("resize",queue);
    document.addEventListener("visibilitychange",visibility);
    reduced.addEventListener("change",queue);
    el.addEventListener("webglcontextlost",onLost);
    el.addEventListener("webglcontextrestored",onRestore);
    if(renderer)queue();
    return()=>{
      active=false;stop();request.current=()=>{};
      resize?.disconnect();intersection?.disconnect();
      window.removeEventListener("resize",queue);
      document.removeEventListener("visibilitychange",visibility);
      reduced.removeEventListener("change",queue);
      el.removeEventListener("webglcontextlost",onLost);
      el.removeEventListener("webglcontextrestored",onRestore);
      renderer?.dispose();
    };
  },[generation]);
  return <div className={styles.sceneSurface}>
    <div aria-hidden="true" className={styles.halo}/>
    <div className={styles.fallback} aria-hidden="true" hidden={ready}><FoldPrint/></div>
    <canvas ref={canvas} aria-hidden="true" data-ready={ready}/>
    <span className={styles.renderLabel}>{ready?"Forma procedural · WebGL":"Vista vectorial · alternativa"}</span>
  </div>;
}
