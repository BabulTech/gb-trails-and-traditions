import type { MetadataRoute } from "next";
import { business } from "./content";
export const dynamic="force-static";
export default function robots():MetadataRoute.Robots {
 return {rules:{userAgent:"*",...(business.url?{allow:"/"}:{disallow:"/"})},...(business.url?{sitemap:business.url+"/sitemap.xml"}:{})};
}