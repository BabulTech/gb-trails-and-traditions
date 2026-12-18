import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { business, culture, cuisine, dining, guides, reviewed } from "../content";
import { foodAreas, foodGuides } from "../food";
import { Catalog, Gallery, Planner, SeasonExplorer } from "../interactive";
import { photoCredits, photoNames } from "../photo-names";
import { metadataFor } from "../seo";
import { Card, HeaderText, PageIntro, path, Photo, PlanningBanner, WhatsAppButton, WhatsAppCta } from "../ui";

const pages:Record<string,{title:string,eyebrow:string,description:string,image?:string}> = {
 tours:{title:"Gilgit-Baltistan tour packages",eyebrow:"TOURS & EXPERIENCES",description:"Compare sample itineraries for lake days, heritage visits and mountain adventures. Every trip is quoted individually.",image:"river"},
 destinations:{title:"Explore Skardu & beyond",eyebrow:"DESTINATION EXPLORER",description:"From the Kachura lakes and Skardu’s old fort to the valleys and highlands of Gilgit-Baltistan.",image:"satpara"},
 "rent-a-car":{title:"Rent a car in Skardu",eyebrow:"MOUNTAIN TRANSPORT",description:"Toyota Vitz and Audi available for airport pickups, town trips and VIP travel. Book instantly on WhatsApp.",image:photoNames.audi?"audi":undefined},
 cuisine:{title:"Taste Gilgit-Baltistan",eyebrow:"DESI CUISINE",description:"Explore regional dishes, Pakistani favourites and the meals you can add to a trip enquiry.",image:photoNames.karahi?"karahi":undefined},
 "plan-my-trip":{title:"Build your GB adventure",eyebrow:"PERSONALISED TRIP PLANNER",description:"Choose your route, vehicle and meals, then prepare one enquiry for your whole group."},
 gallery:{title:"Through the mountain lens",eyebrow:"PHOTO GALLERY",description:"Authentic views from Skardu, Baltistan and beyond. Open any photograph for a closer look."},
 guides:{title:"Travel guides",eyebrow:"FIELD NOTES",description:"Plan for the season, choose your stops and get ready for a journey through the north."},
 about:{title:"About "+business.name,eyebrow:"ABOUT",description:business.tagline},
 contact:{title:"Get in touch",eyebrow:"CONTACT",description:"Prepare an enquiry for a private trip, vehicle rental or a traditional meal."},
 privacy:{title:"Privacy",eyebrow:"SITE INFORMATION",description:"How this trip planning site handles your information."},
 terms:{title:"Terms",eyebrow:"SITE INFORMATION",description:"How to use the sample catalogues and prepare an enquiry."},
 "photo-credits":{title:"Photo credits",eyebrow:"GALLERY",description:"Photographers, original sources and reuse terms for the images used on this site."},
};
export function generateStaticParams(){return Object.keys(pages).map(section=>({section}));}
export const dynamicParams=false;
export async function generateMetadata({params}:{params:Promise<{section:string}>}){
 const {section}=await params;
 const page=pages[section];
 return page?metadataFor(page.title,page.description,`/${section}/`,page.image):{};
}
export default async function SectionPage({params}:{params:Promise<{section:string}>}){
 const {section}=await params;
 const page=pages[section];
 if(!page)notFound();
 const article=(children:React.ReactNode)=><section className="wrap section prose">{children}</section>;
 return <><PageIntro {...page}/>
 {section==="tours"&&<><WhatsAppCta eyebrow="BOOK YOUR TOUR" title="Book a tour in one message." copy={"Tell us the tour, dates and number of travellers. "+business.owner+" will send you a full quote."} text="Hello, I would like to book a tour. Tour: , Dates: , Travellers: "/><Catalog kind="tours"/></>}
 {section==="destinations"&&<><WhatsAppCta eyebrow="VISIT WITH US" title="Want to visit these places?" copy="Send us the places you want to see and your dates. We arrange the transport, stays and guide." text="Hello, I would like to visit: . Dates: , Travellers: " label="Plan on WhatsApp"/><Catalog kind="destinations"/><section className="wrap section"><HeaderText eyebrow="SEASONAL EXPLORER" title="Choose the time of year"/><SeasonExplorer/></section></>}
 {section==="rent-a-car"&&<><section className="wrap section"><div className="wa-cta"><div><p className="eyebrow"><span/>BOOK IN ONE MESSAGE</p><h2>Need a car? Message us on WhatsApp.</h2><p>Tell us your pickup point, dates and car. {business.owner} will confirm availability and the rate. Call or WhatsApp {business.phone}.</p></div><WhatsAppButton text={"Hello, I would like to rent a car (Toyota Vitz or Audi). Pickup: , Dates: "}/></div></section><Catalog kind="rent-a-car"/></>}
 {section==="cuisine"&&<><WhatsAppCta eyebrow="ORDER OR RESERVE" title="Order food or book a table." copy="Send the dishes, number of people and time. We confirm the price and availability." text="Hello, I would like to order / reserve. Dishes: , People: , Time: " label="Order on WhatsApp"/><section className="wrap section"><HeaderText eyebrow="AT THE TABLE" title="From our mountain kitchens" description="Explore regional dishes and ask about servings, ingredients and availability before making plans."><a className="button green" href="/cuisine/menu/">Explore the menu <ArrowRight size={16}/></a></HeaderText><div className="food-atlas">{foodAreas.map(area=>{const {dish,note}=foodGuides[area];const item=cuisine.find(entry=>entry.name===dish)!;return <a key={area} className="food-region" href={"/cuisine/menu/?"+new URLSearchParams({area})}><Photo image={item.image} alt=""/><div><h3>{area}</h3><p>{note}</p>{item.illustrated&&<span className="image-credit">AI food illustration</span>}</div></a>;})}</div><h2 className="dining-heading">Dining experiences</h2><div className="notes">{dining.map(name=><article key={name}><h3>{name}</h3><p>Proposed experience · Availability pending</p></article>)}</div><p className="muted"><a href={culture}>GB Tourism cultural overview</a> · Reviewed {reviewed}</p></section></>}
 {section==="plan-my-trip"&&<Planner/>}
 {section==="gallery"&&<section className="wrap section"><Gallery photos={photoCredits.filter(photo=>photo.kind==="destination")}/><p><a href="/photo-credits/" className="text-link">View photo credits <ArrowRight size={16}/></a></p></section>}
 {section==="guides"&&<WhatsAppCta eyebrow="ASK AN EXPERT" title="Questions about your trip?" copy="Ask us anything about routes, weather, food or transport." text="Hello, I have a question about travelling in Gilgit-Baltistan: " label="Ask on WhatsApp"/>}
 {section==="guides"&&<section className="wrap section cards">{guides.map(guide=><Card key={guide.slug} title={guide.name} image={guide.image} href={path("guides",guide.slug)} tag="Travel guide"><p>{guide.description}</p></Card>)}</section>}
 {section==="about"&&article(<><div className="actions"><WhatsAppButton text="Hello, I would like to book with GB Trails & Traditions."/></div><h2>One enquiry for the whole journey</h2><p>{business.name} brings together regional travel planning, mountain transport and traditional cuisine. Start with a place you want to visit, then add the vehicle and meals you want to enquire about.</p><div className="owner-card"><img src={business.ownerPhoto} alt={business.owner} width={120} height={120}/><div><p className="eyebrow"><span/>OWNER</p><h3>{business.owner}</h3>{business.emails.map(email=><a key={email} href={"mailto:"+email}>{email}</a>)}<div className="socials">{business.socials.map(s=><a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>)}</div></div></div><p>The tour catalogue contains proposed itineraries. Fleet, dining services and operating details await confirmation.</p><a className="button green" href="/plan-my-trip/">Plan your trip <ArrowRight size={16}/></a></>)}
 {section==="contact"&&article(<><h2>Trip and transport enquiries</h2><div className="owner-card"><img src={business.ownerPhoto} alt={business.owner} width={120} height={120}/><div><p className="eyebrow"><span/>OWNER</p><h3>{business.owner}</h3>{business.emails.map(email=><a key={email} href={"mailto:"+email}>{email}</a>)}<div className="socials">{business.socials.map(s=><a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>)}</div></div></div><p>{business.whatsapp?"Send a WhatsApp message or use the planner to prepare your itinerary.":"Email or message "+business.owner+" directly, or use the planner to prepare and copy your enquiry."}</p><div className="actions"><WhatsAppButton text="Hello, I would like to book a tour / car / meal. Please share details."/><a className="button green" href="/plan-my-trip/">Open the trip planner <ArrowRight size={16}/></a>{business.whatsapp&&<a className="button outline" href={`https://wa.me/${business.whatsapp}`}>WhatsApp</a>}</div></>)}
 {section==="privacy"&&article(<><h2>Trip drafts</h2><p>Trip details stay in the browser during planning. Using Save draft stores your selections in this browser’s local storage. Use Remove saved draft to delete the stored copy.</p><h2>Enquiries</h2><p>Copy enquiry sends the text to your clipboard. If a WhatsApp contact is configured, choosing WhatsApp passes the prepared text to that service for you to review and send.</p></>)}
 {section==="terms"&&article(<><h2>Quotations and confirmation</h2><p>Sample trips, vehicles and dishes are provided for planning. Ask the operator for availability, prices, supplier terms and cancellation conditions before committing to travel or making any payment.</p><h2>Seasonal access</h2><p>Confirm current travel conditions before departure. Route, timing, park access and vehicle requirements can change with the season and weather.</p></>)}
 {section==="photo-credits"&&article(<ul className="credits">{photoCredits.map(photo=><li key={photo.image}><strong>{photo.name}</strong> · {photo.author} · <a href={photo.source}>Wikimedia Commons original</a> · <a href={photo.licenseUrl}>{photo.license}</a> · Resized and format-converted.</li>)}</ul>)}
 {["tours","destinations","cuisine","rent-a-car","guides"].includes(section)&&<PlanningBanner/>}
 </>;
}
