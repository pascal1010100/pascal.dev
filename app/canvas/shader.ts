export const vertexSource = `
attribute vec2 aPosition;
void main(){ gl_Position = vec4(aPosition,0.,1.); }
`;
export const fragmentSource = `
precision highp float;
uniform vec2 uResolution;
uniform vec2 uGesture;
uniform float uScene;
uniform float uMaterial;
uniform float uTime;
mat2 rot(float a){float s=sin(a),c=cos(a);return mat2(c,-s,s,c);}
vec3 orient(vec3 p){
  p.xz=rot(-.35+uGesture.x*.52+uScene*.22+.17*sin(uTime*.7))*p.xz;
  p.yz=rot(.32+uGesture.y*.38+.10*sin(uTime*.5))*p.yz;
  p.xy=rot(-.32+uScene*.22)*p.xy;
  return p;
}
float field(vec3 p){
  p=orient(p);
  float a=atan(p.y,p.x);
  float r=length(p.xy);
  float wave=3.*a+.25+uScene*.75+.19*sin(uTime*.6);
  vec2 q=vec2(r-(.91+.14*cos(wave)),p.z-(.19+.035*sin(uTime*.8))*sin(wave));
  q=rot(a*1.5+.55+uScene*.4)*q;
  float flute=.012*sin(42.*a+5.*q.x)*sin(13.*q.y);
  return (length(q/vec2(1.,.39))-.40+flute)*.39;
}
vec3 normalAt(vec3 p){
  vec2 e=vec2(.0025,0.);
  return normalize(vec3(field(p+e.xyy)-field(p-e.xyy),field(p+e.yxy)-field(p-e.yxy),field(p+e.yyx)-field(p-e.yyx)));
}
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*uResolution)/min(uResolution.x,uResolution.y);
  vec3 ro=vec3(0.,0.,3.9),rd=normalize(vec3(uv*2.6,-2.65));
  float t=0.; bool hit=false;
  for(int i=0;i<88;i++){
    float d=field(ro+rd*t);
    if(d<.0025){hit=true;break;}
    t+=max(.004,d*.85);
    if(t>6.) break;
  }
  if(!hit){gl_FragColor=vec4(0.);return;}
  vec3 p=ro+t*rd,n=normalAt(p),q=orient(p);
  float a=atan(q.y,q.x);
  vec3 light=normalize(vec3(-.65+uGesture.x*.5+.28*sin(uTime*.6),.8+.10*sin(uTime*.9),.9));
  float diffuse=max(dot(n,light),0.);
  float rim=pow(1.-max(dot(n,-rd),0.),2.);
  float spec=pow(max(dot(reflect(-light,n),-rd),0.),45.);
  float wave=.5+.5*sin(a*3.+q.z*4.);
  float groove=.5+.5*cos(a*92.+q.z*9.);
  vec3 baseA=mix(vec3(.08,.28,.25),vec3(.42,.72,.60),wave);
  vec3 baseB=mix(vec3(.27,.10,.09),vec3(.90,.47,.25),wave);
  vec3 baseC=mix(vec3(.25,.23,.41),vec3(.85,.80,.94),wave);
  vec3 base=mix(mix(baseA,baseB,clamp(uMaterial,0.,1.)),baseC,clamp(uMaterial-1.,0.,1.));
  vec3 col=base*(.22+.88*diffuse)*(.86+.14*groove);
  col+=vec3(.88,.91,.82)*spec*.72;
  col+=mix(base,vec3(.72,.90,.88),.6)*rim*.35;
  col+=.028*max(dot(n,vec3(0.,-1.,0.)),0.);
  col=pow(max(col,vec3(0.)),vec3(.85));
  gl_FragColor=vec4(col,1.);
}
`;
