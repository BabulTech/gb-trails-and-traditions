import { notFound } from "next/navigation";
import { ArrowRight, CarFront, MapPin, Users } from "lucide-react";
import { business, cuisine, cuisineArea, destinations, guides, northernGuide, reviewed, tourism, tours, vehicles } from "../../content";
import { Catalog, Enquiry, Gallery, MealEnquiry, Rental, Showroom } from "../../interactive";
import { foodSources } from "../../food";
import { guideNotes } from "../../guide-notes";
import { photoCredits, vehicleViews } from "../../photo-names";
import { metadataFor } from "../../seo";
import { Card, HeaderText, PageIntro, path, WhatsAppButton } from "../../ui";

const sources={destinations,tours,"rent-a-car":vehicles,cuisine,guides};
type Section=keyof typeof sources;
const titles:Record<Section,string>={destinations:"Destinations",tours:"Tours","rent-a-car":"Rent a Car",cuisine:"Desi Cuisine",guides:"Travel Guides"};
export const dynamicParams=false;
export function generateStaticParams(){
 return [
  ...Object.entries(sources).flatMap(([section,items])=>items.map(item=>({section,slug:item.slug}))),
  {section:"cuisine",slug:"menu"},
 ];
}
export async function generateMetadata({params}:{params:Promise<{section:string,slug:string}>}){
 const {section,slug}=await params;
 if(section==="cuisine"&&slug==="menu")return metadataFor("Regional and Pakistani food menu","Explore traditional Gilgit-Baltistan food and Pakistani dishes.","/cuisine/menu/");
 const item=sources[section as Section]?.find(entry=>entry.slug===slug);
 return item?metadataFor(item.name,"description" in item?item.description:"details" in item?item.details:`${item.days}-day sample itinerary through ${item.stops.join(", ")}.`,path(section,slug),"image" in item?item.image:undefined):{};
}
const intro=(title:string,section:Section,description:string,image?:string)=><PageIntro title={title} eyebrow={titles[section]} description={description} image={image} parent={[titles[section],`/${section}/`]}/>;
const faq=(question:string,answer:string)=><details><summary>{question}</summary><p>{answer}</p></details>;

export default async function Detail({params}:{params:Promise<{section:string,slug:string}>}){
 const {section,slug}=await params;
 if(section==="cuisine"&&slug==="menu")return <>{intro("Regional & Pakistani food menu","cuisine","Browse dishes for your trip or dining enquiry. Prices, portions and ingredients are confirmed by the kitchen.")}<Catalog kind="cuisine"/></>;
 if(section==="destinations"){
  const place=destinations.find(item=>item.slug===slug);
  if(!place)notFound();
  const related=[...destinations.filter(item=>item.area===place.area&&item.slug!==slug),...destinations.filter(item=>item.category===place.category&&item.area!==place.area)].slice(0,3);
  const suggested=tours.filter(tour=>tour.stops.includes(place.name)||tour.stops.includes(place.area)).slice(0,3);
  const foodArea=cuisineArea(place.area);
  return <>{intro(place.name,"destinations",place.description,place.image)}<section className="wrap section detail-grid"><article className="prose"><div className="actions"><WhatsAppButton text={`Hello, I would like to visit ${place.name}. Dates: , Travellers: `} label={"Plan a trip to "+place.name}/></div><h2>What to see</h2><p>{place.visit}</p><h2>Getting there</h2><p>Plan your approach through {place.area}. Ask a local driver about the final road or footpath and how much time to allow.</p><h2>Culture and food</h2><p>Allow time to visit public spaces respectfully and ask permission before photographing residents. Consider a <a href={foodArea?"/cuisine/menu/?"+new URLSearchParams({area:foodArea}):"/cuisine/menu/"}>{foodArea?"local dishes in "+foodArea:"regional meal"}</a> as part of your visit.</p><h2>Frequently asked questions</h2>{faq("When should I go?",place.season+". Confirm the forecast and access locally.")}{faq("What transport should I choose?","Ask about the final approach before choosing a vehicle. Private transfers and guided excursions can be discussed in your enquiry.")}<p className="muted">Reviewed {reviewed} · <a href={tourism}>GB Tourism</a> · <a href={northernGuide}>PTDC regional guide</a></p></article><aside className="booking"><MapPin/><h2>Visit {place.name}</h2><p>{place.area} · {place.category}</p><p>Suggested season: {place.season}</p><a className="button green" href={`/plan-my-trip/?destination=${encodeURIComponent(place.name)}`}>Add to your trip <ArrowRight size={16}/></a></aside></section>
  {suggested.length>0&&<section className="wrap section"><HeaderText eyebrow="SAMPLE ITINERARIES" title="Trips in this area"/><div className="cards">{suggested.map(tour=><Card key={tour.slug} title={tour.name} href={path("tours",tour.slug)} tag={tour.style} image={tour.image}><p>{tour.days} days</p><WhatsAppButton text={`Hello, I would like to book the ${tour.name} tour. Dates: , Travellers: `} label="Book this tour"/></Card>)}</div></section>}
  <section className="wrap section"><HeaderText eyebrow="KEEP EXPLORING" title="Related destinations"/><div className="cards">{related.map(item=><Card key={item.slug} title={item.name} href={path("destinations",item.slug)} tag={item.area} image={item.image}/>)}</div></section></>;
 }
 if(section==="tours"){
  const tour=tours.find(item=>item.slug===slug);
  if(!tour)notFound();
  const gallery=photoCredits.filter(photo=>new Set([tour.image,...tour.stops.map(stop=>destinations.find(place=>place.name===stop)?.image)]).has(photo.image));
  const message=`Hello, I would like a quote for ${tour.name}, a ${tour.days}-day sample itinerary covering ${tour.stops.join(", ")}. Please confirm dates, transport, accommodation, meal plans and cancellation terms.`;
  return <>{intro(tour.name,"tours",`${tour.days} days · ${tour.group} travellers · Sample ${tour.style.toLowerCase()} itinerary`,tour.image)}<section className="wrap section detail-grid"><article className="prose"><h2>Highlights</h2><ul>{tour.stops.map(stop=><li key={stop}><a href={path("destinations",destinations.find(place=>place.name===stop)!.slug)}>{stop}</a></li>)}</ul><h2>Day-by-day itinerary</h2>{tour.itinerary.map((day,index)=><details key={day}><summary>Day {index+1}</summary><p>{day}</p></details>)}<h2>Inclusions and exclusions</h2><p>Ask for an itemised quote covering transport, accommodation category and meals. Confirm fuel, entry tickets, activity fees, special transfers and personal expenses separately.</p><h2>Season and difficulty</h2><p>Review each stop’s seasonal guidance. {tour.style==="Adventure"?"Discuss altitude, walking approach and fitness with your guide.":"Ask about walking and accessibility at each stop."}</p><h2>Frequently asked questions</h2>{faq("Can I change the itinerary?","Yes. Use the trip planner to share your preferred route and pace.")}{faq("What if I need to cancel?","Request the operator’s written cancellation terms before paying.")}</article>
  <aside className="booking"><h2>Book this tour</h2><WhatsAppButton text={message}/><p className="iconline"><Users size={17}/> {tour.group} travellers</p><Enquiry message={message}/><a className="text-link" href={`/plan-my-trip/?destination=${encodeURIComponent(tour.stops[0])}`}>Customise this trip <ArrowRight size={16}/></a></aside></section>
  {gallery.length>0&&<section className="wrap section"><HeaderText eyebrow="THE ROUTE IN PHOTOS" title="Trip gallery"/><Gallery photos={gallery}/></section>}
  <section className="wrap section"><HeaderText eyebrow="SAMPLE ITINERARIES" title="Related packages"/><div className="cards">{tours.filter(item=>item.slug!==slug).sort((a,b)=>Number(b.stops.some(stop=>tour.stops.includes(stop)))-Number(a.stops.some(stop=>tour.stops.includes(stop)))).slice(0,3).map(item=><Card key={item.slug} title={item.name} image={item.image} tag={item.style} href={path("tours",item.slug)}/>)}</div></section></>;
 }
 if(section==="rent-a-car"){
  const vehicle=vehicles.find(item=>item.slug===slug);
  if(!vehicle)notFound();
  return <>{intro(vehicle.name,"rent-a-car",vehicle.details)}<section className="wrap section detail-grid"><article className="prose"><div className="actions"><WhatsAppButton text={`Hello, I would like to book the ${vehicle.name}. Pickup: , Dates: `} label={"Book "+vehicle.name+" on WhatsApp"}/></div><h2>Vehicle photos</h2><Showroom views={vehicleViews[vehicle.slug]??(vehicle.image?[{label:"Reference photo",image:vehicle.image}]:[])}/><p>Example specification. Confirm seating, luggage, AC, transmission and the exact model with the operator.</p><h2>Rental enquiry</h2><Rental vehicle={vehicle}/></article><aside className="booking"><CarFront/><h2>{vehicle.type}</h2><p>{vehicle.seats} passengers · {vehicle.bags} bags</p><p>Terrain category: {vehicle.terrain}</p><p>Ask about airport pickup, driver availability, fuel, route suitability and rental conditions.</p><WhatsAppButton text={`Hello, I would like to book the ${vehicle.name}. Pickup: , Dates: `}/><p className="muted">Or call {business.phone}</p></aside></section></>;
 }
 if(section==="cuisine"){
  const dish=cuisine.find(item=>item.slug===slug);
  if(!dish)notFound();
  return <>{intro(dish.name,"cuisine",dish.description,dish.image)}<section className="wrap section detail-grid"><article className="prose"><div className="actions"><WhatsAppButton text={`Hello, I would like to order ${dish.name}. People: , Time: `} label={"Order "+dish.name+" on WhatsApp"}/></div><h2>Meal enquiry</h2>{dish.illustrated&&<p className="image-credit">AI food illustration · Presentation varies by kitchen.</p>}<p>Ask the kitchen to confirm portions, ingredients and allergens before placing an order.</p><MealEnquiry name={dish.name}/></article><aside className="booking"><h2>{dish.origin} cuisine</h2><p>{dish.category} · Availability and price on enquiry</p>{dish.areas.length>0&&<div className="food-detail-links">{dish.areas.map(area=><a key={area} href={"/cuisine/menu/?"+new URLSearchParams({area})}>{area}</a>)}</div>}<ul className="food-sources">{dish.origin==="Regional"&&foodSources.map(source=><li key={source.href}><a href={source.href}>{source.title}</a></li>)}</ul></aside></section></>;
 }
 if(section==="guides"){
  const guide=guides.find(item=>item.slug===slug);
  if(!guide)notFound();
  return <>{intro(guide.name,"guides",guide.description,guide.image)}<section className="wrap section prose">{guideNotes[guide.slug]?.map(note=><div className="guide-note" key={note.heading}><h2>{note.heading}</h2><p>{note.copy}</p></div>)}<p>Reviewed {reviewed} · <a href={northernGuide}>PTDC regional guide</a></p><div className="actions"><WhatsAppButton text="Hello, I read your travel guide and would like to plan a trip. Dates: , Travellers: " label="Plan with us on WhatsApp"/></div><a href="/plan-my-trip/" className="button green">Start a trip plan <ArrowRight size={16}/></a></section></>;
 }
 notFound();
}
