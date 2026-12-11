import {fieldContours} from "./artDirection";
import styles from "./canvas.module.css";
const contours=fieldContours();
export default function Atmosphere(){
 return <div className={styles.atmosphere} aria-hidden="true">
   <div className={styles.lightField}/>
   <svg className={styles.contourField} viewBox="0 0 720 600" fill="none">
    {contours.map((d,i)=><path key={i} d={d} stroke="currentColor" strokeWidth={i%5===0?.8:.48} opacity={i%5===0?.37:.15}/>)}
    <path d="M360 57V543M75 300H645" stroke="currentColor" strokeWidth=".5" opacity=".16" strokeDasharray="2 8"/>
   </svg>
   <div className={styles.groundPlane}/>
 </div>;
}
