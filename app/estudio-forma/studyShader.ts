import {fragmentSource} from "../canvas/shader";
// Isolated artistic study. Preserve the verified field geometry, camera and raymarch.
const boundary=fragmentSource.indexOf("  if(uOrigin>.5){");
export const studyFragmentSource=fragmentSource.slice(0,boundary)+`
  vec3 key=normalize(vec3(-.72,.75,1.));
  vec3 fill=normalize(vec3(.65,-.3,.6));
  vec3 dark=mix(mix(vec3(.035,.10,.073),vec3(.14,.065,.035),clamp(uMaterial,0.,1.)),vec3(.08,.09,.15),clamp(uMaterial-1.,0.,1.));
  vec3 cream=mix(mix(vec3(.77,.84,.60),vec3(.88,.57,.29),clamp(uMaterial,0.,1.)),vec3(.75,.73,.87),clamp(uMaterial-1.,0.,1.));
  float grainPhase=a*115.+q.z*19.+4.*sin(a*7.+q.z*6.);
  float strands=pow(.5+.5*sin(grainPhase),9.);
  float veins=pow(.5+.5*sin(a*33.+q.z*12.+1.2*sin(a*8.)),6.);
  float weave=pow(.5+.5*cos(q.z*92.+a*13.),10.);
  float diffuse=max(dot(n,key),0.);
  float edge=pow(1.-nv,2.);
  float occlusion=1.-clamp((.07-field(p+n*.07))*2.5,0.,.45);
  vec3 pigment=mix(dark,cream,clamp(.12+.38*strands+.16*veins+.07*weave,0.,1.));
  vec3 color=pigment*(.24+.76*diffuse+.18*max(dot(n,fill),0.))*occlusion;
  color+=cream*(.14*edge+.06*pow(max(dot(reflect(-key,n),v),0.),18.));
  gl_FragColor=vec4(pow(max(color,vec3(0.)),vec3(.8)),1.);
}
`;
