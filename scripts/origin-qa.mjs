import {createRequire} from "node:module";
import assert from "node:assert/strict";
import {mkdirSync} from "node:fs";
mkdirSync("lab-captures",{recursive:true});
const {chromium}=createRequire(import.meta.url)(process.env.LAB_PLAYWRIGHT||"playwright");
const browser=await chromium.launch({headless:true,args:["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader"]});
try{
 const page=await browser.newPage({viewport:{width:1280,height:800},reducedMotion:"reduce"});
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto(process.env.LAB_URL||"http://127.0.0.1:3000",{waitUntil:"domcontentloaded"});
 const root=page.locator("[data-engine=origin]");
 const canvas=root.locator("[data-main-canvas][data-ready=true]");
 await canvas.waitFor({timeout:60000});
 const original=await canvas.elementHandle();
 const wait=async(k,v)=>{
   try{await canvas.scrollIntoViewIfNeeded();await page.waitForFunction(([k,v])=>document.querySelector("[data-main-canvas]")?.getAttribute("data-rendered-"+k)===v,[k,v.toFixed(3)],{timeout:30000});}
   catch(error){console.error("FRAME DIAGNOSTIC",JSON.stringify(await page.evaluate(()=>{const c=document.querySelector("[data-main-canvas]"),r=c?.getBoundingClientRect(),root=document.querySelector("[data-engine=origin]");return {root:{...root?.dataset},canvas:{...c?.dataset},rect:r?.toJSON(),width:c?.clientWidth,height:c?.clientHeight,scrollY,innerHeight,hidden:document.hidden,hash:location.hash};})));await page.screenshot({path:"lab-captures/014-failure.png",fullPage:true});throw error;}
 };
 const chapter=async(name,scene)=>{const button=root.getByRole("button",{name});await button.click();await page.waitForFunction(mode=>document.querySelector("[data-engine=origin]")?.getAttribute("data-mode")===mode,["forma","materia","espacio"][scene]);assert.equal(await button.getAttribute("aria-pressed"),"true");await wait("scene",scene);};
 assert.equal(await root.locator("[data-field-ready]").getAttribute("data-field-ready"),"false");
 await page.screenshot({path:"lab-captures/014-forma.png",fullPage:true});
 const pixels=await canvas.screenshot();
 await root.getByRole("button",{name:"Núcleo",exact:true}).click();await wait("form",1);
 assert.notDeepEqual(await canvas.screenshot(),pixels);
 await chapter(/02 Materia/,1);
 await root.getByRole("button",{name:"Perla",exact:true}).click();await wait("material",2);
 await page.screenshot({path:"lab-captures/014-materia.png",fullPage:true});
 await chapter(/03 Espacio/,2);
 await root.getByRole("button",{name:"Editorial",exact:true}).click();await wait("camera",.30);
 await root.getByRole("button",{name:/Atlas/}).click();
 await root.getByRole("button",{name:/Umbral/}).click();await wait("form",2);
 assert.equal(await original.evaluate(c=>c===document.querySelector("[data-main-canvas]")),true);
 await root.getByRole("button",{name:"Cerrar atlas"}).click();await wait("form",1);
 for(const width of [390,320]){
  await page.setViewportSize({width,height:844});await page.waitForTimeout(300);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  assert.ok(await page.evaluate(()=>document.querySelector("[data-main-canvas]").getBoundingClientRect().top<document.querySelector("h1").getBoundingClientRect().top));
  if(width===390)await page.screenshot({path:"lab-captures/014-mobile.png",fullPage:true});
 }
 assert.deepEqual(errors,[]);
 console.log("PASS: Origen, cambios visibles, Atlas, canvas persistente y móvil");
}finally{await browser.close();}
