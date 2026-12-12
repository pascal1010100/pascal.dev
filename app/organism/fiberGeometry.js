// Deterministic line-segment topology. A single GPU buffer, shared by all states.
export function fiberVertices(layers=5,strands=128,steps=104){
 if(![layers,strands,steps].every(n=>Number.isInteger(n)&&n>0&&n<=256))throw new RangeError("Invalid fiber resolution");
 const data=new Float32Array(layers*strands*steps*8);let k=0;
 for(let layer=0;layer<layers;layer++)for(let i=0;i<strands;i++){
  const s=(i+.5)/strands*2-1;
  const seed=((i*73+layer*151)%997)/997;
  for(let j=0;j<steps;j++)for(const t of [j/steps,(j+1)/steps]){
   data[k++]=t;data[k++]=s;data[k++]=layer;data[k++]=seed;
  }
 }
 return data;
}
export function fiberBudget(width){return width<650?310000:820000;}
