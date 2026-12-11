import { createRequire } from "node:module";
import assert from "node:assert/strict";
const require=createRequire(import.meta.url);
const { chromium }=require(process.env.LAB_PLAYWRIGHT || "playwright");
const browser=await chromium.launch({headless:true,args:["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader"]});
try {
  const page=await browser.newPage({viewport:{width:1280,height:800},reducedMotion:"reduce"});
  const errors=[];page.on("pageerror",e=>errors.push(e.message));
  await page.goto(process.env.LAB_URL || "http://127.0.0.1:3000",{waitUntil:"domcontentloaded",timeout:30000});
  await page.getByRole("button",{name:/02 Materia/}).click();
  const canvas=page.locator("canvas[data-ready=true]");
  await canvas.waitFor({state:"visible",timeout:20000});
  const mineral=await canvas.screenshot();
  await page.getByRole("button",{name:"Cobre",exact:true}).click();
  await page.waitForTimeout(500);
  const copper=await canvas.screenshot();
  await page.getByRole("button",{name:"Perla",exact:true}).click();
  await page.waitForTimeout(500);
  const pearl=await canvas.screenshot();
  assert.notDeepEqual(mineral,copper);assert.notDeepEqual(copper,pearl);
  console.log("PASS: shader WebGL inicializado y cambios visibles de material");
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
