// Closed parametric membrane. Same topology for each tension value.
export function membranePoint(u,v,tension=0){
 const a=u*Math.PI*2,b=v*Math.PI*2;
 const ring=1.12+.19*Math.cos(3*a+.4)+.10*tension*Math.sin(5*a);
 const twist=2*a+.45*Math.sin(3*a);
 const wide=(.43+.09*Math.cos(3*a))*Math.cos(b);
 const thin=(.14+.07*tension)*Math.sin(b);
 const radial=ring+wide*Math.cos(twist)-thin*Math.sin(twist);
 return [radial*Math.cos(a),radial*Math.sin(a),.37*Math.sin(3*a+.3)+wide*Math.sin(twist)+thin*Math.cos(twist)];
}
export function limitTension(value){return Number.isFinite(value)?Math.max(0,Math.min(1,value)):0;}
export const finishes=[
 {id:"glacier",name:"Glaciar",color:0xc9f4f5,roughness:.12,transmission:.94,ior:1.46,iridescence:.35,thickness:.7},
 {id:"opal",name:"Ópalo",color:0xd8c5fa,roughness:.23,transmission:.79,ior:1.52,iridescence:.95,thickness:1.1},
 {id:"amber",name:"Ámbar",color:0xfad2a0,roughness:.16,transmission:.88,ior:1.48,iridescence:.15,thickness:1.4}
];
