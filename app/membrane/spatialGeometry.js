// Three closed surfaces sharing the same UV topology; no remount during morph.
export function spatialPoint(u,v,form=0,tension=.3){
 const f=Math.max(0,Math.min(2,Number.isFinite(form)?form:0)), a=u*Math.PI*2,b=v*Math.PI*2;
 const profiles=[[1.08,.43,.16,.29,1,1],[.64,.52,.42,.24,1,1],[1.04,.42,.12,.43,1.28,.74]];
 const l=profiles[Math.floor(f)],r=profiles[Math.ceil(f)],s=f-Math.floor(f);
 const [radius,wide,thin,wave,sx,sy]=l.map((x,i)=>x+(r[i]-x)*s);
 const twist=2*a+.48*Math.sin(3*a);
 const cross=(wide+.06*Math.cos(3*a))*Math.cos(b),depth=(thin+.055*tension)*Math.sin(b);
 const ring=radius+.105*Math.cos(3*a+.4)+.06*tension*Math.sin(5*a);
 const radial=ring+cross*Math.cos(twist)-depth*Math.sin(twist);
 return [sx*radial*Math.cos(a),sy*radial*Math.sin(a),wave*Math.sin(3*a+.3)+cross*Math.sin(twist)+depth*Math.cos(twist)];
}
export function cameraOffset(center,aspect,distance,fov=38){
 return (center-.5)*2*distance*Math.tan(fov*Math.PI/360)*aspect;
}
