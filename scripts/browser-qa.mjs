import { createRequire } from "node:module";
import assert from "node:assert/strict";
const require=createRequire(import.meta.url);
const { chromium }=require(process.env.LAB_PLAYWRIGHT || "playwright");
const browser=await chromium.launch({headless:true,args:["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader"]});
try {
  const page=await browser.newPage({viewport:{width:1280,height:800},reducedMotion:"reduce"});
  const errors=[];page.on("pageerror",e=>errors.push(e.message));
  // Preserve the GPU buffer only for pixel validation in this test.
  await page.addInitScript(() => { const original=HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext=function(type,options){return original.call(this,type,type==="webgl"?{...options,preserveDrawingBuffer:true}:options);}; });
  await page.goto(process.env.LAB_URL || "http://127.0.0.1:3000",{waitUntil:"domcontentloaded",timeout:30000});
  await page.getByRole("button",{name:/02 Materia/}).click();
  const canvas=page.locator("canvas[data-ready=true]");
  await canvas.waitFor({state:"visible",timeout:20000});
  const pixels=()=>canvas.evaluate(c=>{const gl=c.getContext("webgl");const data=new Uint8Array(c.width*c.height*4);gl.readPixels(0,0,c.width,c.height,gl.RGBA,gl.UNSIGNED_BYTE,data);let opaque=0,hash=2166136261;for(let i=0;i<data.length;i+=4){if(data[i+3])opaque++;for(let k=0;k<4;k++)hash=Math.imul(hash^data[i+k],16777619);}return {opaque,hash:hash>>>0,error:gl.getError()};});
  const mineral=await pixels();
  await page.getByRole("button",{name:"Cobre",exact:true}).click();
  await page.waitForTimeout(500);
  const copper=await pixels();
  await page.getByRole("button",{name:"Perla",exact:true}).click();
  await page.waitForTimeout(500);
  const pearl=await pixels();
  assert.ok([mineral,copper,pearl].every(p=>p.opaque>1000&&p.error===0),JSON.stringify([mineral,copper,pearl]));
  assert.equal(new Set([mineral.hash,copper.hash,pearl.hash]).size,3);
  console.log('Pixels:',JSON.stringify([mineral,copper,pearl]));
  console.log("PASS: shader WebGL inicializado y cambios visibles de material");
  await page.getByRole("button",{name:/01 Forma/}).click();
  await page.getByRole("button",{name:"Pliegue",exact:true}).click();
  await page.waitForTimeout(500);const fold=await pixels();
  await page.getByRole("button",{name:"Núcleo",exact:true}).click();
  await page.waitForTimeout(500);const core=await pixels();
  await page.getByRole("button",{name:"Membrana",exact:true}).click();
  await page.waitForTimeout(500);const ribbon=await pixels();
  assert.ok([fold,core,ribbon].every(p=>p.opaque>1000&&p.error===0),JSON.stringify([fold,core,ribbon]));
  assert.equal(new Set([fold.hash,core.hash,ribbon.hash]).size,3);
  assert.equal(new Set([fold.opaque,core.opaque,ribbon.opaque]).size,3);
  console.log("PASS: tres geometrías con siluetas y píxeles distintos",JSON.stringify([fold,core,ribbon]));
  await page.getByRole("button",{name:/03 Espacio/}).click();
  await page.getByRole("button",{name:"Inmersiva",exact:true}).click();
  await page.getByRole("button",{name:"Editar contenido"}).click();
  await page.getByLabel("Título").fill("Una aplicación viva");
  await page.getByRole("button",{name:"Ver composición"}).click();
  await page.getByRole("heading",{name:"Una aplicación viva"}).waitFor();
  for(const width of [390,320]){
    await page.setViewportSize({width,height:780});
    await page.waitForTimeout(150);
    const dimensions=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth}));
    assert.ok(dimensions.scroll<=dimensions.width+1,JSON.stringify(dimensions));
  }
  assert.deepEqual(errors,[]);
  console.log("PASS: composición, contenido, reflow y sin excepciones JS");
  await page.close();
} finally {await browser.close();}
