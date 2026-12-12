"use client";
import {useState} from "react";
import Link from "next/link";
import LivingScene from "../canvas/LivingScene";
import styles from "./study.module.css";
export default function Study(){
 const [form,setForm]=useState(0),[material,setMaterial]=useState(0),[ambient,setAmbient]=useState(false),[gesture,setGesture]=useState({x:0,y:0});
 const frame={scene:0,material,form,camera:.5,zoom:1.05,...gesture};
 return <main className={styles.root}><header><Link href="/">← Volver al lienzo</Link><span>ESTUDIO AISLADO / SUPERFICIE</span></header>
 <div className={styles.stage} tabIndex={0} role="group" aria-label="Estudio tridimensional; flechas para orientar"
 onPointerMove={e=>{if(e.pointerType!=="mouse"&&!e.buttons)return;const r=e.currentTarget.getBoundingClientRect();setGesture({x:Math.max(-1,Math.min(1,(e.clientX-r.left)/r.width*2-1)),y:Math.max(-1,Math.min(1,1-(e.clientY-r.top)/r.height*2))});}}
 onKeyDown={e=>{if(!["ArrowRight","ArrowLeft","ArrowUp","ArrowDown","Home"].includes(e.key))return;e.preventDefault();setGesture(g=>e.key==="Home"?{x:0,y:0}:{x:Math.max(-1,Math.min(1,g.x+(e.key==="ArrowRight"?.15:e.key==="ArrowLeft"?-.15:0))),y:Math.max(-1,Math.min(1,g.y+(e.key==="ArrowUp"?.15:e.key==="ArrowDown"?-.15:0)))});}}>
 <LivingScene frame={frame} ambient={ambient} study/>
 </div><footer><fieldset><legend>Forma</legend>{["Pliegue","Núcleo","Membrana"].map((name,i)=><button key={name} aria-pressed={form===i} onClick={()=>setForm(i)}>{name}</button>)}</fieldset>
 <fieldset><legend>Materia</legend>{["Mineral","Cobre","Perla"].map((name,i)=><button key={name} aria-pressed={material===i} onClick={()=>setMaterial(i)}>{name}</button>)}</fieldset><button aria-pressed={ambient} onClick={()=>setAmbient(v=>!v)}>{ambient?"Pausar":"Movimiento"}</button></footer></main>;
}
