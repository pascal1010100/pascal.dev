import {createRequire} from "node:module";import assert from "node:assert/strict";import {mkdirSync} from "node:fs";
mkdirSync("lab-captures",{recursive:true});
const {chromium}=createRequire(import.meta.url)(process.env.LAB_PLAYWRIGHT||"playwright");
const browser=await chromium.launch({headless:true,args:["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader"]});
try{
 const page=await browser.newPage({viewport:{width:1280,height:800},reducedMotion:"reduce"});
 await page.addInitScript(()=>{const original=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,options){return original.call(this,type,type==="webgl"?{...options,preserveDrawingBuffer:true}:options);};});
 const base=process.env.LAB_URL||"http://127.0.0.1:3000";await page.goto(base+"/estudio-forma");
 const c=page.locator("[data-main-canvas][data-ready=true]");await c.waitFor({timeout:60000});
 const pixels=()=>c.evaluate(el=>{const gl=el.getContext("webgl"),data=new Uint8Array(el.width*el.height*4);gl.finish();gl.readPixels(0,0,el.width,el.height,gl.RGBA,gl.UNSIGNED_BYTE,data);let opaque=0,hash=2166136261;for(let i=0;i<data.length;i+=4){if(data[i+3])opaque++;for(let j=0;j<4;j++)hash=Math.imul(hash^data[i+j],16777619);}return {opaque,hash:hash>>>0,error:gl.getError()};});
 const first=await pixels();assert.ok(first.opaque>1000&&first.error===0,JSON.stringify(first));await page.screenshot({path:"lab-captures/study-mineral.png",fullPage:true});
 await page.getByRole("button",{name:"Cobre",exact:true}).click();await page.waitForFunction(()=>document.querySelector("[data-main-canvas]")?.dataset.renderedMaterial==="1.000");const next=await pixels();assert.ok(next.opaque>1000&&next.error===0&&next.hash!==first.hash);await page.screenshot({path:"lab-captures/study-copper.png",fullPage:true});
 await page.getByRole("group",{name:/Estudio tridimensional/}).focus();await page.keyboard.press("ArrowRight");await page.waitForFunction(()=>document.querySelector("[data-main-canvas]")?.dataset.renderedX==="0.150");assert.notEqual((await pixels()).hash,next.hash);
 await page.setViewportSize({width:390,height:844});await page.screenshot({path:"lab-captures/study-mobile.png",fullPage:true});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));console.log("PASS: isolated study draws real pixels, material and gesture");
}finally{await browser.close();}
