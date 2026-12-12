import {createRequire} from "node:module";import assert from "node:assert/strict";import {mkdirSync,readFileSync} from "node:fs";import {pathToFileURL} from "node:url";
mkdirSync("lab-captures",{recursive:true});
const {chromium}=createRequire(import.meta.url)(process.env.LAB_PLAYWRIGHT||"playwright");
const browser=await chromium.launch({headless:true,args:["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader"]});
try{
 const page=await browser.newPage({viewport:{width:1280,height:800},reducedMotion:"reduce",acceptDownloads:true});
 await page.goto(process.env.LAB_URL||"http://127.0.0.1:3000");
 await page.getByRole("button",{name:/03 Espacio/}).click();
 await page.getByRole("button",{name:"Editar contenido"}).click();
 await page.getByLabel("Título",{exact:true}).fill("Composición de prueba");
 await page.getByRole("button",{name:"Ver composición"}).click();
 await page.getByRole("button",{name:/Atlas/}).click();
 const downloadPromise=page.waitForEvent("download");await page.getByRole("button",{name:"Exportar experiencia HTML actual"}).click();
 const download=await downloadPromise;const file="lab-captures/pascal-composicion.html";await download.saveAs(file);
 assert.match(readFileSync(file,"utf8"),/<h1>Composición de prueba<\/h1>/);
 const offline=await browser.newContext({offline:true,reducedMotion:"reduce",viewport:{width:1280,height:800}});
 const out=await offline.newPage();const errors=[];out.on("pageerror",e=>errors.push(e.message));
 await out.addInitScript(()=>{const original=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,options){return original.call(this,type,type==="webgl"?{...options,preserveDrawingBuffer:true}:options);};});
 await out.goto(pathToFileURL(process.cwd()+"/"+file).href);
 const canvas=out.locator("#canvas[data-ready=true]");await canvas.waitFor({timeout:60000});
 const pixels=()=>canvas.evaluate(el=>{const gl=el.getContext("webgl"),data=new Uint8Array(el.width*el.height*4);gl.finish();gl.readPixels(0,0,el.width,el.height,gl.RGBA,gl.UNSIGNED_BYTE,data);let opaque=0,hash=2166136261;for(let i=0;i<data.length;i+=4){if(data[i+3])opaque++;for(let j=0;j<4;j++)hash=Math.imul(hash^data[i+j],16777619);}return {opaque,hash:hash>>>0,error:gl.getError()};});
 const initial=await pixels();assert.ok(initial.opaque>1000&&initial.error===0,JSON.stringify(initial));
 await out.getByRole("group",{name:/Arte interactivo/}).focus();await out.keyboard.press("ArrowRight");await out.waitForFunction(()=>document.querySelector("#canvas")?.dataset.x==="0.150");assert.notEqual((await pixels()).hash,initial.hash);
 assert.equal(await out.getByRole("button",{name:"Activar movimiento"}).isDisabled(),true);
 await out.screenshot({path:"lab-captures/transfer-desktop.png",fullPage:true});await out.setViewportSize({width:390,height:844});await out.waitForTimeout(250);assert.ok(await out.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));await out.screenshot({path:"lab-captures/transfer-mobile.png",fullPage:true});assert.deepEqual(errors,[]);await offline.close();
 const fallback=await browser.newPage();await fallback.addInitScript(()=>{const original=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,options){return type==="webgl"?null:original.call(this,type,options);};});await fallback.goto(pathToFileURL(process.cwd()+"/"+file).href);assert.equal(await fallback.locator("#art").getAttribute("data-render"),"fallback");assert.equal(await fallback.getByRole("heading",{name:"Composición de prueba"}).isVisible(),true);await fallback.close();
 console.log("PASS: export HTML offline, real pixels, gesture, reduced motion, mobile and fallback");
}finally{await browser.close();}
