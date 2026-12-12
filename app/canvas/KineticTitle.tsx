"use client";
import {motion} from "framer-motion";
import {titleTokens,choreography} from "./artDirection";
import styles from "./canvas.module.css";
export default function KineticTitle({text,animate}:{text:string;animate:boolean}){
 return <h1 className={styles.kineticTitle} aria-label={text}>{titleTokens(text).map((part,i)=>part.space?<span key={i} aria-hidden="true">{part.text}</span>:<span className={styles.wordClip} key={i} aria-hidden="true"><motion.span initial={animate?{y:"108%",opacity:0}:false} animate={{y:0,opacity:1}} transition={{duration:animate?choreography.wordDuration:0,delay:animate?part.delay:0,ease:[.22,1,.36,1]}}>{part.text}</motion.span></span>)}</h1>;
}
