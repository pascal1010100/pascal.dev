"use client";
import {useEffect,useRef,useState} from "react";
import {createMotion,stepMotion,isSettled} from "./motion";
import type {MotionTarget} from "./motion";
import LivingScene from "./LivingScene";
import Atmosphere from "./Atmosphere";
import FoldPrint from "../laboratorio/FoldPrint";
import styles from "./canvas.module.css";

export default function OpticalScene({frame,ambient}:{frame:MotionTarget;ambient:boolean}){
 const host=useRef<HTMLDivElement>(null),target=useRef(frame),running=useRef(ambient),invalidate=useRef(()=>{});
 const [backend,setBackend]=useState("Preparando óptica");
 const [failed,setFailed]=useState(false);
 const [ready,setReady]=useState(false);
 useEffect(()=>{target.current=frame;running.current=ambient;invalidate.current();},[frame,ambient]);
 useEffect(()=>{
  if(!host.current)return;const el:HTMLDivElement=host.current;
  let active=true,visible=true,raf=0,last=0,clock=0,drawn=false,quality=.82,slow=0,fast=0;
  let engine:Awaited<ReturnType<typeof import("../membrane/renderer")["createMembrane"]>>|null=null;
  let canvas:HTMLCanvasElement|null=null;
  const mq=window.matchMedia("(prefers-reduced-motion: reduce)");
  let current=createMotion(target.current);
  function stop(){cancelAnimationFrame(raf);raf=0;last=0;}
  function fail(){stop();engine?.dispose();engine=null;canvas?.remove();if(active){setFailed(true);setReady(false);}}
  function queue(){if(active&&visible&&!document.hidden&&engine&&!raf)raf=requestAnimationFrame(draw);}
  function draw(now:number){
   raf=0;if(!active||!engine||!visible||document.hidden)return;
   const moving=running.current&&!mq.matches;
   if(moving&&last&&now-last<(quality<.65?31:15)){queue();return;}
   const interval=last?now-last:16.7;
   if(moving&&last){if(interval>45){slow++;fast=0;}else if(interval<23){fast++;slow=0;}else{slow=0;fast=0;}
    if(slow>=8){quality=Math.max(.52,quality-.1);slow=0;}
    if(fast>=120){quality=Math.min(.95,quality+.05);fast=0;}
   }
   const dt=last?Math.min(.1,(now-last)/1000):1/60;last=now;
   current=stepMotion(current,target.current,dt,!moving);
   if(moving)clock+=dt;
   const f={scene:current.scene.value,material:current.material.value,form:current.form.value,camera:current.camera.value,zoom:current.zoom.value,x:current.x.value,y:current.y.value,time:mq.matches?0:clock,finish:"glacier",tension:.32+.065*Math.sin(clock*.55),quality:moving?quality:1};
   try{if(engine.draw(f)){if(!drawn){drawn=true;canvas?.setAttribute("data-ready","true");setReady(true);}canvas?.setAttribute("data-quality",quality.toFixed(2));}}catch{fail();return;}
   if(moving||!isSettled(current,target.current))queue();else last=0;
  }
  invalidate.current=queue;
  const resize=new ResizeObserver(queue);resize.observe(el);
  const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)queue();else stop();});observer.observe(el);
  const visibility=()=>document.hidden?stop():queue();
  document.addEventListener("visibilitychange",visibility);mq.addEventListener("change",queue);
  async function start(){
   try{
    const {createMembrane}=await import("../membrane/renderer");
    for(const force of [false,true]){
     if(!active)return;
     const c=document.createElement("canvas");c.dataset.opticalCanvas="";c.setAttribute("aria-hidden","true");el.appendChild(c);
     try{const next=await createMembrane(c,force,true);if(!active){next.dispose();c.remove();return;}engine=next;canvas=c;c.addEventListener("webglcontextlost",fail,{once:true});setBackend(next.backend);queue();return;}
     catch{c.remove();}
    }
   }catch{}
   if(active)fail();
  }
  void start();
  return()=>{active=false;stop();resize.disconnect();observer.disconnect();document.removeEventListener("visibilitychange",visibility);mq.removeEventListener("change",queue);canvas?.removeEventListener("webglcontextlost",fail);engine?.dispose();canvas?.remove();invalidate.current=()=>{};};
 },[]);
 if(failed)return <LivingScene frame={frame} ambient={ambient}/>;
 return <div className={styles.sceneSurface} ref={host} data-optical-stage data-backend={backend}>
  <Atmosphere/>
  <div className={styles.fallback} aria-hidden="true" hidden={ready}><FoldPrint/></div>
  <span className={styles.renderLabel}>{ready?backend+" / ÓPTICA TSL":"PREPARANDO ESCENA ÓPTICA"}</span>
 </div>;
}
