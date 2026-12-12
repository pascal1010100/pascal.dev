import {createRequire} from "node:module";
import assert from "node:assert/strict";
import {mkdirSync} from "node:fs";
mkdirSync("lab-captures",{recursive:true});
const {chromium}=createRequire(import.meta.url)(process.env.LAB_PLAYWRIGHT||"playwright");
const browser=await chromium.launch({headless:true,args:["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader"]});
try{
 const page=await browser.newPage({viewport:{width:1280,height:800},reducedMotion:"reduce"});const errors=[];page.on("pageerror",e=>{errors.push(e.message);console.error("PAGE",e.message);});page.on("console",m=>{if(m.type()==="error")console.error("BROWSER",m.text());});
 await page.goto((process.env.LAB_URL||"http://127.0.0.1:3000")+"/organismo");
 const c=page.locator("[data-fiber-canvas][data-ready=true]");try{await c.waitFor({timeout:60000});}catch(error){console.error("RENDER DIAGNOSTIC",JSON.stringify(await page.locator("[data-fiber-canvas]").evaluate(el=>({data:{...el.dataset},rect:el.getBoundingClientRect().toJSON(),hidden:document.hidden,status:el.parentElement?.dataset.renderStatus}))));await page.screenshot({path:"lab-captures/016-failure.png",fullPage:true});throw error;}const handle=await c.elementHandle();
 const wait=(key,value)=>page.waitForFunction(([k,v])=>document.querySelector("[data-fiber-canvas]")?.dataset[k]===v,[key,value.toFixed(3)],{timeout:30000});
 assert.ok(Number(await c.getAttribute("data-depth"))>0);
 assert.equal(Number(await c.getAttribute("data-triangles")),57344);
 const before=await c.screenshot();await page.screenshot({path:"lab-captures/016-forma.png",fullPage:true});
 await page.getByRole("group",{name:/Campo de fibras interactivo/}).focus();await page.keyboard.press("ArrowRight");await wait("x",.15);assert.notDeepEqual(await c.screenshot(),before);
 await page.keyboard.press("Home");await wait("x",0);
 await page.getByRole("button",{name:"Núcleo",exact:true}).click();await wait("form",1);assert.notDeepEqual(await c.screenshot(),before);
 await page.getByRole("button",{name:"Materia",exact:true}).click();await wait("scene",1);
 await page.getByRole("button",{name:"Cobre",exact:true}).click();await wait("material",1);await page.screenshot({path:"lab-captures/016-materia.png",fullPage:true});
 await page.getByRole("button",{name:"Espacio",exact:true}).click();await wait("scene",2);await page.screenshot({path:"lab-captures/016-espacio.png",fullPage:true});
 await page.getByRole("button",{name:/Atlas/}).click();await wait("atlas",1);
 await page.getByRole("button",{name:/Umbral/}).click();await wait("form",2);await page.screenshot({path:"lab-captures/016-atlas.png",fullPage:true});
 assert.equal(await handle.evaluate(x=>x===document.querySelector("[data-fiber-canvas]")),true);
 await page.getByRole("button",{name:"Cerrar atlas"}).click();await wait("atlas",0);await wait("form",1);
 for(const width of [390,320]){await page.setViewportSize({width,height:844});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));if(width===390)await page.screenshot({path:"lab-captures/016-mobile.png",fullPage:true});}
 assert.deepEqual(errors,[]);
 console.log("PASS: organism scene, material, atlas, persistent canvas, mobile");
}finally{await browser.close();}
