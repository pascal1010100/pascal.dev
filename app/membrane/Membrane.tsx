"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import {ArrowUpRight,Pause,Play,RotateCcw} from "lucide-react";
import {finishes} from "./geometry";
import styles from "./membrane.module.css";

type Frame={x:number;y:number;tension:number;finish:string;time:number};
export default function Membrane(){
 const host=useRef<HTMLDivElement>(null);
 const target=useRef<Frame>({x:0,y:0,tension:.3,finish:"glacier",time:0});
 const invalidate=useRef(()=>{});
 const [finish,setFinish]=useState("glacier"),[tension,setTension]=useState(.3),[paused,setPaused]=useState(false),[reduced,setReduced]=useState(false);
 const [backend,setBackend]=useState("Preparando escena");
 const motion=useRef(true);
 useEffect(()=>{target.current={...target.current,finish,tension};invalidate.current();},[finish,tension]);
 useEffect(()=>{motion.current=!paused&&!reduced;invalidate.current();},[paused,reduced]);
 useEffect(()=>{
 if(!host.current)return;
 const el:HTMLDivElement=host.current;
 let active=true,raf=0,previous=0,visible=true,engine:Awaited<ReturnType<typeof import("./renderer")["createMembrane"]>>|null=null;
 let canvas:HTMLCanvasElement|null=null;
 const mq=window.matchMedia("(prefers-reduced-motion: reduce)");
 const update=()=>{setReduced(mq.matches);if(mq.matches)motion.current=false;queue();};
 const stop=()=>{cancelAnimationFrame(raf);raf=0;previous=0;};
 let current={x:0,y:0,tension:.3},time=0;
 function draw(now:number){
  raf=0;if(!active||!engine||!visible||document.hidden)return;
  const dt=previous?Math.min(.08,(now-previous)/1000):1/60;previous=now;
  const next=target.current,instant=mq.matches||!motion.current;
  const f=instant?1:1-Math.exp(-9*dt);
  current={x:current.x+(next.x-current.x)*f,y:current.y+(next.y-current.y)*f,tension:current.tension+(next.tension-current.tension)*f};
  if(!instant)time+=dt;
  try{if(engine.draw({...next,...current,time:mq.matches?0:time}))canvas?.setAttribute("data-ready","true");}
  catch{engine.dispose();engine=null;canvas?.remove();setBackend("Alternativa vectorial");return;}
  if(!instant)queue();else previous=0;
 }
 function queue(){if(active&&engine&&visible&&!document.hidden&&!raf)raf=requestAnimationFrame(draw);}
 invalidate.current=queue;update();mq.addEventListener("change",update);
 const resize=new ResizeObserver(queue);resize.observe(el);
 const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)queue();else stop();});observer.observe(el);
 const visibility=()=>document.hidden?stop():queue();document.addEventListener("visibilitychange",visibility);
 async function start(){
 try{
 const {createMembrane}=await import("./renderer");if(!active)return;
 for(const force of [false,true]){
  const candidate=document.createElement("canvas");candidate.setAttribute("aria-hidden","true");candidate.dataset.membrane="";el.appendChild(candidate);
  try{const instance=await createMembrane(candidate,force);if(!active){instance.dispose();candidate.remove();return;}engine=instance;canvas=candidate;setBackend(instance.backend);queue();return;}
  catch{candidate.remove();if(!active)return;}
 }
 }catch{}
 if(active)setBackend("Alternativa vectorial");
 }
 void start();
 return()=>{active=false;stop();resize.disconnect();observer.disconnect();mq.removeEventListener("change",update);document.removeEventListener("visibilitychange",visibility);engine?.dispose();canvas?.remove();invalidate.current=()=>{};};
 },[]);
 const orient=(x:number,y:number)=>{target.current={...target.current,x:Math.max(-1,Math.min(1,x)),y:Math.max(-1,Math.min(1,y))};invalidate.current();};
 return <section className={styles.root} data-membrane-experience data-backend={backend}>
 <header className={styles.header}><Link href="/" className={styles.brand}>Pascal<span>.</span>dev <small> / LAB</small></Link><Link href="/lienzo" className={styles.previous}>Lienzo anterior <ArrowUpRight size={15}/></Link></header>
 <div className={styles.stage}>
 <div className={styles.visual} ref={host} tabIndex={0} role="group" aria-label="Membrana interactiva; utiliza las flechas para orientarla"
 onPointerMove={e=>{if(e.pointerType!=="mouse"&&!e.buttons)return;const r=e.currentTarget.getBoundingClientRect();orient((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);}}
 onPointerDown={e=>{const r=e.currentTarget.getBoundingClientRect();orient((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);}}
 onKeyDown={e=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home"].includes(e.key))return;e.preventDefault();if(e.key==="Home")orient(0,0);else orient(target.current.x+(e.key==="ArrowRight"?.15:e.key==="ArrowLeft"?-.15:0),target.current.y+(e.key==="ArrowUp"?.15:e.key==="ArrowDown"?-.15:0));}}>
 <svg className={styles.fallback} viewBox="0 0 500 420" aria-hidden="true"><defs><linearGradient id="membrane-glass" x2="1" y2="1"><stop stopColor="#acf1fa" stopOpacity=".8"/><stop offset=".45" stopColor="#405675" stopOpacity=".25"/><stop offset=".75" stopColor="#c9b4f9" stopOpacity=".7"/><stop offset="1" stopColor="#83c9d9" stopOpacity=".3"/></linearGradient></defs><g fill="none" stroke="url(#membrane-glass)" strokeWidth="2">{Array.from({length:28},(_,i)=><ellipse key={i} cx="250" cy="210" rx={135-i*2.2} ry={82+i*1.7} transform={"rotate("+(i*6-40)+" 250 210)"}/>)}</g></svg>
 </div>
 <div className={styles.copy}><span className={styles.kicker}>011 / ÓPTICA DIGITAL</span><h1>La luz<br/>toma forma<span>.</span></h1><p>Una membrana viva. El espacio atraviesa su superficie, cambia con tu gesto y revela otra manera de entender la materia digital.</p><span className={styles.gesture}>Mueve el cursor o toca la escena.</span></div>
 </div>
 <div className={styles.tools}><fieldset><legend>Materia</legend>{finishes.map(f=><button key={f.id} aria-pressed={finish===f.id} onClick={()=>setFinish(f.id)}><i style={{background:"#"+f.color.toString(16).padStart(6,"0")}}/>{f.name}</button>)}</fieldset><label className={styles.slider}>Tensión <span>{Math.round(tension*100)}%</span><input type="range" min="0" max="1" step=".01" value={tension} onChange={e=>setTension(Number(e.target.value))}/></label><div className={styles.actions}><button disabled={reduced} onClick={()=>setPaused(v=>!v)} aria-label={paused?"Activar movimiento":"Pausar movimiento"}>{paused?<Play size={18}/>:<Pause size={18}/>}</button><button aria-label="Restablecer membrana" onClick={()=>{setFinish("glacier");setTension(.3);orient(0,0);}}><RotateCcw size={18}/></button></div></div>
 <footer className={styles.footer}><span>LABORATORIO DE APLICACIONES INMERSIVAS</span><span role="status">{backend} {backend.startsWith("Web")?" / THREE.JS + TSL":""}</span></footer>
 </section>;
}
