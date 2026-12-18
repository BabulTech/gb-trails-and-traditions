import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { spawn } from "node:child_process";
import { chromium } from "playwright";
import axe from "axe-core";

const base="http://127.0.0.1:4173";
const output="output/playwright";
await mkdir(output,{recursive:true});
const server=spawn(process.execPath,["scripts/preview.mjs"],{stdio:["ignore","pipe","inherit"],windowsHide:true});
const errors=new Set();
const diagnostics={pages:0,images:0,viewports:[],accessibility:{},interactions:[],browserErrors:[]};
let browser;
try{
 await new Promise((resolveReady,reject)=>{
  server.stdout.once("data",resolveReady);
  server.once("error",reject);
  server.once("exit",code=>reject(new Error("Preview exited: "+code)));
 });
 const files=await readdir("out",{recursive:true});
 const html=files.filter(file=>file.endsWith(".html"));
 const linkedImages=new Set();
 for(const file of html){
  const content=await readFile(resolve("out",file),"utf8");
  for(const [,link] of content.matchAll(/(?:href|src|srcSet)="(\/(?!\/)[^"?#]*)(?:[^"]*)"/gi)){
   if(link==="/")continue;
   if(link.startsWith("/images/"))linkedImages.add(link);
   const target="out"+decodeURIComponent(link)+(link.endsWith("/")?"index.html":"");
   assert(existsSync(target),`${file} references missing ${link}`);
  }
 }
 diagnostics.pages=html.length;
 diagnostics.images=linkedImages.size;
 const edge="C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
 browser=await chromium.launch(existsSync(edge)?{executablePath:edge,headless:true}:{headless:true});
 const page=await browser.newPage();
 page.on("pageerror",error=>errors.add(error.message));
 page.on("console",message=>{if(message.type()==="error")errors.add(message.text());});
 const navigate=async path=>{
  const response=await page.goto(base+path);
  assert.equal(response?.status(),200,path);
  await page.locator("main h1").waitFor();
 };
 const mainRoutes=["/","/destinations/","/tours/","/rent-a-car/","/cuisine/","/cuisine/menu/","/plan-my-trip/","/gallery/","/guides/","/about/","/contact/","/destinations/upper-kachura-lake/","/tours/skardu-escape/","/rent-a-car/toyota-prado/","/cuisine/chicken-karahi/","/guides/planning-a-family-trip-to-skardu/"];
 for(const width of [320,360,390,768,1024,1440,1920]){
  await page.setViewportSize({width,height:900});
  for(const route of width===390||width===1440?mainRoutes:["/","/destinations/","/plan-my-trip/"]){
   await navigate(route);
   const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
   assert(!overflow,`${route} overflows at ${width}px`);
   if(width===390||width===1440){
    await page.screenshot({path:`${output}/${route.replaceAll("/","-").replace(/^-|-$/g,"")||"home"}-${width}.png`,animations:"disabled"});
   }
  }
  diagnostics.viewports.push(width);
 }
 await page.setViewportSize({width:390,height:860});
 await navigate("/");
 await page.keyboard.press("Tab");
 assert.equal(await page.evaluate(()=>document.activeElement?.textContent),"Skip to content");
 await page.getByRole("button",{name:"Open menu"}).click();
 await page.getByRole("navigation",{name:"Main navigation"}).getByRole("link",{name:"Destinations"}).click();
 await page.getByRole("heading",{name:"Explore Skardu & beyond"}).waitFor();
 await page.getByLabel("Area").selectOption("Skardu");
 await page.getByRole("link",{name:"Manthal Buddha Rock",exact:true}).first().waitFor();
 diagnostics.interactions.push("Keyboard skip link, mobile menu, destination filter");

 await navigate("/tours/?destination=Skardu&days=3");
 await page.getByText("1 result",{exact:true}).waitFor();
 await page.getByLabel("Duration").selectOption("");
 await page.getByRole("checkbox",{name:"Compare"}).nth(0).check();
 await page.getByRole("checkbox",{name:"Compare"}).nth(1).check();
 await page.getByRole("button",{name:"Compare (2/3)",exact:true}).click();
 await page.getByRole("region",{name:"Tour comparison"}).or(page.locator('[aria-label="Tour comparison"]')).first().waitFor();
 diagnostics.interactions.push("Tour filters and comparison");

 await navigate("/rent-a-car/?type=4%C3%974&people=5");
 await page.getByText("3 results",{exact:true}).waitFor();
 await page.getByRole("link",{name:"Toyota Prado",exact:true}).first().click();
 await page.getByRole("button",{name:"Rear three-quarter"}).click();
 await page.getByRole("img",{name:/rear three-quarter/}).waitFor();
 const today=await page.evaluate(()=>new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Karachi"}));
 await page.getByLabel("Name",{exact:true}).fill("Test Traveller");
 await page.getByLabel("Pickup location").fill("Skardu Airport");
 await page.getByLabel("Drop-off location").fill("Skardu city");
 await page.getByLabel("Pickup date").fill(today);
 await page.getByLabel("Return date").fill("2020-01-01");
 assert.equal(await page.getByLabel("Return date").evaluate(field=>field.validity.rangeUnderflow),true);
 await page.getByLabel("Return date").fill(today);
 await page.getByRole("button",{name:"Prepare rental enquiry"}).click();
 assert.match(await page.getByLabel("Enquiry text").inputValue(),/Toyota Prado/);
 diagnostics.interactions.push("Vehicle filters, showroom, invalid rental date and rental enquiry");

 await navigate("/cuisine/menu/");
 await page.getByLabel("Category").selectOption("Pakistani");
 await page.getByRole("link",{name:"Chicken Karahi",exact:true}).first().click();
 await page.getByLabel("Portions").fill("4");
 await page.getByLabel("Dining date").fill(today);
 await page.getByRole("button",{name:"Prepare meal enquiry"}).click();
 assert.match(await page.getByLabel("Enquiry text").inputValue(),/Portions: 4/);
 diagnostics.interactions.push("Food filters, quantity and meal enquiry");

 await navigate("/plan-my-trip/");
 const next=page.getByRole("button",{name:"Continue"});
 await next.click();
 await page.getByRole("alert").getByText("Select at least one destination.").waitFor();
 await page.getByRole("checkbox",{name:"Upper Kachura Lake",exact:true}).check();
 await page.getByRole("button",{name:"Save draft",exact:true}).click();
 await page.reload();
 await page.getByRole("button",{name:"Load draft",exact:true}).click();
 assert(await page.getByRole("checkbox",{name:"Upper Kachura Lake",exact:true}).isChecked());
 await next.click();
 await page.getByLabel("Start date").fill(today);
 await next.click();
 await next.click();
 await next.click();
 await page.getByLabel("Preferred vehicle").selectOption("Toyota Prado");
 await next.click();
 await page.getByRole("checkbox",{name:"Traditional Balti dinner",exact:true}).check();
 await next.click();
 await page.getByRole("checkbox",{name:"Photography",exact:true}).check();
 await next.click();
 await page.getByRole("checkbox",{name:"Show illustrative transport and food estimate"}).check();
 assert.match(await page.getByLabel("Enquiry text").inputValue(),/Upper Kachura Lake[\s\S]+Toyota Prado[\s\S]+Traditional Balti dinner/);
 const whatsapp=page.getByRole("link",{name:"Open WhatsApp"});
 if(await whatsapp.count())assert.match(decodeURIComponent(await whatsapp.getAttribute("href")),/Upper Kachura Lake/);
 else await page.getByText("The operator’s WhatsApp number is pending.",{exact:false}).waitFor();
 diagnostics.interactions.push("Eight planner steps, draft restoration, calculator and enquiry text");

 await navigate("/gallery/");
 const imageButton=page.getByRole("button",{name:/^Enlarge /}).first();
 await imageButton.click();
 await page.getByRole("dialog").waitFor();
 await page.keyboard.press("ArrowRight");
 await page.keyboard.press("Escape");
 assert(await imageButton.evaluate(element=>document.activeElement===element));
 await page.emulateMedia({reducedMotion:"reduce"});
 await navigate("/");
 assert.equal(await page.evaluate(()=>getComputedStyle(document.documentElement).scrollBehavior),"auto");
 for(const route of ["/","/tours/","/destinations/","/rent-a-car/","/cuisine/menu/","/plan-my-trip/","/gallery/"]){
  await navigate(route);
  await page.evaluate(axe.source);
  const violations=await page.evaluate(async()=>await globalThis.axe.run(document,{runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa"]}}).then(result=>result.violations.map(({id,impact,nodes})=>({id,impact,targets:nodes.map(node=>node.target)}))));
  diagnostics.accessibility[route]=violations;
 }
 diagnostics.interactions.push("Gallery keyboard controls, focus restoration and reduced motion");
 diagnostics.browserErrors=[...errors];
 assert.equal(errors.size,0,JSON.stringify([...errors]));
 assert(Object.values(diagnostics.accessibility).every(violations=>violations.length===0),JSON.stringify(diagnostics.accessibility));
} finally {
 await browser?.close();
 server.kill();
 await writeFile(output+"/results.json",JSON.stringify(diagnostics,null,2));
 console.log(JSON.stringify(diagnostics,null,2));
}
