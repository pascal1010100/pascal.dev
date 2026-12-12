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

// Shared UV grid: actual triangles, not projected line segments.
export function membraneMesh(layers=4,along=112,across=64){
 if(![layers,along,across].every(n=>Number.isInteger(n)&&n>=1)||layers*(along+1)*(across+1)>65535)throw new RangeError("Mesh exceeds Uint16 index range");
 const vertices=new Float32Array(layers*(along+1)*(across+1)*3);
 const indices=new Uint16Array(layers*along*across*6);let k=0,i=0;
 for(let l=0;l<layers;l++){
  const offset=l*(along+1)*(across+1);
  for(let u=0;u<=along;u++)for(let v=0;v<=across;v++){
   vertices[k++]=u/along;vertices[k++]=v/across;vertices[k++]=l;
   if(u<along&&v<across){const a=offset+u*(across+1)+v,b=a+across+1;indices.set([a,b,a+1,b,b+1,a+1],i);i+=6;}
  }
 }
 return {vertices,indices};
}
