export const choreography = { wordDuration: .64, wordInterval: .055, maximumDelay: .34, descriptionDelay: .24, toolDelay: .34 } as const;
export function titleTokens(title:string) {
 return title.split(/(\s+)/).filter(Boolean).map((text,i)=>({text,space:/^\s+$/.test(text),delay:Math.min(choreography.maximumDelay,Math.floor(i/2)*choreography.wordInterval)}));
}
// A deterministic family of elliptical contours, drawn in two depth planes.
export function fieldContours(count=18){
 return Array.from({length:count},(_,i)=>{
  const r=76+i*13;
  return Array.from({length:97},(_,j)=>{
   const t=j/96*Math.PI*2;
   const warp=1+.047*Math.sin(t*3+i*.12)+.023*Math.cos(t*5-i*.18);
   const x=360+Math.cos(t)*r*1.09*warp;
   const y=300+Math.sin(t)*r*.57*warp+Math.cos(t)*r*.18;
   return (j?"L":"M")+x.toFixed(2)+" "+y.toFixed(2);
  }).join(" ")+" Z";
 });
}
