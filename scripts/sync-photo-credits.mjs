import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const baseline = JSON.parse(await readFile(new URL("scripts/initial-photo-sources.json",root),"utf8"));
const additions = JSON.parse(await readFile(new URL("scripts/photo-sources.json",root),"utf8"));
const records = [...baseline,...additions].filter(([image])=>existsSync(new URL(`public/images/${image==="reflection"?"fairy-hero-desktop.avif":image+".webp"}`,root))).map(([image,name,file,author,version,kind="destination"])=>{
 const source="https://commons.wikimedia.org/wiki/File:"+encodeURIComponent(file.replaceAll(" ","_"));
 return {image,name,author,kind,source,license:version==="PD"?"Public domain":version==="CC0"?"CC0 1.0":version==="BY-3.0"?"CC BY 3.0":"CC BY-SA "+version,licenseUrl:version==="PD"?source:version==="CC0"?"https://creativecommons.org/publicdomain/zero/1.0/":version==="BY-3.0"?"https://creativecommons.org/licenses/by/3.0/":`https://creativecommons.org/licenses/by-sa/${version}/`};
});
const assets = `// Generated from the image source manifests.\nexport const photoCredits = ${JSON.stringify(records,null,2)};\nexport const photoNames:Record<string,string> = Object.fromEntries(photoCredits.map(photo=>[photo.image,photo.name]));\nexport const vehicleViews:Record<string,{label:string,image:string}[]> = { "toyota-prado": ${JSON.stringify([{label:"Front three-quarter",image:"prado-front"},{label:"Rear three-quarter",image:"prado-rear"},{label:"Interior (same generation)",image:"prado-interior"}].filter(view=>records.some(record=>record.image===view.image)))} };\n`;
await writeFile(new URL("app/photo-names.ts",root),assets);
const rows=records.map(record=>{
 const files=record.image==="reflection"?"fairy-hero-desktop.avif, fairy-hero-mobile.avif, reflection.webp, reflection-small.webp":`${record.image}.webp, ${record.image}-small.webp`;
 return `| ${files} | ${record.name} | ${record.author} | [Original](${record.source}) | [${record.license}](${record.licenseUrl}) |`;
});
await writeFile(new URL("ASSET_CREDITS.md",root),`# Asset credits\n\nAll photography is stored under public/images. Files are resized and format-converted. CC BY-SA adaptations retain the applicable original license. Retain the creator, source, license and modification information when redistributing. Vehicle and food photographs illustrate models or dishes and represent reference photography.\n\n| Local files | Subject and location | Photographer | Source | Licence |\n|---|---|---|---|---|\n${rows.join("\n")}\n\nManrope and Playfair Display are served locally via Fontsource under their bundled SIL Open Font License.\n`);
