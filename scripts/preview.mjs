import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { createGzip } from "node:zlib";

const root=resolve("out");
const types={".html":"text/html; charset=utf-8",".css":"text/css",".js":"text/javascript",".webp":"image/webp",".avif":"image/avif",".woff2":"font/woff2",".svg":"image/svg+xml",".xml":"application/xml",".txt":"text/plain; charset=utf-8"};
const compressible=new Set([".html",".css",".js",".svg",".xml",".txt"]);
createServer(async (request,response)=>{
 try{
  const pathname=decodeURIComponent(new URL(request.url,"http://localhost").pathname);
  let file=resolve(root,"."+pathname);
  if(file!==root&&!file.startsWith(root+sep))throw new Error("Invalid path");
  let info=await stat(file);
  if(info.isDirectory()){
   file=resolve(file,"index.html");
   info=await stat(file);
  }
  if(!info.isFile())throw new Error("Not a file");
  const extension=extname(file);
  response.setHeader("Content-Type",types[extension]??"application/octet-stream");
  if(pathname.startsWith("/_next/static/"))response.setHeader("Cache-Control","public, max-age=31536000, immutable");
  const gzip=compressible.has(extension)&&/\bgzip\b/.test(request.headers["accept-encoding"]??"");
  if(compressible.has(extension))response.setHeader("Vary","Accept-Encoding");
  if(gzip)response.setHeader("Content-Encoding","gzip");
  else response.setHeader("Content-Length",info.size);
  if(request.method==="HEAD"){response.end();return;}
  const stream=createReadStream(file);
  stream.on("error",()=>response.destroy());
  if(gzip)stream.pipe(createGzip()).pipe(response);
  else stream.pipe(response);
 }catch{
  response.writeHead(404,{"Content-Type":"text/html; charset=utf-8"});
  createReadStream(resolve(root,"404.html")).on("error",()=>response.end("Not found")).pipe(response);
 }
}).listen(Number(process.env.PORT??4173),"127.0.0.1",()=>console.log("Static preview ready"));
