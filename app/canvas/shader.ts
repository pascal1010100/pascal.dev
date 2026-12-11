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
uniform vec4 uOptics;
uniform float uForm;
uniform vec2 uCamera;
uniform float uOrigin;
mat2 rot(float a){float s=sin(a),c=cos(a);return mat2(c,-s,s,c);}
vec3 orient(vec3 p){
  p.xz=rot(-.35+uGesture.x*.52+uScene*.22+.17*sin(uTime*.7))*p.xz;
  p.yz=rot(.32+uGesture.y*.38+.10*sin(uTime*.5))*p.yz;
  p.xy=rot(-.32+uScene*.22)*p.xy;
  return p;
}
float foldField(vec3 p){
  float a=atan(p.y,p.x);
  float r=length(p.xy);
  float wave=3.*a+.25+uScene*.75+.19*sin(uTime*.6);
  vec2 q=vec2(r-(.91+.14*cos(wave)),p.z-(.19+.035*sin(uTime*.8))*sin(wave));
  q=rot(a*1.5+.55+uScene*.4)*q;
  float flute=.012*sin(42.*a+5.*q.x)*sin(13.*q.y);
  return (length(q/vec2(1.,.39))-.40+flute)*.39;
}
float coreField(vec3 p){
  vec3 q=p/vec3(1.,.94,.87);
  float r=length(q);
  vec3 d=q/max(r,.0001);
  float lobes=.19*(sin(d.x*5.+d.z*2.)*sin(d.y*5.-d.x*2.)+.35*cos(d.z*7.+d.y*3.));
  float texture=.009*sin(d.x*75.+d.y*18.)*cos(d.z*48.);
  return (r-(.82+lobes+texture))*.54;
}
float membraneField(vec3 p){
  // An elongated, twisted closed ribbon, with a thinner cross-section.
  vec3 q=p/vec3(1.34,.76,1.);
  float a=atan(q.y,q.x),r=length(q.xy);
  vec2 section=vec2(r-(.78+.12*cos(2.*a)),q.z-.24*sin(2.*a+.4));
  section=rot(2.*a+.35)*section;
  return (length(section/vec2(1.,.22))-.43+.012*sin(37.*a))* .17;
}
float field(vec3 p){
  p=orient(p);
  float f=clamp(uForm,0.,2.);
  if(f<.0001)return foldField(p);
  if(f>1.9999)return membraneField(p);
  if(abs(f-1.)<.0001)return coreField(p);
  float k=fract(f);
  float a=f<1.?foldField(p):coreField(p);
  float b=f<1.?coreField(p):membraneField(p);
  float blend=k*k*(3.-2.*k);
  return mix(a,b,blend)-.045*4.*blend*(1.-blend);
}
vec3 normalAt(vec3 p){
  vec2 e=vec2(.0025,0.);
  return normalize(vec3(field(p+e.xyy)-field(p-e.xyy),field(p+e.yxy)-field(p-e.yxy),field(p+e.yyx)-field(p-e.yyx)));
}

// Procedural studio lights: analytical directional lobes, no HDR texture.
vec3 studio(vec3 r, float roughness){
  float blur=mix(38.,3.,roughness);
  float key=pow(max(dot(r,normalize(vec3(-.72,.63,.72))),0.),blur);
  float strip=pow(max(dot(r,normalize(vec3(.82,.18,.54))),0.),blur*.55);
  float edge=pow(max(dot(r,normalize(vec3(.1,-.7,-.8))),0.),blur*.42);
  return vec3(.075,.105,.11)+vec3(1.15,1.05,.85)*key+vec3(.30,.57,.75)*strip+vec3(.75,.31,.18)*edge;
}
vec3 fresnel(vec3 f0,float cosTheta){
  return f0+(1.-f0)*pow(1.-clamp(cosTheta,0.,1.),5.);
}
float ggx(float nh,float roughness){
  float a=roughness*roughness;
  float a2=a*a;
  float d=nh*nh*(a2-1.)+1.;
  return a2/max(3.14159265*d*d,.00001);
}
float visibility(float nv,float nl,float roughness){
  float k=(roughness+1.)*(roughness+1.)*.125;
  return (nv/(nv*(1.-k)+k))*(nl/(nl*(1.-k)+k));
}
vec3 illuminate(vec3 n,vec3 v,vec3 l,vec3 radiance,vec3 base,vec3 f0,float roughness,float metallic){
  vec3 h=normalize(v+l);
  float nv=max(dot(n,v),.001),nl=max(dot(n,l),0.),nh=max(dot(n,h),0.);
  vec3 f=fresnel(f0,max(dot(v,h),0.));
  vec3 diffuse=(1.-f)*(1.-metallic)*base/3.14159265;
  vec3 spec=f*ggx(nh,roughness)*visibility(nv,nl,roughness)/max(4.*nv*nl,.001);
  return (diffuse+spec)*radiance*nl;
}

void main(){
  vec2 uv=(gl_FragCoord.xy-vec2(uCamera.x,.5)*uResolution)/min(uResolution.x,uResolution.y);
  float lens=mix(2.6,2.35,sin(clamp(uForm,0.,2.)*1.5707963));
  vec3 ro=vec3(0.,0.,3.9),rd=normalize(vec3(uv*lens/uCamera.y,-2.65));
  float t=0.; bool hit=false;
  for(int i=0;i<112;i++){
    float d=field(ro+rd*t);
    if(d<.0025){hit=true;break;}
    t+=max(.004,d*.85);
    if(t>6.) break;
  }
  if(!hit){gl_FragColor=vec4(0.);return;}
  vec3 p=ro+t*rd,n=normalAt(p),q=orient(p);
  float a=atan(q.y,q.x);
  vec3 light=normalize(vec3(-.65+uGesture.x*.5+.28*sin(uTime*.6),.8+.10*sin(uTime*.9),.9));
  vec3 v=-rd;
  float nv=max(dot(n,v),0.);
  float roughness=clamp(uOptics.x,.18,.85);
  float metallic=clamp(uOptics.y,0.,1.);
  float pearl=clamp(uOptics.z,0.,1.);
  float coat=clamp(uOptics.w,0.,1.);
  float wave=.5+.5*sin(a*3.+q.z*4.);
  float groove=.5+.5*cos(a*92.+q.z*9.);
  vec3 baseA=mix(vec3(.055,.23,.18),vec3(.29,.58,.43),wave);
  vec3 baseB=mix(vec3(.34,.10,.045),vec3(.86,.42,.19),wave);
  vec3 baseC=mix(vec3(.31,.31,.46),vec3(.79,.74,.89),wave);
  vec3 base=mix(mix(baseA,baseB,clamp(uMaterial,0.,1.)),baseC,clamp(uMaterial-1.,0.,1.));
  base*=.88+.12*groove;
  // Stylised angle-dependent interference, not a spectral thin-film solver.
  vec3 film=.5+.5*cos(6.2831853*(vec3(.03,.36,.69)+nv*.78+wave*.08));
  vec3 f0=mix(vec3(.045),base,metallic);
  f0=mix(f0,mix(vec3(.06),film,.42),pearl);
  vec3 reflection=reflect(rd,n);
  vec3 f=fresnel(f0,nv);
  // Directional stage lighting: subtle contact occlusion and stronger back light.
  float occ=1.-clamp((.055-field(p+n*.055))*.85,0.,.18);
  vec3 col=base*(1.-metallic)*(.14+.20*max(n.y,0.))*occ;
  col+=illuminate(n,v,light,vec3(2.8,2.55,2.25),base,f0,roughness,metallic);
  col+=illuminate(n,v,normalize(vec3(.8,-.15,.65)),vec3(.55,.83,1.1),base,f0,roughness,metallic);
  col+=studio(reflection,roughness)*f*(.72+.5*metallic);
  col+=studio(reflection,.17)*fresnel(vec3(.04),nv)*coat*.65;
  col+=film*pearl*pow(1.-nv,1.6)*.18;
  float rim=pow(1.-nv,2.6)*max(dot(n,normalize(vec3(.7,.35,-.6))),0.);
  col+=rim*mix(vec3(.24,.52,.42),base,.35)*.40;
  if(uOrigin>.5){
    vec3 a0=mix(vec3(.08,.28,.25),vec3(.42,.72,.60),wave);
    vec3 a1=mix(vec3(.27,.10,.09),vec3(.90,.47,.25),wave);
    vec3 a2=mix(vec3(.25,.23,.41),vec3(.85,.80,.94),wave);
    vec3 pigment=mix(mix(a0,a1,clamp(uMaterial,0.,1.)),a2,clamp(uMaterial-1.,0.,1.));
    vec3 original=pigment*(.22+.88*max(dot(n,light),0.))*(.86+.14*groove);
    original+=vec3(.88,.91,.82)*pow(max(dot(reflect(-light,n),v),0.),45.)*.72;
    original+=mix(pigment,vec3(.72,.90,.88),.6)*pow(1.-nv,2.)*.35;
    original+=.028*max(dot(n,vec3(0.,-1.,0.)),0.);
    gl_FragColor=vec4(pow(max(original,vec3(0.)),vec3(.85)),1.);return;
  }
  // Soft display mapping and gamma for the procedural linear-light palette.
  col=col/(col+vec3(.65));
  col=pow(max(col,vec3(0.)),vec3(1./2.2));
  gl_FragColor=vec4(col,1.);
}
`;
