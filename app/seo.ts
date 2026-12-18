import type { Metadata } from "next";
import { business } from "./content";
export function metadataFor(title:string,description:string,path:string,image?:string):Metadata{
 const url=business.url?business.url+path:undefined;
 return {title,description,...(url?{alternates:{canonical:url}}:{}),openGraph:{title,description,url,type:"website",images:image&&business.url?[business.url+"/images/"+image+".webp"]:undefined}};
}