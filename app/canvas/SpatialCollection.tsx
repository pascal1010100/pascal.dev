"use client";
import { useState } from "react";
import { ArrowUpRight, Bookmark, Download, X } from "lucide-react";
import { motion } from "framer-motion";
import { forms, materials, compositions } from "./model";
import type { CompositionEntry } from "./collection";
import styles from "./canvas.module.css";

type Props = {
 entries: CompositionEntry[]; selected: string | null; onSelect: (id:string)=>void; onApply:()=>void;
 onClose:()=>void; onSave:(name:string)=>void; onDelete:(id:string)=>void; onExport:()=>void; onExportHTML?:()=>void;
 ready:boolean; storageOk:boolean; message:string; animate:boolean;
};
export default function SpatialCollection(p:Props){
 const [name,setName]=useState("");
 const entry=p.entries.find(e=>e.id===p.selected);
 const personal=p.entries.filter(e=>e.origin==="personal");
 return <motion.section className={styles.collectionStage} id="spatial-collection" aria-labelledby="collection-title" initial={p.animate?{opacity:0,y:18}:false} animate={{opacity:1,y:0}} transition={{duration:p.animate ? .36 : 0}}>
  <div className={styles.collectionHeading}><div><span className={styles.eyebrow}>ATLAS / COMPOSICIONES</span><h1 id="collection-title" tabIndex={-1}>Atlas de experiencias.</h1></div><button type="button" onClick={p.onClose} className={styles.collectionClose} aria-label="Cerrar atlas"><X size={20}/></button></div>
  <p className={styles.collectionIntro}>Explora una identidad en el mismo lienzo. Tu composición actual se conserva hasta que decidas aplicar otra.</p>
  <div className={styles.entryList}>
   {(["studio","personal"] as const).map(origin=><section key={origin} aria-label={origin==="studio"?"Composiciones del estudio":"Tus composiciones"}>
    <h2>{origin==="studio"?"Del estudio":"Tu colección"}<span>{String(p.entries.filter(e=>e.origin===origin).length).padStart(2,"0")}</span></h2>
    {origin==="personal"&&personal.length===0&&<p className={styles.collectionEmpty}>Todavía no has guardado composiciones.</p>}
    {p.entries.filter(e=>e.origin===origin).map((e,i)=><div key={e.id} className={styles.entryRow}>
     <button type="button" aria-pressed={p.selected===e.id} className={styles.entryButton} onClick={()=>p.onSelect(e.id)}>
      <span className={styles.entryNumber}>{String(i+1).padStart(2,"0")}</span>
      <span className={styles.entrySwatch} style={{background:materials.find(m=>m.id===e.state.material)?.color}} aria-hidden="true"/>
      <span className={styles.entryCopy}><strong>{e.name}</strong><small>{forms.find(f=>f.id===e.state.form)?.name} · {compositions.find(c=>c.id===e.state.composition)?.name}</small></span><ArrowUpRight size={17} aria-hidden="true"/>
     </button>
     {origin==="personal"&&<button className={styles.delete} type="button" aria-label={"Eliminar "+e.name} onClick={()=>p.onDelete(e.id.slice("personal:".length))}><X size={16}/></button>}
    </div>)}
   </section>)}
  </div>
  <div className={styles.collectionAction}>
    <span aria-live="polite">{entry?"Vista previa: "+entry.name:"Tu composición actual"}</span>
    <button type="button" className={styles.primaryButton} disabled={!entry} onClick={p.onApply}>Aplicar composición <ArrowUpRight size={17}/></button>
  </div>
  <form className={styles.collectionSave} onSubmit={e=>{e.preventDefault();p.onSave(name);setName("");}}>
    <label htmlFor="variation-name">Guardar la composición actual</label>
    <div><input id="variation-name" placeholder="Nombre de tu composición" value={name} maxLength={48} onChange={e=>setName(e.target.value)}/><button type="submit" disabled={!p.ready||personal.length>=24} aria-label="Guardar estado actual"><Bookmark size={18}/></button></div>
  </form>
  <button type="button" className={styles.collectionExport} onClick={p.onExport}><Download size={15}/> Exportar configuración JSON</button>
  {p.onExportHTML&&<button type="button" className={styles.collectionExport} onClick={p.onExportHTML}><Download size={15}/> Exportar experiencia HTML actual</button>}
  {!p.storageOk&&<p className={styles.collectionEmpty}>No se pudo utilizar el almacenamiento local.</p>}
  <p className={styles.collectionStatus} role="status">{p.message}</p>
 </motion.section>;
}
