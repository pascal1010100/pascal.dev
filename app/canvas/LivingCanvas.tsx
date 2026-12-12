"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, Bookmark, Check, Pause, Play, Pencil, RotateCcw, X } from "lucide-react";
import LivingScene from "./LivingScene";
import OpticalScene from "./OpticalScene";
import FiberScene from "../organism/FiberScene";
import organismStyles from "../organism/organism.module.css";
import Link from "next/link";
import KineticTitle from "./KineticTitle";
import { choreography } from "./artDirection";
import SpatialCollection from "./SpatialCollection";
import { collectionEntries, previewState } from "./collection";
import { motion, MotionConfig } from "framer-motion";
import { layoutSpring } from "./motion";
import { cameraFor, originCameraFor, chapterFromHash, chapterDescriptions } from "./spatial";
import { clampInput, compositions, forms, formIndex, initialState, materials, materialIndex, parseVariations, sceneIndex, scenes, storageKey } from "./model";
import type { CanvasState, SceneId, Variation } from "./model";
import styles from "./canvas.module.css";

export default function LivingCanvas({optical=false,origin=false,organism=false}:{optical?:boolean;origin?:boolean;organism?:boolean}) {
  // Identical SSR / first client render, then subscribe to system preference.
  const [reduced, setReduced] = useState(false);
  const [motionReady,setMotionReady]=useState(false);
  useEffect(() => {
    const query=window.matchMedia("(prefers-reduced-motion: reduce)");
    const update=()=>setReduced(query.matches);
    update();setMotionReady(true);query.addEventListener("change",update);
    return ()=>query.removeEventListener("change",update);
  },[]);
  const [ambient, setAmbient] = useState(true);
  const [state, setState] = useState<CanvasState>(initialState);
  const [variations, setVariations] = useState<Variation[]>([]);
  const [storageReady, setStorageReady] = useState(false);
  const [storageOk, setStorageOk] = useState(true);
  const [panel, setPanel] = useState<"edit" | null>(null);
  const [collectionOpen,setCollectionOpen]=useState(false);
  const [selected,setSelected]=useState<string|null>(null);
  const collectionTrigger=useRef<HTMLButtonElement>(null);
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
    const sync=()=>{setCollectionOpen(false);setSelected(null);setState(previous=>({...previous,mode:chapterFromHash(window.location.hash)}));};
    sync();window.addEventListener("popstate",sync);window.addEventListener("hashchange",sync);
    return ()=>{window.removeEventListener("popstate",sync);window.removeEventListener("hashchange",sync);};
  },[]);
  const navigate=(mode:SceneId)=>{
    if(window.location.hash!=="#"+mode)window.history.pushState(null,"","#"+mode);
  };
  const select = (mode: SceneId) => { setCollectionOpen(false);setSelected(null);navigate(mode);patch({ mode }); setMessage(""); };
  const scene = scenes[sceneIndex(state.mode)];
  const layoutKey = state.mode + "/" + state.composition;
  const animate = motionReady && ambient && !reduced;
  const entries=collectionEntries(variations);
  const displayed=collectionOpen?previewState(state,entries,selected):state;
  const frame = { scene: sceneIndex(displayed.mode), material: materialIndex(displayed.material), form: formIndex(displayed.form), ...(collectionOpen?{camera:.74,zoom:1.03}:(origin?originCameraFor:cameraFor)(state.mode,state.composition)), x: displayed.x, y: displayed.y };
  useEffect(()=>{if(collectionOpen)document.getElementById("collection-title")?.focus({preventScroll:true});},[collectionOpen]);
  function closeCollection(){setCollectionOpen(false);setSelected(null);collectionTrigger.current?.focus();}
  function applyComposition(){if(!selected)return;navigate(displayed.mode);setState({...displayed});closeCollection();}
  function toggleCollection(){if(collectionOpen)closeCollection();else{setSelected(null);setMessage("");setCollectionOpen(true);}}

  function store(next: Variation[]) {
    setVariations(next);
    try { localStorage.setItem(storageKey, JSON.stringify(next)); setStorageOk(true); return true; }
    catch { setStorageOk(false); return false; }
  }
  function save(name:string) {
    if (!storageReady) return;
    if (variations.length >= 24) { setMessage("Elimina una variación antes de guardar otra."); return; }
    const variation = { id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()), name: name.trim().slice(0, 48) || "Variación " + (variations.length + 1), state: { ...state } };
    const persisted = store([variation, ...variations]);
    setMessage(persisted ? "Variación guardada en este dispositivo." : "Variación disponible en esta sesión; no se pudo guardar localmente.");
  }
  function exportState() {
    const blob = new Blob([JSON.stringify({ version: 2, ...state }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url; link.download = "pascal-canvas.json"; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMessage("Configuración JSON exportada.");
  }
  async function exportHTML() {
    try {
      const {exportPortableComposition}=await import("./exportPortable");
      const blob=new Blob([exportPortableComposition(state)],{type:"text/html;charset=utf-8"});
      const url=URL.createObjectURL(blob),link=document.createElement("a");
      link.href=url;link.download="pascal-composicion.html";link.click();
      setTimeout(()=>URL.revokeObjectURL(url),1000);
      setMessage("Composición HTML exportada. Ábrela en tu navegador.");
    }catch{setMessage("No se pudo exportar la composición HTML.");}
  }
  function closePanel() { setPanel(null); panelTrigger.current?.focus(); }
  function openPanel(kind: "edit", trigger: HTMLButtonElement) { panelTrigger.current = trigger; setMessage(""); setPanel(kind); }

  function point(clientX: number, clientY: number, element: HTMLDivElement) {
    if(collectionOpen)return;
    const r = element.getBoundingClientRect();
    if (!r.width || !r.height) return;
    patch({ x: clampInput((clientX-r.left)/r.width*2-1), y: clampInput(1-(clientY-r.top)/r.height*2) });
  }

  const controls=(
          <motion.div key={state.mode+"-tools"} className={styles.toolRail} initial={animate?{opacity:0,y:10}:false} animate={{opacity:1,y:0}} transition={{duration:animate ? .45 : 0,delay:animate ? choreography.toolDelay : 0,ease:[.22,1,.36,1]}}>
          {state.mode==="forma"&&<div className={styles.formControls}>
            <fieldset className={styles.materials}><legend>Geometría</legend>{forms.map((f,i)=><button key={f.id} type="button" aria-pressed={state.form===f.id} onClick={()=>patch({form:f.id})}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">{i===0?<path d="M12 3C18 1 23 10 19 16S6 24 4 15 6 4 12 3ZM12 8C8 8 8 15 12 16S17 10 12 8Z"/>:i===1?<path d="M12 3C19 0 23 9 19 13C23 20 14 23 10 19C3 23 0 14 5 10C2 3 8 1 12 3Z"/>:<path d="M2 12C4 3 18 2 22 10C24 18 8 22 2 12ZM7 12C8 7 17 7 17 12S10 17 7 12Z"/>}</svg>{f.name}</button>)}</fieldset>
            <span className={styles.materialCharacter} aria-live="polite">{forms[formIndex(state.form)].description}</span>
            <button className={styles.next} onClick={()=>select("materia")}>Transformar la materia <ArrowDownRight size={20} aria-hidden="true"/></button>
          </div>}
          {state.mode==="materia"&&<fieldset className={styles.materials}><legend>Superficie óptica</legend>{materials.map(m=><button key={m.id} type="button" aria-pressed={state.material===m.id} onClick={()=>patch({material:m.id})}><span style={{background:m.color}} aria-hidden="true"/>{m.name}</button>)}<span className={styles.materialCharacter} aria-live="polite">{optical?["Vidrio mineral · transmisión fría","Ámbar cobrizo · transmisión cálida","Ópalo · iridiscencia angular"][materialIndex(state.material)]:materials[materialIndex(state.material)].character}</span></fieldset>}
          {state.mode==="espacio"&&<div className={styles.compositionControls}><fieldset className={styles.materials}><legend>Composición</legend>{compositions.map(c=><button key={c.id} type="button" aria-pressed={state.composition===c.id} onClick={()=>patch({composition:c.id})}>{c.name}</button>)}</fieldset><button type="button" className={styles.next} onClick={e=>openPanel("edit",e.currentTarget)}><Pencil size={16} aria-hidden="true"/> Editar contenido</button></div>}
          </motion.div>
  );
  return <MotionConfig reducedMotion="user"><div data-living-canvas data-engine={organism?"organism":origin?"origin":optical?"optical":"field"} data-motion={animate?"live":"still"} className={styles.canvasRoot+(organism?" "+organismStyles.root:"")} data-mode={state.mode} data-material={displayed.material} data-composition={state.composition} data-form={displayed.form} data-collection={collectionOpen?"open":"closed"}>
    <section className={styles.shell} aria-label="Laboratorio de aplicaciones inmersivas Pascal.dev">
      <header className={styles.topline}>
        <div className={styles.brand}><span className={styles.signal}/><span>Pascal<span className={styles.brandDot}>.</span>dev</span><span className={styles.brandSub}> / LAB</span></div>
        {organism&&<nav aria-label="Capítulos del lienzo" className={organismStyles.navigation}>{scenes.map(s=><button key={s.id} aria-pressed={!collectionOpen&&state.mode===s.id} onClick={()=>select(s.id)}>{s.name}</button>)}</nav>}
        <div className={styles.headerActions}><span className={styles.edition}>{organism?"ORGANISMO / 01":origin?"ESTUDIO / ORIGEN":optical?"ESTUDIO / 013":"ESTUDIO / 001"}</span>{optical&&<Link href="/lienzo" className={styles.compareLink}>Campo original</Link>}<button type="button" className={styles.motionButton} disabled={!!reduced} aria-label={animate?"Pausar movimiento":"Activar movimiento"} title={reduced?"Movimiento reducido por el sistema":undefined} onClick={()=>setAmbient(v=>!v)}>{animate?<Pause size={16}/>:<Play size={16}/>}<span>{animate?"En movimiento":"En reposo"}</span></button><button type="button" ref={collectionTrigger} aria-expanded={collectionOpen} aria-controls="spatial-collection" onClick={toggleCollection} className={styles.libraryButton}><Bookmark size={16} aria-hidden="true"/> Atlas <span>{variations.length.toString().padStart(2,"0")}</span></button></div>
      </header>
      <div className={styles.workspace} data-spatial-stage>
        <div className={styles.stageIndex} aria-hidden="true">{collectionOpen?"ATLAS":scene.index}<span>{collectionOpen?(optical?" / 013":" / 010"):"/ 03"}</span></div>
        {collectionOpen?<SpatialCollection entries={entries} selected={selected} onSelect={setSelected} onApply={applyComposition} onClose={closeCollection} onSave={save} onDelete={id=>{if(selected==="personal:"+id)setSelected(null);store(variations.filter(v=>v.id!==id));setMessage("Composición eliminada.");}} onExport={exportState} onExportHTML={!optical&&!origin&&!organism?exportHTML:undefined} ready={storageReady} storageOk={storageOk} message={message} animate={animate}/>:<motion.div className={styles.statement} layout={animate?"position":false} layoutDependency={layoutKey} transition={{layout:layoutSpring}}>
          <motion.span key={scene.index} className={styles.eyebrow} initial={animate?{opacity:0,y:7}:false} animate={{opacity:1,y:0}} transition={{duration:.3}}>{scene.index} — {optical&&state.mode==="materia"?"TSL · transmisión y luz":scene.note}</motion.span>
          <KineticTitle key={state.mode} text={state.mode==="espacio"?state.title||initialState.title:organism?scene.name:scene.title} animate={animate}/>
          <motion.p key={state.mode+"-description"} initial={animate?{opacity:0,y:12}:false} animate={{opacity:1,y:0}} transition={{duration:animate ? .55 : 0,delay:animate ? choreography.descriptionDelay : 0,ease:[.22,1,.36,1]}}>{state.mode==="espacio"?state.description||initialState.description:scene.description}</motion.p>
          {!optical&&!origin&&!organism&&controls}
        </motion.div>}
        <div className={styles.visual} role="group" aria-label={collectionOpen?"Vista previa de la composición":organism?"Campo de fibras interactivo; usa las flechas para orientar":"Escultura interactiva; usa las flechas para orientar"} tabIndex={collectionOpen?-1:0}
          onPointerMove={e=>{if(e.pointerType!=="mouse"&&e.buttons===0)return;point(e.clientX,e.clientY,e.currentTarget);}}
          onPointerDown={e=>{if(e.isPrimary)point(e.clientX,e.clientY,e.currentTarget);}}
          onKeyDown={e=>{if(collectionOpen)return;if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home"].includes(e.key))return;e.preventDefault();if(e.key==="Home")patch({x:0,y:0});else setState(g=>({...g,x:clampInput(g.x+(e.key==="ArrowRight"?.15:e.key==="ArrowLeft"?-.15:0)),y:clampInput(g.y+(e.key==="ArrowUp"?.15:e.key==="ArrowDown"?-.15:0))}));}}>
          <span className={styles.axis} aria-hidden="true">+</span><span className={styles.axisEnd} aria-hidden="true">+</span>
          {organism?<FiberScene frame={frame} ambient={ambient&&!panel} atlas={collectionOpen}/>:optical?<OpticalScene frame={frame} ambient={ambient&&!panel}/>:<LivingScene frame={frame} ambient={ambient&&!panel} origin={origin}/>}
          <div className={styles.visualHint}>{collectionOpen?(selected?"VISTA PREVIA / SIN APLICAR":"COMPOSICIÓN ACTUAL"):"Cursor · tacto · flechas"}</div>
        </div>
        {(optical||origin||organism)&&!collectionOpen&&<div className={styles.opticalTools}>{controls}</div>}
      </div>
      <div className={styles.dock+(organism?" "+organismStyles.dock:"")}>
        {!organism&&<nav aria-label="Capítulos del lienzo" className={styles.sceneNav}>{scenes.map(s=><button key={s.id} aria-pressed={state.mode===s.id} onClick={()=>select(s.id)}><span>{s.index}</span><span className={styles.chapterText}>{s.name}<small>{chapterDescriptions[s.id]}</small></span>{state.mode===s.id&&<motion.span className={styles.indicator} layoutId={animate?"active-scene":undefined} transition={layoutSpring}/>}</button>)}</nav>}
        <button className={styles.reset} onClick={()=>{setCollectionOpen(false);setSelected(null);navigate("forma");setState(initialState);setMessage("");}} aria-label="Restablecer lienzo"><RotateCcw aria-hidden="true" size={17}/><span>Restablecer</span></button>
      </div>
      <div className={styles.bottomline}><span>LABORATORIO DE APLICACIONES INMERSIVAS</span><span>{organism?"016 — TEJIDO VOLUMÉTRICO":origin?"014 — ORIGEN":optical?"013 — CONTINUIDAD SENSORIAL":"010 — CAMPO COMPUTACIONAL"}</span></div>
    </section>
    <dialog className={styles.dialog} ref={dialog} aria-labelledby="panel-title" onCancel={e=>{e.preventDefault();closePanel();}} onClose={()=>{setPanel(null);panelTrigger.current?.focus();}} onClick={e=>{if(e.target===e.currentTarget)closePanel();}}>
      <div className={styles.panelInner}>
        <header className={styles.panelHeader}><div><span className={styles.eyebrow}>LIENZO / COMPOSICIÓN</span><h2 id="panel-title">Tu contenido</h2></div><button type="button" aria-label="Cerrar" onClick={closePanel}><X size={22}/></button></header>
        <div className={styles.fields}>
          <p>Prueba la misma identidad visual con contenido real de una aplicación. Los cambios se reflejan en el lienzo.</p>
          <label>Título <input value={state.title} maxLength={80} onChange={e=>patch({title:e.target.value})}/></label>
          <label>Descripción <textarea value={state.description} maxLength={240} rows={4} onChange={e=>patch({description:e.target.value})}/></label>
          <button className={styles.primaryButton} onClick={closePanel}><Check size={17} aria-hidden="true"/> Ver composición</button>
        </div>
        <p className={styles.panelMessage} role="status">{message}</p>
      </div>
    </dialog>
  </div></MotionConfig>;
}
