import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const entries=JSON.parse(await readFile(new URL("./photo-sources.json",import.meta.url),"utf8"));
for(const [image,,file] of entries){
 const target=suffix=>new URL(`../public/images/${image}${suffix}.webp`,import.meta.url);
 if(existsSync(target(""))&&existsSync(target("-small")))continue;
 const filename=file.replaceAll(" ","_");
 const hash=createHash("md5").update(filename).digest("hex");
 const location=`${hash[0]}/${hash.slice(0,2)}/${encodeURIComponent(filename)}`;
 const base="https://upload.wikimedia.org/wikipedia/commons/";
 for(const url of [base+location,base+"thumb/"+location+"/960px-"+encodeURIComponent(filename),base+"thumb/"+location+"/1280px-"+encodeURIComponent(filename)]){
  try{
   const response=await fetch(url,{signal:AbortSignal.timeout(22000),headers:{"User-Agent":"GBTrailsTraditions/1.0 editorial image sourcing"}});
   if(!response.ok)throw new Error("HTTP "+response.status);
   const input=Buffer.from(await response.arrayBuffer());
   await Promise.all([["",1440],["-small",600]].map(async ([suffix,width])=>{
    const output=await sharp(input).rotate().resize({width,withoutEnlargement:true}).webp({quality:83}).toBuffer();
    await writeFile(target(suffix),output);
   }));
   console.log("Optimised",image);
   break;
  }catch(error){console.error(image,error.message);}
 }
 if(!existsSync(target("")))process.exitCode=1;
}
