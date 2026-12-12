// Portable composition: no framework, external assets, requests or user-supplied script.
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const json=value=>JSON.stringify(value).replace(/</g,"\\u003c").replace(/>/g,"\\u003e").replace(/&/g,"\\u0026").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029");
const themes=[["#101b18","#e9eee5","#b8c9bf","#9dc8b5","#2a4739"],["#211915","#f2e8dc","#cfbeaf","#d99a72","#4b3025"],["#1a1b27","#f2edf8","#c8c3d5","#d8cdec","#38354e"]];
const layouts=["split","immersive","editorial"];
export function buildPortableHTML(config){
 const theme=themes[config.material]||themes[0],layout=layouts.includes(config.layout)?config.layout:"split";
 const title=escapeHTML(config.title),description=escapeHTML(config.description);
 return "<!doctype html>\n"+'<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+title+'</title><style>'+
 ":root{--ground:"+theme[0]+";--ink:"+theme[1]+";--muted:"+theme[2]+";--accent:"+theme[3]+";--wash:"+theme[4]+";color-scheme:dark;font-family:system-ui,-apple-system,sans-serif}*{box-sizing:border-box}body{margin:0;background:var(--ground);color:var(--ink)}main{min-height:100svh;display:grid;grid-template-rows:auto minmax(26rem,1fr) auto;padding:clamp(1rem,4vw,3rem);gap:1rem;isolation:isolate;overflow:clip}header,footer{display:flex;align-items:center;justify-content:space-between;gap:1rem;z-index:2;font-size:.72rem;color:var(--muted);letter-spacing:.08em}header strong{font-size:1rem;color:var(--ink);font-weight:600;letter-spacing:-.035em}.stage{position:relative;display:grid;grid-template-columns:1fr 1fr;align-items:center;min-width:0;isolation:isolate}.art{position:absolute;inset:0;background:radial-gradient(ellipse at var(--focus,70%) 50%,var(--wash),transparent 64%);touch-action:pan-y;outline-offset:4px}.art canvas,.art svg{position:absolute;inset:0;width:100%;height:100%}.art canvas{visibility:hidden}.art canvas[data-ready=true]{visibility:visible}.art[data-render=ready] svg{visibility:hidden}.art svg{color:var(--accent);width:65%;left:35%;opacity:.65}.copy{grid-column:1;z-index:1;position:relative;pointer-events:none;max-width:36rem;padding:1rem 2rem 1rem 0;text-shadow:0 2px 18px var(--ground)}.copy h1{font-size:clamp(2.5rem,5.6vw,6.5rem);font-weight:540;letter-spacing:-.07em;line-height:1.04;overflow-wrap:anywhere;margin:.7rem 0 1.2rem}.copy p{font-size:clamp(1rem,1.4vw,1.3rem);color:var(--muted);line-height:1.6;max-width:34ch;overflow-wrap:anywhere}.label{font-size:.67rem;color:var(--accent);letter-spacing:.14em}.editorial .copy{grid-column:2;padding:1rem 0 1rem 2rem}.editorial .art svg{left:0}.immersive .copy{max-width:32rem;align-self:end;padding-bottom:2rem}.motion{font:inherit;color:var(--ink);border:1px solid var(--accent);background:transparent;padding:.7rem 1rem;min-height:44px;border-radius:999px;cursor:pointer}.motion:disabled{opacity:.6;cursor:default}:focus-visible{outline:2px solid var(--accent);outline-offset:4px}footer span{letter-spacing:0;max-width:30ch} @media(max-width:900px){main{grid-template-rows:auto auto auto}.stage{grid-template-columns:1fr;grid-template-rows:minmax(17rem,44svh) auto;gap:1rem}.art{position:relative;grid-row:1;grid-column:1;background:radial-gradient(ellipse,var(--wash),transparent 72%)}.art svg,.editorial .art svg{left:0;width:100%}.copy,.editorial .copy,.immersive .copy{grid-column:1;grid-row:2;padding:.5rem 0;max-width:none;text-shadow:none}.copy h1{font-size:clamp(2.2rem,10vw,4.5rem)}footer{flex-wrap:wrap}header span{display:none}}"+
 '</style></head><body><main class="'+layout+'"><header><strong>Pascal.dev / LAB</strong><span>COMPOSICIÓN AUTÓNOMA</span><button class="motion" id="motion" type="button" aria-pressed="false">Activar movimiento</button></header><section class="stage"><div class="art" id="art" tabindex="0" role="group" aria-label="Arte interactivo; utiliza las flechas para orientar" data-render="fallback"><svg viewBox="0 0 500 420" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.4">'+Array.from({length:24},(_,i)=>'<ellipse cx="250" cy="210" rx="'+(135-i*2.3)+'" ry="'+(76+i*1.8)+'" transform="rotate('+(i*7-40)+' 250 210)" opacity="'+(.18+i*.016)+'"/>').join("")+'</g></svg><canvas id="canvas" aria-hidden="true" data-ready="false"></canvas></div><div class="copy"><span class="label">IDENTIDAD / EXPERIENCIA</span><h1>'+title+'</h1><p>'+description+'</p></div></section><footer><span>Gesto, tacto o teclado para orientar.</span><span id="status" role="status">Vista alternativa · preparando render</span></footer></main><script id="composition" type="application/json">'+json({...config,layout})+'</script><script>'+
 runtime+'</script></body></html>';
}
const runtime=String.raw`
(function(){
"use strict";
const c=JSON.parse(document.getElementById("composition").textContent),canvas=document.getElementById("canvas"),art=document.getElementById("art"),button=document.getElementById("motion"),status=document.getElementById("status");
let gl,program,buffer,raf=0,active=false,last=0,time=0,visible=true,lost=false,failed=false;
let x=c.x,y=c.y,tx=x,ty=y;
const mq=matchMedia("(prefers-reduced-motion: reduce)");
const clamp=n=>Math.max(-1,Math.min(1,n));
function stop(){cancelAnimationFrame(raf);raf=0;last=0;}
function fallback(reason){stop();failed=true;canvas.dataset.ready="false";art.dataset.render="fallback";button.disabled=true;status.textContent="Vista vectorial · "+reason;}
function setup(){
 try{
 gl=canvas.getContext("webgl",{alpha:true,antialias:false,premultipliedAlpha:false,depth:false,powerPreference:"low-power"});
 if(!gl)throw Error("WebGL no disponible");
 function compile(type,source){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){gl.deleteShader(s);throw Error("GPU no compatible");}return s;}
 const v=compile(gl.VERTEX_SHADER,c.vertex),f=compile(gl.FRAGMENT_SHADER,c.fragment);
 program=gl.createProgram();gl.attachShader(program,v);gl.attachShader(program,f);gl.linkProgram(program);gl.deleteShader(v);gl.deleteShader(f);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error("GPU no compatible");
 buffer=gl.createBuffer();gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const pos=gl.getAttribLocation(program,"aPosition");gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
 const u={};for(const k of ["Resolution","Gesture","Scene","Material","Time","Optics","Form","Camera","Origin"])u[k]=gl.getUniformLocation(program,"u"+k);
 function draw(now){
 raf=0;if(failed||lost||document.hidden||!visible)return;
 const moving=active&&!mq.matches;
 if(moving&&last&&now-last<30){queue();return;}
 const dt=last?Math.min(.1,(now-last)/1000):1/60;last=now;
 if(moving)time+=dt;
 const ease=moving?1-Math.exp(-12*dt):1;x+=(tx-x)*ease;y+=(ty-y)*ease;
 const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
 const compact=innerWidth<=900,budget=(w<560?210000:440000)*(moving?.55:1),scale=Math.min(devicePixelRatio||1,1.5,Math.sqrt(budget/(w*h)));
 const rw=Math.max(1,Math.round(w*scale)),rh=Math.max(1,Math.round(h*scale));
 if(canvas.width!==rw||canvas.height!==rh){canvas.width=rw;canvas.height=rh;}
 const center=compact?.5:c.camera,zoom=compact?Math.min(1.05,c.zoom):c.zoom;
 art.style.setProperty("--focus",(center*100)+"%");
 gl.viewport(0,0,rw,rh);gl.useProgram(program);
 gl.uniform2f(u.Resolution,rw,rh);gl.uniform2f(u.Gesture,x,y);gl.uniform1f(u.Scene,c.scene);gl.uniform1f(u.Material,c.material);gl.uniform1f(u.Time,time);gl.uniform1f(u.Form,c.form);gl.uniform2f(u.Camera,center,zoom);gl.uniform1f(u.Origin,0);gl.uniform4f(u.Optics,...c.optics);gl.drawArrays(gl.TRIANGLES,0,3);
 if(canvas.dataset.ready!=="true"){if(gl.getError()!==gl.NO_ERROR){fallback("error de render");return;}canvas.dataset.ready="true";art.dataset.render="ready";status.textContent="Arte procedural · WebGL";}
 canvas.dataset.x=x.toFixed(3);canvas.dataset.time=time.toFixed(3);
 if(moving)queue();else last=0;
 }
 function queue(){if(!raf&&!lost&&!failed&&!document.hidden&&visible)raf=requestAnimationFrame(draw);}
 function update(){button.disabled=mq.matches||failed;button.textContent=active&&!mq.matches?"Pausar movimiento":"Activar movimiento";button.setAttribute("aria-pressed",String(active&&!mq.matches));queue();}
 button.onclick=()=>{active=!active;update();};mq.addEventListener("change",update);
 art.addEventListener("pointermove",e=>{if(e.pointerType!=="mouse"&&!e.buttons)return;point(e);});art.addEventListener("pointerdown",point);
 function point(e){const b=art.getBoundingClientRect();if(b.width&&b.height){tx=clamp((e.clientX-b.left)/b.width*2-1);ty=clamp(1-(e.clientY-b.top)/b.height*2);queue();}}
 art.addEventListener("keydown",e=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home"].includes(e.key))return;e.preventDefault();if(e.key==="Home"){tx=c.x;ty=c.y;}else{tx=clamp(tx+(e.key==="ArrowRight"?.15:e.key==="ArrowLeft"?-.15:0));ty=clamp(ty+(e.key==="ArrowUp"?.15:e.key==="ArrowDown"?-.15:0));}queue();});
 new ResizeObserver(queue).observe(art);new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)queue();else stop();}).observe(art);
 document.addEventListener("visibilitychange",()=>document.hidden?stop():queue());
 canvas.addEventListener("webglcontextlost",e=>{e.preventDefault();lost=true;fallback("contexto gráfico perdido");});
 addEventListener("pagehide",()=>{stop();gl.deleteBuffer(buffer);gl.deleteProgram(program);});
 update();
 }catch(error){fallback(error.message);}
}
setup();
})();
`;