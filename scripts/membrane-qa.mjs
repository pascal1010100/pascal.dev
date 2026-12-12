import {createRequire} from "node:module";
import assert from "node:assert/strict";
import {mkdirSync} from "node:fs";
mkdirSync("lab-captures",{recursive:true});
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.LAB_PLAYWRIGHT||"playwright");
const browser=await chromium.launch({headless:true,args:["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader"]});
try{
 const page=await browser.newPage({viewport:{width:1280,height:800},reducedMotion:"reduce"});
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.addInitScript(()=>Object.defineProperty(navigator,"gpu",{value:undefined,configurable:true}));
 await page.goto((process.env.LAB_URL||"http://127.0.0.1:3000")+"/membrana",{waitUntil:"domcontentloaded"});
 await page.locator("canvas[data-membrane][data-ready=true]").waitFor({timeout:60000});
 assert.equal(await page.locator("[data-membrane-experience]").getAttribute("data-backend"),"WebGL 2");
 const canvas=page.locator("canvas[data-membrane]");
 const initial=await canvas.screenshot();
 await page.screenshot({path:"lab-captures/011-desktop.png",fullPage:true});
 await page.getByRole("button",{name:"Ópalo",exact:true}).click();
 await page.waitForFunction(()=>document.querySelector("[data-membrane]")?.dataset.finish==="opal");
 assert.notDeepEqual(await canvas.screenshot(),initial);
 await page.getByRole("slider").fill("0.85");
 await page.waitForFunction(()=>document.querySelector("[data-membrane]")?.dataset.tension==="0.850");
 await page.setViewportSize({width:390,height:844});
 await page.screenshot({path:"lab-captures/011-mobile.png",fullPage:true});
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 assert.deepEqual(errors,[]);
 console.log("PASS: Three.js/TSL WebGL2 fallback, material, tension, mobile");
}finally{await browser.close();}
