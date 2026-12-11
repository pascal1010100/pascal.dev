"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, Bookmark, Check, Download, Pause, Play, Pencil, RotateCcw, X } from "lucide-react";
import LivingScene from "./LivingScene";
import { motion, MotionConfig } from "framer-motion";
import { layoutSpring } from "./motion";
import { cameraFor, chapterFromHash, chapterDescriptions } from "./spatial";
import { clampInput, compositions, forms, formIndex, initialState, materials, materialIndex, parseVariations, sceneIndex, scenes, storageKey } from "./model";
import type { CanvasState, SceneId, Variation } from "./model";
import styles from "./canvas.module.css";

export default function LivingCanvas() {
  // Identical SSR / first client render, then subscribe to system preference.
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query=window.matchMedia("(prefers-reduced-motion: reduce)");
    const update=()=>setReduced(query.matches);
    update();query.addEventListener("change",update);
    return ()=>query.removeEventListener("change",update);
  },[]);
  const [ambient, setAmbient] = useState(true);
  const [state, setState] = useState<CanvasState>(initialState);
  const [variations, setVariations] = useState<Variation[]>([]);
  const [storageReady, setStorageReady] = useState(false);
  const [storageOk, setStorageOk] = useState(true);
  const [panel, setPanel] = useState<"edit" | "saved" | null>(null);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const panelTrigger = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    try { setVariations(parseVariations(JSON.parse(localStorage.getItem(storageKey) || "[]"))); }
    catch { setStorageOk(false); }
    setStorageReady(true);
  }, []);
  useEffect(() => {
    if (panel && !dialog.current?.open) dialog.current?.showModal();
    if (!panel && dialog.current?.open) dialog.current.close();
  }, [panel]);

  const patch = (value: Partial<CanvasState>) => setState(previous => ({ ...previous, ...value }));
  useEffect(() => {
    const sync=()=>setState(previous=>({...previous,mode:chapterFromHash(window.location.hash)}));
    sync();window.addEventListener("popstate",sync);window.addEventListener("hashchange",sync);
    return ()=>{window.removeEventListener("popstate",sync);window.removeEventListener("hashchange",sync);};
  },[]);
  const navigate=(mode:SceneId)=>{
    if(window.location.hash!=="#"+mode)window.history.pushState(null,"","#"+mode);
  };
  const select = (mode: SceneId) => { navigate(mode);patch({ mode }); setMessage(""); };
  const scene = scenes[sceneIndex(state.mode)];
  const layoutKey = state.mode + "/" + state.composition;
  const animate = ambient && !reduced;
  const frame = { scene: sceneIndex(state.mode), material: materialIndex(state.material), form: formIndex(state.form), ...cameraFor(state.mode,state.composition), x: state.x, y: state.y };

  function store(next: Variation[]) {
    setVariations(next);
    try { localStorage.setItem(storageKey, JSON.stringify(next)); setStorageOk(true); return true; }
    catch { setStorageOk(false); return false; }
  }
  function save() {
    if (!storageReady) return;
    if (variations.length >= 24) { setMessage("Elimina una variación antes de guardar otra."); return; }
    const variation = { id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()), name: name.trim().slice(0, 48) || "Variación " + (variations.length + 1), state: { ...state } };
    const persisted = store([variation, ...variations]);
    setName(""); setMessage(persisted ? "Variación guardada en este dispositivo." : "Variación disponible en esta sesión; no se pudo guardar localmente.");
  }
  function exportState() {
    const blob = new Blob([JSON.stringify({ version: 2, ...state }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url; link.download = "pascal-canvas.json"; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMessage("Configuración JSON exportada.");
  }
  function closePanel() { setPanel(null); panelTrigger.current?.focus(); }
  function openPanel(kind: "edit" | "saved", trigger: HTMLButtonElement) { panelTrigger.current = trigger; setMessage(""); setPanel(kind); }

  function point(clientX: number, clientY: number, element: HTMLDivElement) {
    const r = element.getBoundingClientRect();
    if (!r.width || !r.height) return;
    patch({ x: clampInput((clientX-r.left)/r.width*2-1), y: clampInput(1-(clientY-r.top)/r.height*2) });
  }

  return <MotionConfig reducedMotion="user"><div data-living-canvas data-motion={animate?"live":"still"} className={styles.canvasRoot} data-mode={state.mode} data-material={state.material} data-composition={state.composition} data-form={state.form}>
    <section className={styles.shell} aria-label="Laboratorio de aplicaciones inmersivas Pascal.dev">
      <header className={styles.topline}>
        <div className={styles.brand}><span className={styles.signal}/><span>Pascal<span className={styles.brandDot}>.</span>dev</span><span className={styles.brandSub}> / LAB</span></div>
        <div className={styles.headerActions}><span className={styles.edition}>EXPERIENCIA 001</span><button type="button" className={styles.motionButton} disabled={!!reduced} aria-label={animate?"Pausar movimiento":"Activar movimiento"} title={reduced?"Movimiento reducido por el sistema":undefined} onClick={()=>setAmbient(v=>!v)}>{animate?<Pause size={16}/>:<Play size={16}/>}<span>{animate?"En movimiento":"En reposo"}</span></button><button type="button" onClick={e=>openPanel("saved",e.currentTarget)} className={styles.libraryButton}><Bookmark size={16} aria-hidden="true"/> Variaciones <span>{variations.length.toString().padStart(2,"0")}</span></button></div>
      </header>
      <div className={styles.workspace} data-spatial-stage>
        <div className={styles.stageIndex} aria-hidden="true">{scene.index}<span>/ 03</span></div>
        <motion.div className={styles.statement} layout={animate?"position":false} layoutDependency={layoutKey} transition={{layout:layoutSpring}}>
          <motion.span key={scene.index} className={styles.eyebrow} initial={animate?{opacity:0,y:7}:false} animate={{opacity:1,y:0}} transition={{duration:.3}}>{scene.index} — {scene.note}</motion.span>
          <motion.h1 key={state.mode} initial={animate?{opacity:0,y:26}:false} animate={{opacity:1,y:0}} transition={{duration:.55,ease:[.22,1,.36,1]}}>{state.mode==="espacio"?state.title||initialState.title:scene.title}</motion.h1>
          <motion.p key={state.mode+"-description"} initial={animate?{opacity:0,y:12}:false} animate={{opacity:1,y:0}} transition={{duration:.45,delay:animate ? .06 : 0,ease:[.22,1,.36,1]}}>{state.mode==="espacio"?state.description||initialState.description:scene.description}</motion.p>
          {state.mode==="forma"&&<div className={styles.formControls}>
            <fieldset className={styles.materials}><legend>Geometría</legend>{forms.map((f,i)=><button key={f.id} type="button" aria-pressed={state.form===f.id} onClick={()=>patch({form:f.id})}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">{i===0?<path d="M12 3C18 1 23 10 19 16S6 24 4 15 6 4 12 3ZM12 8C8 8 8 15 12 16S17 10 12 8Z"/>:i===1?<path d="M12 3C19 0 23 9 19 13C23 20 14 23 10 19C3 23 0 14 5 10C2 3 8 1 12 3Z"/>:<path d="M2 12C4 3 18 2 22 10C24 18 8 22 2 12ZM7 12C8 7 17 7 17 12S10 17 7 12Z"/>}</svg>{f.name}</button>)}</fieldset>
            <span className={styles.materialCharacter} aria-live="polite">{forms[formIndex(state.form)].description}</span>
            <button className={styles.next} onClick={()=>select("materia")}>Transformar la materia <ArrowDownRight size={20} aria-hidden="true"/></button>
          </div>}
          {state.mode==="materia"&&<fieldset className={styles.materials}><legend>Superficie óptica</legend>{materials.map(m=><button key={m.id} type="button" aria-pressed={state.material===m.id} onClick={()=>patch({material:m.id})}><span style={{background:m.color}} aria-hidden="true"/>{m.name}</button>)}<span className={styles.materialCharacter} aria-live="polite">{materials[materialIndex(state.material)].character}</span></fieldset>}
          {state.mode==="espacio"&&<div className={styles.compositionControls}><fieldset className={styles.materials}><legend>Composición</legend>{compositions.map(c=><button key={c.id} type="button" aria-pressed={state.composition===c.id} onClick={()=>patch({composition:c.id})}>{c.name}</button>)}</fieldset><button type="button" className={styles.next} onClick={e=>openPanel("edit",e.currentTarget)}><Pencil size={16} aria-hidden="true"/> Editar contenido</button></div>}
        </motion.div>
        <div className={styles.visual} role="group" aria-label="Escultura interactiva; usa las flechas para orientar" tabIndex={0}
          onPointerMove={e=>{if(e.pointerType!=="mouse"&&e.buttons===0)return;point(e.clientX,e.clientY,e.currentTarget);}}
          onPointerDown={e=>{if(e.isPrimary)point(e.clientX,e.clientY,e.currentTarget);}}
          onKeyDown={e=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home"].includes(e.key))return;e.preventDefault();if(e.key==="Home")patch({x:0,y:0});else setState(g=>({...g,x:clampInput(g.x+(e.key==="ArrowRight"?.15:e.key==="ArrowLeft"?-.15:0)),y:clampInput(g.y+(e.key==="ArrowUp"?.15:e.key==="ArrowDown"?-.15:0))}));}}>
          <span className={styles.axis} aria-hidden="true">+</span><span className={styles.axisEnd} aria-hidden="true">+</span>
          <LivingScene frame={frame} ambient={ambient&&!panel}/>
          <div className={styles.visualHint}>Cursor · tacto · flechas</div>
        </div>
      </div>
      <div className={styles.dock}>
        <nav aria-label="Capítulos del lienzo" className={styles.sceneNav}>{scenes.map(s=><button key={s.id} aria-pressed={state.mode===s.id} onClick={()=>select(s.id)}><span>{s.index}</span><span className={styles.chapterText}>{s.name}<small>{chapterDescriptions[s.id]}</small></span>{state.mode===s.id&&<motion.span className={styles.indicator} layoutId={animate?"active-scene":undefined} transition={layoutSpring}/>}</button>)}</nav>
        <button className={styles.reset} onClick={()=>{navigate("forma");setState(initialState);setMessage("");}} aria-label="Restablecer lienzo"><RotateCcw aria-hidden="true" size={17}/><span>Restablecer</span></button>
      </div>
      <div className={styles.bottomline}><span>LABORATORIO DE APLICACIONES INMERSIVAS</span><span>007 — ARQUITECTURA ESPACIAL</span></div>
    </section>
    <dialog className={styles.dialog} ref={dialog} aria-labelledby="panel-title" onCancel={e=>{e.preventDefault();closePanel();}} onClose={()=>{setPanel(null);panelTrigger.current?.focus();}} onClick={e=>{if(e.target===e.currentTarget)closePanel();}}>
      <div className={styles.panelInner}>
        <header className={styles.panelHeader}><div><span className={styles.eyebrow}>LIENZO / {panel==="edit"?"COMPOSICIÓN":"VARIACIONES"}</span><h2 id="panel-title">{panel==="edit"?"Tu contenido":"Tu colección"}</h2></div><button type="button" aria-label="Cerrar" onClick={closePanel}><X size={22}/></button></header>
        {panel==="edit"?<div className={styles.fields}>
          <p>Prueba la misma identidad visual con contenido real de una aplicación. Los cambios se reflejan en el lienzo.</p>
          <label>Título <input value={state.title} maxLength={80} onChange={e=>patch({title:e.target.value})}/></label>
          <label>Descripción <textarea value={state.description} maxLength={240} rows={4} onChange={e=>patch({description:e.target.value})}/></label>
          <button className={styles.primaryButton} onClick={closePanel}><Check size={17} aria-hidden="true"/> Ver composición</button>
        </div>:<div className={styles.fields}>
          <p>Conserva tus combinaciones de forma, material, gesto y composición. Se guardan en este navegador, sin cuenta ni servidor.</p>
          <label>Nombre de la variación <input placeholder="Ej. Mineral / estudio 01" value={name} maxLength={48} onChange={e=>setName(e.target.value)} /></label>
          <button type="button" className={styles.primaryButton} onClick={save} disabled={!storageReady||variations.length>=24}><Bookmark size={17} aria-hidden="true"/> Guardar estado actual</button>
          <button type="button" className={styles.secondaryButton} onClick={exportState}><Download size={17} aria-hidden="true"/> Exportar configuración JSON</button>
          {!storageOk&&<p>El almacenamiento local no está disponible. Las variaciones de esta sesión pueden perderse al cerrar.</p>}
          {variations.length===0?<p className={styles.empty}>Aún no hay variaciones guardadas.</p>:<ul className={styles.savedList}>{variations.map(v=><li key={v.id}><button type="button" className={styles.restore} onClick={()=>{navigate(v.state.mode);setState({...v.state});closePanel();}}><strong>{v.name}</strong><small>{v.state.form} · {v.state.material} · {v.state.composition}</small></button><button type="button" className={styles.delete} aria-label={"Eliminar "+v.name} onClick={()=>{store(variations.filter(item=>item.id!==v.id));setMessage("Variación eliminada.");}}><X size={17}/></button></li>)}</ul>}
        </div>}
        <p className={styles.panelMessage} role="status">{message}</p>
      </div>
    </dialog>
  </div></MotionConfig>;
}
