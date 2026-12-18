import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/playfair-display";
import "./style.css";
import { business } from "./content";
import { Navigation } from "./interactive";
import { Footer } from "./ui";

export const metadata:Metadata = {
 icons: {icon:"/icon.svg"},
 title:{default:business.name+" | Skardu & Gilgit-Baltistan Travel",template:"%s | "+business.name},
 description:"Explore Skardu and Gilgit-Baltistan with sample tours, mountain transport options and traditional food experiences.",
 ...(business.url?{metadataBase:new URL(business.url)}:{}),
};
export default function Layout({children}:{children:React.ReactNode}){
 return <html lang="en"><body><a className="skip" href="#main">Skip to content</a><Navigation/><main id="main">{children}</main><Footer/></body></html>;
}