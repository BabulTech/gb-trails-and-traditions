import { ArrowRight, Compass, MapPin, Mountain, ImageOff } from "lucide-react";
import { business, whatsappLink } from "./content";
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
 return <><a className="wa-float" href={whatsappLink("Hello "+business.name+", I would like to book a tour / car / meal. Please share details.")} target="_blank" rel="noopener noreferrer" aria-label="Book on WhatsApp"><WhatsAppIcon/><span>Book on WhatsApp</span></a><footer><div className="wrap footer-grid"><div><Brand/><p>{business.tagline}</p><span className="iconline"><MapPin size={15}/> Gilgit-Baltistan, Pakistan</span><span className="footer-socials">{business.socials.map(s=><a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>)}</span><a href={"mailto:"+business.emails[0]}>{business.emails[0]}</a></div><div><h2>Explore</h2>{nav.slice(1).map(([label,href])=><a key={href} href={href}>{label}</a>)}</div><div><h2>Plan</h2>{[["Trip planner","plan-my-trip"],["Travel guides","guides"],["Photo gallery","gallery"],["Contact","contact"]].map(([label,url])=><a key={url} href={`/${url}/`}>{label}</a>)}</div><div><h2>Start your trip</h2><p>Put together your route, transport and dining preferences in one enquiry.</p><a className="button gold" href="/plan-my-trip/">Plan your trip <ArrowRight size={16}/></a></div></div><div className="wrap footer-bottom"><span>© 2026 {business.name}</span><div><a href="/photo-credits/">Photo credits</a><a href="/privacy/">Privacy</a><a href="/terms/">Terms</a></div></div></footer></>;
}
export function PlanningBanner(){
 return <section className="planning"><Photo image="river"/><div className="wrap"><Compass size={29}/><h2>Your journey north starts here.</h2><p>Choose your stops, set the pace and prepare one trip enquiry.</p><div className="actions"><WhatsAppButton text="Hello, I would like to plan a trip to Gilgit-Baltistan. Dates: , Travellers: "/><a className="button gold" href="/plan-my-trip/">Build your trip <ArrowRight size={17}/></a></div></div></section>;
}
export function WhatsAppIcon(){
 return <svg className="wa-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.2-.2-.5-.3Z"/></svg>;
}
export function WhatsAppButton({text,label="Book on WhatsApp",className="button whatsapp"}:{text:string,label?:string,className?:string}){
 return <a className={className} href={whatsappLink(text)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon/>{label}</a>;
}
export function WhatsAppCta({eyebrow,title,copy,text,label="Book on WhatsApp"}:{eyebrow:string,title:string,copy:string,text:string,label?:string}){
 return <section className="wrap section"><div className="wa-cta"><div><p className="eyebrow"><span/>{eyebrow}</p><h2>{title}</h2><p>{copy} Call or WhatsApp {business.phone}.</p></div><WhatsAppButton text={text} label={label}/></div></section>;
}
