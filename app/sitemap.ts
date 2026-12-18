import type { MetadataRoute } from "next";
import { business, cuisine, destinations, guides, tours, vehicles } from "./content";
export const dynamic="force-static";
export default function sitemap():MetadataRoute.Sitemap {
 if(!business.url)return [];
 const routes=["/","/tours/","/destinations/","/rent-a-car/","/cuisine/","/cuisine/menu/","/plan-my-trip/","/gallery/","/guides/","/about/","/contact/","/privacy/","/terms/","/photo-credits/"];
 const detail={tours,destinations,"rent-a-car":vehicles,cuisine,guides};
 for(const [section,items] of Object.entries(detail))for(const {slug} of items)routes.push(`/${section}/${slug}/`);
 return routes.map(route=>({url:business.url+route}));
}