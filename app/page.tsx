import { ArrowDown, ArrowRight, Camera, CarFront, Compass, MapPin, Mountain, Route, Utensils } from "lucide-react";
import { business, destinations, guides, tours } from "./content";
import { metadataFor } from "./seo";
import { Finder, SeasonExplorer } from "./interactive";
import { Card, HeaderText, path, Photo, PlanningBanner, WhatsAppButton } from "./ui";

export const metadata = metadataFor("Skardu & Gilgit-Baltistan Travel","Explore Skardu, the Karakoram and Baltistan through regional tours, private transport and traditional food.","/","upper-kachura");
const featured = ["Upper Kachura Lake","Deosai Plains","Katpana Cold Desert"];
export default function Home(){
 return <>
 <section className="hero"><div className="hero-image"><Photo image="upper-kachura" priority/></div><div className="wrap hero-inner">
 <p className="eyebrow"><span/> THE PAKISTANI HIMALAYA & KARAKORAM</p>
 <h1>Go where the<br/>mountains <em>call.</em></h1>
 <p className="hero-lead">Discover Skardu and Gilgit-Baltistan through extraordinary landscapes, mountain journeys and the flavours of home.</p>
 <div className="actions"><a className="button gold" href="/tours/">Explore tours <ArrowRight size={18}/></a><a className="button outline-light" href="/plan-my-trip/">Build your own trip</a></div>
 <div className="hero-bottom"><a href="#finder" className="scroll-link"><ArrowDown size={16}/> Explore the north</a><span><MapPin size={17}/> Upper Kachura Lake, Skardu</span></div>
 </div></section>
 <div className="wrap finder-wrap" id="finder"><Finder/></div>
 <section className="wrap section"><HeaderText eyebrow="THE DESTINATION COLLECTION" title="Start your journey in Skardu." description="Find glacial lakes, highland meadows and sand dunes between mountain ranges."><a className="text-link" href="/destinations/">All destinations <ArrowRight size={17}/></a></HeaderText>
 <div className="destination-grid">{featured.map((name)=>{const place=destinations.find(item=>item.name===name)!;return <a key={name} className="destination-tile" href={path("destinations",place.slug)}><Photo image={place.image}/><div><span><MapPin size={13}/>{place.area}</span><h3>{place.name}</h3></div><span className="tile-arrow"><ArrowRight size={19}/></span></a>;})}</div></section>
 <section className="service-band"><div className="wrap section"><HeaderText eyebrow="TRAVEL YOUR WAY" title="Three ways into the north."/>
 <div className="service-grid"><article className="service-feature"><Photo image="basho"/><div><Mountain size={28}/><h3>Follow the mountain roads.</h3><p>From short Skardu escapes to longer journeys across Gilgit-Baltistan.</p><a className="button gold" href="/tours/">Find your tour <ArrowRight size={16}/></a></div></article><div className="service-side"><article><CarFront size={29}/><h3>Get there in comfort.</h3><p>Toyota Vitz and Audi for airport pickups, town trips and VIP travel.</p><WhatsAppButton text="Hello, I would like to rent a car (Toyota Vitz or Audi). Pickup: , Dates: " label="Book a car on WhatsApp"/></article><article><Utensils size={28}/><h3>Pull up a chair.</h3><p>Explore Balti and Hunza dishes and add a traditional meal to your trip enquiry.</p><a className="text-link" href="/cuisine/">Discover local food <ArrowRight size={16}/></a></article></div></div></div></section>
 <section className="wrap section"><HeaderText eyebrow="SAMPLE ITINERARIES" title="Find a trip worth taking." description="Use these itineraries as a starting point. Ask for dates, inclusions and a quote."><a href="/tours/" className="text-link">Browse all tours <ArrowRight size={17}/></a></HeaderText><div className="cards">{tours.slice(0,6).map(tour=><Card key={tour.slug} title={tour.name} image={tour.image} href={path("tours",tour.slug)} tag={tour.style}><p className="iconline"><Route size={15}/> {tour.days} days · {tour.group} travellers</p><p>{tour.stops.join(" · ")}</p><p className="muted">Transport, stays and meals by quote</p></Card>)}</div></section>
 <section className="season-band"><div className="wrap section"><HeaderText eyebrow="A YEAR IN THE MOUNTAINS" title="There’s a season for every journey."/><SeasonExplorer/></div></section>
 <section className="wrap section"><HeaderText eyebrow="FIELD NOTES" title="Before you head north."><a href="/guides/" className="text-link">All travel guides <ArrowRight size={17}/></a></HeaderText><div className="notes">{guides.slice(0,3).map((guide,i)=><a href={path("guides",guide.slug)} key={guide.slug}>{i===0?<Compass/>:i===1?<Camera/>:<Utensils/>}<h3>{guide.name}</h3><ArrowRight size={17}/></a>)}</div></section>
 <PlanningBanner/>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"Organization",name:business.name,...(business.url?{url:business.url}:{})}).replace(/</g,"\\u003c")}}/>
 </>;
}