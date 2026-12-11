"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, RotateCcw } from "lucide-react";
import LivingScene from "./LivingScene";
import { clampInput, materials, materialIndex, sceneIndex, scenes, works } from "./model";
import type { MaterialId, SceneId } from "./model";
import styles from "./canvas.module.css";

export default function LivingCanvas(){
  const [mode,setMode]=useState<SceneId>("forma");
  const [material,setMaterial]=useState<MaterialId>("mineral");
  const [gesture,setGesture]=useState({x:0,y:0});
  const scene=scenes[sceneIndex(mode)];
  const frame={scene:sceneIndex(mode),material:materialIndex(material),...gesture};
  return <div data-living-canvas className={styles.canvasRoot} data-mode={mode} data-material={material}>
    <section className={styles.shell} aria-label="Lienzo digital vivo">
      <header className={styles.topline}>
        <p><span className={styles.signal}/> PASCAL.DEV / LAB</p>
        <span>LIENZO 001 <span className={styles.divider}>/</span> EN EVOLUCIÓN</span>
      </header>
      <div className={styles.workspace}>
        <div className={styles.statement}>
          <span className={styles.eyebrow}>{scene.index} — {scene.note}</span>
          <h1>{scene.title}</h1>
          <p>{scene.description}</p>
          {mode==="forma"&&<button className={styles.next} onClick={()=>setMode("materia")}>Transformar la materia <ArrowDownRight size={20} aria-hidden="true"/></button>}
          {mode==="materia"&&<fieldset className={styles.materials}><legend>Acabado</legend>{materials.map(m=><button key={m.id} type="button" aria-pressed={material===m.id} onClick={()=>setMaterial(m.id)}><span style={{background:m.color}} aria-hidden="true"/>{m.name}</button>)}</fieldset>}
          {mode==="espacio"&&<div className={styles.works}><span className={styles.eyebrow}>PIEZAS Y ESTUDIOS</span>{works.map(w=><Link key={w.href} href={w.href}><span><strong>{w.title}</strong><small>{w.category}</small></span><ArrowUpRight size={21} aria-hidden="true"/></Link>)}</div>}
        </div>
        <div className={styles.visual} role="group" aria-label="Forma interactiva: usa las flechas para cambiar la orientación" tabIndex={0}
          onPointerMove={e=>{if(e.pointerType!=="mouse"&&e.buttons===0)return;const r=e.currentTarget.getBoundingClientRect();setGesture({x:clampInput((e.clientX-r.left)/r.width*2-1),y:clampInput(1-(e.clientY-r.top)/r.height*2)});}}
          onPointerDown={e=>{const r=e.currentTarget.getBoundingClientRect();setGesture({x:clampInput((e.clientX-r.left)/r.width*2-1),y:clampInput(1-(e.clientY-r.top)/r.height*2)});}}
          onKeyDown={e=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home"].includes(e.key))return;e.preventDefault();if(e.key==="Home")setGesture({x:0,y:0});else setGesture(g=>({x:clampInput(g.x+(e.key==="ArrowRight"?.15:e.key==="ArrowLeft"?-.15:0)),y:clampInput(g.y+(e.key==="ArrowUp"?.15:e.key==="ArrowDown"?-.15:0))}));}}>
          <span className={styles.axis} aria-hidden="true">+</span><span className={styles.axisEnd} aria-hidden="true">+</span>
          <LivingScene frame={frame}/>
          <div className={styles.visualHint}>Explora con el cursor, el tacto o las flechas.</div>
        </div>
      </div>
      <div className={styles.dock} id="experimentos">
        <nav aria-label="Estados del lienzo" className={styles.sceneNav}>{scenes.map(s=><button key={s.id} aria-pressed={mode===s.id} onClick={()=>setMode(s.id)}><span>{s.index}</span>{s.name}<span className={styles.indicator}/></button>)}</nav>
        <button className={styles.reset} onClick={()=>{setMode("forma");setMaterial("mineral");setGesture({x:0,y:0});}} aria-label="Restablecer lienzo"><RotateCcw aria-hidden="true" size={17}/><span>Restablecer</span></button>
      </div>
    </section>
    <footer className={styles.annotation}>
      <p>Un espacio para explorar cómo las aplicaciones pueden sentirse, transformarse y expresar una identidad propia.</p>
      <Link href="/archivo/indice">Índice de investigaciones anteriores <ArrowUpRight size={16} aria-hidden="true"/></Link>
    </footer>
  </div>;
}
