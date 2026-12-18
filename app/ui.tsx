import { ArrowRight, Compass, MapPin, Mountain, ImageOff } from "lucide-react";
import { business } from "./content";
import { photoNames } from "./photo-names";

export const nav = [["Home","/"],["Tours","/tours/"],["Destinations","/destinations/"],["Rent a Car","/rent-a-car/"],["Desi Cuisine","/cuisine/"],["About","/about/"]];
export const path = (section:string,slug:string) => `/${section}/${slug}/`;

export function Brand(){
 return <a href="/" className="brand" aria-label={business.name + " home"}><span className="brand-icon"><Mountain size={25}/></span><span>GB Trails <i>&</i><br/><small>TRADITIONS</small></span></a>;
}
export function Photo({image,alt,priority=false}:{image:string,alt?:string,priority?:boolean}){
 if(!image) return <div className="missing"><ImageOff size={24}/><span>Photo pending</span></div>;
 const avif = image === "reflection";
 return <picture>
  <source media="(max-width: 620px)" srcSet={avif?"/images/fairy-hero-mobile.avif":`/images/${image}-small.webp`}/>
  {/* Images are statically pre-optimised and served directly. */}
  <img src={avif?"/images/fairy-hero-desktop.avif":`/images/${image}.webp`} alt={alt ?? photoNames[image] ?? ""} width={1440} height={900} loading={priority?"eager":"lazy"} fetchPriority={priority?"high":"auto"}/>
 </picture>;
}
export function HeaderText({eyebrow,title,description,children}:{eyebrow:string,title:string,description?:string,children?:React.ReactNode}){
 return <div className="section-head"><div><p className="eyebrow"><span/>{eyebrow}</p><h2>{title}</h2>{description&&<p className="lead">{description}</p>}</div>{children}</div>;
}
export function Card({title,image,href,tag,children}:{title:string,image:string,href:string,tag:string,children?:React.ReactNode}){
 return <article className="card"><div className="card-photo"><Photo image={image}/><span className="chip">{tag}</span></div><div className="card-body"><h3><a href={href}>{title}</a></h3>{children}<a className="text-link" href={href}>Explore <ArrowRight size={15}/></a></div></article>;
}
export function PageIntro({title,eyebrow,description,image,parent}:{title:string,eyebrow:string,description:string,image?:string,parent?:[string,string]}){
 return <div className={image?"page-intro photo-intro":"page-intro"}>{image&&<div className="intro-photo"><Photo image={image} priority/></div>}<div className="wrap intro-copy"><nav aria-label="Breadcrumb" className="crumb"><a href="/">Home</a><span>/</span>{parent&&<><a href={parent[1]}>{parent[0]}</a><span>/</span></>}<span aria-current="page">{title}</span></nav><p className="eyebrow"><span/>{eyebrow}</p><h1>{title}</h1><p>{description}</p></div></div>;
}
export function Footer(){
 return <footer><div className="wrap footer-grid"><div><Brand/><p>{business.tagline}</p><span className="iconline"><MapPin size={15}/> Gilgit-Baltistan, Pakistan</span><span className="footer-socials">{business.socials.map(s=><a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>)}</span><a href={"mailto:"+business.emails[0]}>{business.emails[0]}</a></div><div><h2>Explore</h2>{nav.slice(1).map(([label,href])=><a key={href} href={href}>{label}</a>)}</div><div><h2>Plan</h2>{[["Trip planner","plan-my-trip"],["Travel guides","guides"],["Photo gallery","gallery"],["Contact","contact"]].map(([label,url])=><a key={url} href={`/${url}/`}>{label}</a>)}</div><div><h2>Start your trip</h2><p>Put together your route, transport and dining preferences in one enquiry.</p><a className="button gold" href="/plan-my-trip/">Plan your trip <ArrowRight size={16}/></a></div></div><div className="wrap footer-bottom"><span>© 2026 {business.name}</span><div><a href="/photo-credits/">Photo credits</a><a href="/privacy/">Privacy</a><a href="/terms/">Terms</a></div></div></footer>;
}
export function PlanningBanner(){
 return <section className="planning"><Photo image="river"/><div className="wrap"><Compass size={29}/><h2>Your journey north starts here.</h2><p>Choose your stops, set the pace and prepare one trip enquiry.</p><a className="button gold" href="/plan-my-trip/">Build your trip <ArrowRight size={17}/></a></div></section>;
}