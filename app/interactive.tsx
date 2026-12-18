"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight, CarFront, Check, Compass, Menu, Search, Utensils, X } from "lucide-react";
import { WhatsAppButton } from "./ui";
import { business, cuisine, destinations, dining, seasons, tours, vehicles } from "./content";
import { foodAreas } from "./food";
import { Brand, Card, nav, path, Photo } from "./ui";

export function Navigation(){
 const pathname=usePathname();
 const [open,setOpen]=useState(false);
 const [scrolled,setScrolled]=useState(false);
 useEffect(()=>{
  const update=()=>setScrolled(window.scrollY>40);
  update();
  window.addEventListener("scroll",update,{passive:true});
  return ()=>window.removeEventListener("scroll",update);
 },[]);
 const home=pathname==="/";
 return <header className={home&&!scrolled&&!open?"site-header transparent":"site-header solid"}><div className="header-wrap"><Brand/><button type="button" className="menu-toggle" aria-expanded={open} aria-controls="site-nav" aria-label={open?"Close menu":"Open menu"} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button><nav id="site-nav" className={open?"nav open":"nav"} aria-label="Main navigation" onKeyDown={event=>{if(event.key==="Escape")setOpen(false);}}>{nav.map(([name,href])=><a key={href} onClick={()=>setOpen(false)} href={href} aria-current={pathname===href?"page":undefined}>{name}</a>)}<a href="/plan-my-trip/" className="button gold mobile-plan" onClick={()=>setOpen(false)}>Plan your trip <ArrowRight size={16}/></a></nav><WhatsAppButton className="button whatsapp desktop-plan" text={"Hello "+business.name+", I would like to book a tour / car / meal. Please share details."}/></div></header>;
}

function Select({label,name,options,placeholder="Any",value,onChange}:{label:string,name?:string,options:(string|[string,string])[],placeholder?:string,value?:string,onChange?:(value:string)=>void}){
 return <label>{label}<select name={name} value={value} onChange={onChange?event=>onChange(event.target.value):undefined}><option value="">{placeholder}</option>{options.map(option=>{const [key,text]=typeof option==="string"?[option,option]:option;return <option key={key} value={key}>{text}</option>;})}</select></label>;
}
function localDate(){
 return new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Karachi"});
}
const peopleOptions=[["1","1 traveller"],["2","2 travellers"],["4","4 travellers"],["6","6 travellers"],["8","8 travellers"],["10","10 travellers"]] as [string,string][];
const months=Array.from({length:12},(_, i)=>new Intl.DateTimeFormat("en",{month:"long",timeZone:"UTC"}).format(new Date(Date.UTC(2026,i,1))));
const unique=(items:string[])=>Array.from(new Set(items));
const tabs=[{label:"Find a tour",icon:Compass},{label:"Rent a car",icon:CarFront},{label:"Explore food",icon:Utensils}];

export function Finder(){
 const [tab,setTab]=useState(0);
 const today=useTravelDate();
 return <div className="finder"><div className="finder-tabs" aria-label="Travel finder">{tabs.map(({label,icon:Icon},i)=><button key={label} type="button" aria-pressed={i===tab} onClick={()=>setTab(i)}><Icon size={18}/>{label}</button>)}</div>
 <form className="finder-form" key={tab} action={["/tours/","/rent-a-car/","/cuisine/menu/"][tab]}>{tab===0?<><Select name="destination" label="Destination" placeholder="Where to?" options={unique(tours.flatMap(tour=>tour.stops))}/><Select name="month" label="Travel month" placeholder="Any month" options={months}/><Select name="people" label="Travellers" placeholder="Group size" options={peopleOptions}/><Select name="days" label="Duration" placeholder="Any duration" options={["3","4","5","7"]}/></>:tab===1?<><Select label="Pickup location" name="pickup" options={["Skardu Airport","Skardu city","Gilgit Airport","Gilgit city"]}/><label>Pickup date<input name="start" type="date" min={today||undefined}/></label><Select label="Passengers" name="people" options={peopleOptions}/><Select label="Vehicle preference" name="type" options={unique(vehicles.map(vehicle=>vehicle.type))}/></>:<><Select name="filter" label="Cuisine" options={["Regional","Pakistani","Breakfast","Main course","Drinks"]}/><label>Guests<input name="people" type="number" min="1" max="40" placeholder="Group size"/></label><Select name="preference" label="Dining preference" options={["Dine-in","Group meal","With a tour","Takeaway enquiry"]}/></>}<button className="button green" type="submit"><Search size={17}/>{["Find tours","Find vehicles","See menu"][tab]}</button></form></div>;
}

export function SeasonExplorer(){
 const [index,setIndex]=useState(0);
 const season=seasons[index];
 return <div className="season-explorer"><div className="season-buttons" aria-label="Season">{seasons.map((item,i)=><button key={item.name} type="button" aria-pressed={i===index} onClick={()=>setIndex(i)}>{item.name}</button>)}</div><div className="season-panel" key={season.name}><figure><Photo image={season.image}/>{season.image&&<figcaption>{season.location}</figcaption>}</figure><div><p className="eyebrow"><span/>{season.months}</p><h3>{season.name} in the north</h3><p>{season.note}</p><p>Road and park access depend on weather and season.</p><ul>{season.stops.map(stop=><li key={stop}><a className="text-link" href={path("destinations",destinations.find(place=>place.name===stop)!.slug)}>{stop} <ArrowRight size={15}/></a></li>)}</ul></div></div></div>;
}

function watchHistory(callback:()=>void){
 window.addEventListener("popstate",callback);
 return ()=>window.removeEventListener("popstate",callback);
}
const readQuery=()=>window.location.search;
const emptySnapshot=()=>"";
function useQuery(){
 const search=useSyncExternalStore(watchHistory,readQuery,emptySnapshot);
 return useMemo(()=>new URLSearchParams(search),[search]);
}
function useTravelDate(){
 return useSyncExternalStore(watchHistory,localDate,emptySnapshot);
}
export function Catalog({kind}:{kind:"destinations"|"tours"|"rent-a-car"|"cuisine"}){
 const query=useQuery();
 return <CatalogResults key={query?.toString()??""} kind={kind} query={query}/>;
}

function CatalogResults({kind,query}:{kind:"destinations"|"tours"|"rent-a-car"|"cuisine",query?:URLSearchParams}){
 const [search,setSearch]=useState("");
 const [filter,setFilter]=useState(query?.get(kind==="tours"?"destination":kind==="rent-a-car"?"type":"filter")??"");
 const [category,setCategory]=useState(query?.get("area")??"");
 const [budget,setBudget]=useState("");
 const [days,setDays]=useState(query?.get("days")??"");
 const [people,setPeople]=useState(query?.get("people")??"");
 const [order,setOrder]=useState("");
 const [compare,setCompare]=useState<string[]>([]);
 const [showCompare,setShowCompare]=useState(false);
 const [bags,setBags]=useState("");
 const results=useMemo(()=>{
  const source=kind==="destinations"?destinations.filter(place=>(!filter||(filter==="Skardu & nearby"?["Skardu","Skardu & Astore","Deosai","Rondu","Shigar","Ghanche","Kharmang"].includes(place.area):filter===place.area))&&(!category||category===place.category)).sort((a,b)=>Number(Boolean(b.image))-Number(Boolean(a.image))).map(place=>({...place,tag:place.area,details:place.description,href:path(kind,place.slug)})):
  kind==="tours"?tours.filter(tour=>(!filter||tour.stops.includes(filter))&&(!category||tour.style===category)&&(!days||tour.days===Number(days))&&(!people||Number(tour.group.split("–").at(-1))>=Number(people))&&(!budget||tour.priceBand===budget)).sort((a,b)=>order==="short"?a.days-b.days:order==="long"?b.days-a.days:0).map(tour=>({...tour,tag:tour.style,details:`${tour.days} days · ${tour.group} travellers · ${tour.stops.join(", ")}`,href:path(kind,tour.slug)})):
  kind==="rent-a-car"?vehicles.filter(vehicle=>(!filter||vehicle.type===filter)&&(!category||vehicle.terrain===category)&&(!people||vehicle.seats>=Number(people))&&(!bags||vehicle.bags>=Number(bags))).map(vehicle=>({...vehicle,tag:vehicle.type,details:`Example capacity: ${vehicle.seats} travellers · ${vehicle.bags} bags · ${vehicle.terrain}`,href:path(kind,vehicle.slug)+(query?.size?"?"+query.toString():"")})):
  cuisine.filter(dish=>(!filter||dish.origin===filter||dish.category===filter)&&(!category||dish.areas.some(area=>area===category))).map(dish=>({...dish,tag:dish.category,details:dish.description,href:path(kind,dish.slug)}));
  const term=search.trim().toLowerCase();
  return source.filter(item=>(item.name+" "+item.details+" "+item.tag+("areas" in item?" "+item.areas.join(" "):"")).toLowerCase().includes(term));
 },[kind,filter,category,days,people,bags,budget,search,order,query]);
 const filterOptions=kind==="destinations"?["Skardu & nearby",...unique(destinations.map(place=>place.area))]:kind==="tours"?unique(tours.flatMap(tour=>tour.stops)):kind==="rent-a-car"?unique(vehicles.map(vehicle=>vehicle.type)):unique(cuisine.flatMap(dish=>[dish.origin,dish.category]));
 const categoryOptions=kind==="destinations"?unique(destinations.map(place=>place.category)):kind==="tours"?unique(tours.map(tour=>tour.style)):unique(vehicles.map(vehicle=>vehicle.terrain));
 return <section className="wrap section catalog"><div className="filters"><label>Search<input type="search" value={search} onChange={event=>setSearch(event.target.value)} placeholder="Search by name or place"/></label><Select label={kind==="destinations"?"Area":kind==="tours"?"Destination":"Category"} value={filter} onChange={setFilter} options={filterOptions}/>{kind==="cuisine"&&<Select label="Explore by area" value={category} onChange={setCategory} options={[...foodAreas]}/>}
 {kind!=="cuisine"&&<Select label={kind==="rent-a-car"?"Terrain":"Style"} value={category} onChange={setCategory} options={categoryOptions}/>}
 {kind==="tours"&&<><Select label="Duration" value={days} onChange={setDays} options={["3","4","5","7"]}/><Select label="Quote tier" value={budget} onChange={setBudget} options={["Essentials","Comfort","Extended"]}/><Select label="Sort by" value={order} onChange={setOrder} placeholder="Featured" options={[["short","Shortest first"],["long","Longest first"]]}/></>}
 {(kind==="rent-a-car"||kind==="tours")&&<label>{kind==="tours"?"Travellers":"Passengers"}<input type="number" min="1" max="40" value={people} onChange={event=>setPeople(event.target.value)} placeholder="Any"/></label>}
 {kind==="rent-a-car"&&<label>Large bags<input type="number" min="0" max="30" value={bags} onChange={event=>setBags(event.target.value)} placeholder="Any"/></label>}
 </div>
 {kind==="rent-a-car"&&<p className="muted">Use passenger, luggage and terrain filters to narrow the reference categories. Confirm road access and vehicle suitability with a driver.</p>}
 {kind==="tours"&&query?.get("month")&&<p>Requested month: {query.get("month")}. Confirm seasonal access and operating dates when enquiring.</p>}
 {kind==="cuisine"&&(query?.get("people")||query?.get("preference"))&&<p>Dining preferences: {[query.get("people")&&query.get("people")+" guests",query.get("preference")].filter(Boolean).join(" · ")}</p>}
 <div className="results-bar"><p role="status">{results.length} {results.length===1?"result":"results"}</p>{kind==="tours"&&<button className="button outline" disabled={compare.length<2} onClick={()=>setShowCompare(!showCompare)}>{showCompare?"Close comparison":`Compare (${compare.length}/3)`}</button>}</div>
 {showCompare&&compare.length>=2&&<div className="compare" aria-label="Tour comparison">{tours.filter(tour=>compare.includes(tour.slug)).map(tour=><article key={tour.slug}><h3><a href={path("tours",tour.slug)}>{tour.name}</a></h3><p>{tour.days} days · {tour.group} travellers</p><p>{tour.style} · {tour.priceBand}</p><p>{tour.stops.join(" · ")}</p><p>Transport, lodging and meals quoted on request.</p></article>)}</div>}
 {results.length===0?<p>Try widening your filters or editing your search.</p>:<div className="cards">{results.map(item=><Card key={item.slug} title={item.name} image={item.image} href={item.href} tag={item.tag}><p>{item.details}</p>{"areas" in item&&<><p className="food-area">{item.areas.join(" · ")||"Pakistani favourites"}</p>{item.illustrated&&<p className="image-credit">AI food illustration</p>}</>}<WhatsAppButton text={kind==="rent-a-car"?`Hello, I would like to book the ${item.name}. Pickup: , Dates: `:kind==="tours"?`Hello, I would like to book the ${item.name} tour. Dates: , Travellers: `:kind==="cuisine"?`Hello, I would like to order ${item.name}. People: , Time: `:`Hello, I would like to visit ${item.name}. Dates: , Travellers: `} label={kind==="rent-a-car"?"Book "+item.name:kind==="tours"?"Book this tour":kind==="cuisine"?"Order on WhatsApp":"Plan this trip"}/>{kind==="tours"&&<label className="check"><input type="checkbox" checked={compare.includes(item.slug)} disabled={compare.length>=3&&!compare.includes(item.slug)} onChange={event=>setCompare(event.target.checked?[...compare,item.slug]:compare.filter(value=>value!==item.slug))}/> Compare</label>}</Card>)}</div>}
 {kind==="cuisine"&&<a className="button green" href={"/plan-my-trip/?"+new URLSearchParams({food:query?.get("preference")??"",people:query?.get("people")??""}).toString()}>Plan a dining enquiry <ArrowRight size={17}/></a>}</section>;
}

export function Enquiry({message}:{message:string}){
 const [status,setStatus]=useState("");
 const field=useRef<HTMLTextAreaElement>(null);
 async function copy(){
  try{await navigator.clipboard.writeText(message);setStatus("Enquiry copied.");}
  catch{field.current?.focus();field.current?.select();setStatus("Select and copy the enquiry text below.");}
 }
 return <div className="enquiry"><label>Enquiry text<textarea ref={field} readOnly value={message} rows={7}/></label><div className="actions"><button className="button green" onClick={copy}>Copy enquiry</button>{business.whatsapp&&<a className="button outline" href={`https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`}>Open WhatsApp <ArrowRight size={16}/></a>}</div><p role="status">{status}</p>{!business.whatsapp&&<p className="muted">The operator’s WhatsApp number is pending. You can copy your enquiry.</p>}</div>;
}

const activityOptions=["Sightseeing","Photography","Cultural exploration","Hiking","Camping","Traditional dining","Heritage visits"];
const stepNames=["Destinations","Dates","Travellers","Accommodation","Vehicle","Food","Activities","Review"];
const defaults={places:[] as string[],start:"",days:3,people:2,traveller:"Family",stay:"Guesthouse",vehicle:"",food:[] as string[],activities:[] as string[],budget:"",requirements:""};
export function Planner(){
 const query=useQuery();
 return <PlannerForm key={query?.toString()??""} query={query}/>;
}
function PlannerForm({query}:{query?:URLSearchParams}){
 const [data,setData]=useState(()=>{
  const place=query?.get("destination");
  const vehicle=query?.get("vehicle");
  const food=query?.get("food");
  const people=Math.min(40,Math.max(1,Number(query?.get("people"))||2));
  return {...defaults,places:place&&destinations.some(item=>item.name===place)?[place]:[],vehicle:vehicle&&vehicles.some(item=>item.name===vehicle)?vehicle:"",food:food?[food]:[],people};
 });
 const [step,setStep]=useState(0);
 const [error,setError]=useState("");
 const [status,setStatus]=useState("");
 const [illustration,setIllustration]=useState(false);
 const heading=useRef<HTMLHeadingElement>(null);
 const today=useTravelDate();
 const update=<K extends keyof typeof defaults>(key:K,value:(typeof defaults)[K])=>setData(current=>({...current,[key]:value}));
 const toggle=(key:"places"|"food"|"activities",value:string)=>update(key,data[key].includes(value)?data[key].filter(item=>item!==value):[...data[key],value]);
 function move(index:number){
  setError("");
  setStep(index);
  requestAnimationFrame(()=>heading.current?.focus());
 }
 function next(){
  if(step===0&&!data.places.length){setError("Select at least one destination.");return;}
  if(step===1&&(!data.start||data.start<today)){setError("Choose a travel date today or later.");return;}
  if(step===2&&(!Number.isInteger(data.people)||data.people<1||data.people>40)){setError("Enter between 1 and 40 travellers.");return;}
  move(step+1);
 }
 function draft(action:"save"|"load"|"remove"){
  try{
   if(action==="save"){localStorage.setItem("gb-trails-trip-v1",JSON.stringify(data));setStatus("Draft saved on this device.");}
   if(action==="remove"){localStorage.removeItem("gb-trails-trip-v1");setStatus("Saved draft removed.");}
   if(action==="load"){
    const value=localStorage.getItem("gb-trails-trip-v1");
    if(value){setData({...defaults,...JSON.parse(value)});move(0);setStatus("Saved draft loaded.");}
    else setStatus("No saved draft on this device.");
   }
  }catch{setStatus("Draft storage is unavailable.");}
 }
 const labels=[["Destinations",data.places.join(", ")],["Travel dates",data.start],["Number of travellers",`${data.people} (${data.traveller})`],["Trip duration",`${data.days} days`],["Accommodation",data.stay],["Preferred vehicle",data.vehicle],["Food experiences",data.food.join(", ")],["Additional activities",data.activities.join(", ")],["Estimated budget",data.budget],["Special requirements",data.requirements]];
 const message="Hello, I would like to plan a customised Gilgit-Baltistan trip.\n\n"+labels.map(([label,value])=>`${label}: ${value||"Please advise"}`).join("\n")+"\n\nPlease confirm availability and provide a final quotation.";
 const vehicleSampleRates:Record<string,number>={};
 const vehicleExample=(vehicleSampleRates[data.vehicle]??0)*data.days;
 const foodExample=data.food.length?1200*data.people*data.days:0;
 const money=(value:number)=>"PKR "+value.toLocaleString("en-PK");
 const choices=(key:"places"|"food"|"activities",items:string[])=><div className="choice-grid">{items.map(item=><label className="check choice" key={item}><input type="checkbox" checked={data[key].includes(item)} onChange={()=>toggle(key,item)}/>{item}</label>)}</div>;
 return <section className="wrap section"><div className="planner"><div className="planner-steps" aria-label="Planner steps">{stepNames.map((name,i)=><button key={name} disabled={i>step} aria-current={i===step?"step":undefined} onClick={()=>move(i)}>{i<step?<Check size={15}/>:i+1} <span>{name}</span></button>)}</div><div className="planner-body"><p className="eyebrow"><span/> STEP {step+1} OF {stepNames.length}</p><h2 ref={heading} tabIndex={-1}>{stepNames[step]}</h2>
 {step===0&&choices("places",destinations.map(place=>place.name))}
 {step===1&&<div className="form-grid"><label>Start date<input type="date" min={today||undefined} value={data.start} onChange={event=>update("start",event.target.value)}/></label><label>Duration · {data.days} days<input type="range" min="1" max="14" value={data.days} onChange={event=>update("days",Number(event.target.value))}/></label></div>}
 {step===2&&<div className="form-grid"><label>Number of travellers<input type="number" min="1" max="40" value={data.people||""} onChange={event=>update("people",Number(event.target.value))}/></label><Select label="Traveller type" value={data.traveller} onChange={value=>update("traveller",value)} options={["Solo","Couple","Family","Friends","Group"]}/></div>}
 {step===3&&<Select label="Accommodation preference" value={data.stay} onChange={value=>update("stay",value)} options={["Guesthouse","Comfort hotel","Heritage stay","Camping","Arrange my own"]}/>}
 {step===4&&<><Select label="Preferred vehicle" value={data.vehicle} onChange={value=>update("vehicle",value)} placeholder="Please recommend" options={vehicles.filter(vehicle=>vehicle.seats>=data.people).map(vehicle=>[vehicle.name,`${vehicle.name} (${vehicle.seats} passengers)`])}/>{data.vehicle&&vehicles.some(vehicle=>vehicle.name===data.vehicle&&vehicle.seats<data.people)&&<button className="button outline" onClick={()=>update("vehicle","")}>Clear vehicle with insufficient seats</button>}<p>For larger groups, request multiple vehicles or a suitable group transfer.</p></>}
 {step===5&&choices("food",unique([...data.food,...dining,...cuisine.filter(dish=>dish.origin==="Regional").map(dish=>dish.name)]))}
 {step===6&&choices("activities",activityOptions)}
 {step===7&&<><dl className="summary">{labels.slice(0,8).map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value||"Please advise"}</dd></div>)}</dl><div className="form-grid"><label>Budget preference<input value={data.budget} onChange={event=>update("budget",event.target.value)} placeholder="Optional"/></label><label>Special requirements<textarea value={data.requirements} onChange={event=>update("requirements",event.target.value)} placeholder="Optional"/></label></div>
 <label className="check"><input type="checkbox" checked={illustration} onChange={event=>setIllustration(event.target.checked)}/> Show illustrative transport and food estimate</label>{illustration&&<div className="estimate"><p>Example planning figures only. Final rates and availability require a quote.</p><p>Transport: {vehicleExample?money(vehicleExample):"No sample rate for selected vehicle"}</p><p>Food allowance: {money(foodExample)}</p><strong>Illustrative subtotal: {money(vehicleExample+foodExample)}</strong><p>About {money(Math.round((vehicleExample+foodExample)/data.people))} per traveller, excluding accommodation, fuel and activities.</p></div>}
 <Enquiry message={message}/></>}
 <p role="alert">{error}</p><div className="actions">{step>0&&<button className="button outline" onClick={()=>move(step-1)}>Back</button>}{step<7&&<button className="button green" onClick={next}>Continue <ArrowRight size={16}/></button>}</div><div className="draft"><button onClick={()=>draft("save")}>Save draft</button><button onClick={()=>draft("load")}>Load draft</button><button onClick={()=>draft("remove")}>Remove saved draft</button><button onClick={()=>{setData(defaults);move(0);setStatus("Current selections cleared.");}}>Clear selections</button></div><p role="status">{status}</p></div></div></section>;
}

export function Rental({vehicle}:{vehicle:(typeof vehicles)[number]}){
 const query=useQuery();
 return <RentalForm key={query?.toString()??""} vehicle={vehicle} query={query}/>;
}
function RentalForm({vehicle,query}:{vehicle:(typeof vehicles)[number],query?:URLSearchParams}){
 const today=useTravelDate();
 const [start,setStart]=useState(query?.get("start")??"");
 const [end,setEnd]=useState("");
 const [message,setMessage]=useState("");
 return <><form className="rental-form" onChange={()=>setMessage("")} onSubmit={event=>{
  event.preventDefault();
  const data=new FormData(event.currentTarget);
  setMessage(`Hello, I would like a rental quote for ${vehicle.name}.\n`+Array.from(data.entries()).map(([key,value])=>`${key}: ${value||"Please advise"}`).join("\n")+"\nPlease confirm availability, driver, pickup charges and fuel terms.");
 }}><div className="form-grid"><label>Name<input name="Name" required autoComplete="name"/></label><label>Pickup location<input name="Pickup" defaultValue={query?.get("pickup")??""} required/></label><label>Drop-off location<input name="Drop-off" required/></label><label>Passengers<input name="Passengers" type="number" min="1" max={vehicle.seats} defaultValue={Math.min(vehicle.seats,Math.max(1,Number(query?.get("people"))||1))} required/></label><label>Pickup date<input name="Pickup date" type="date" min={today||undefined} value={start} onChange={event=>{setStart(event.target.value);if(end<event.target.value)setEnd("");}} required/></label><label>Return date<input name="Return date" type="date" min={start||today||undefined} value={end} onChange={event=>setEnd(event.target.value)} required/></label><label>Additional requirements<textarea name="Requirements"/></label></div><button className="button green" type="submit">Prepare rental enquiry <ArrowRight size={16}/></button></form>{message&&<Enquiry message={message}/>}</>;
}

export function MealEnquiry({name}:{name:string}){
 const today=useTravelDate();
 const [message,setMessage]=useState("");
 return <><form className="rental-form" onChange={()=>setMessage("")} onSubmit={event=>{
  event.preventDefault();
  const entries=new FormData(event.currentTarget);
  setMessage(`Hello, I would like to enquire about ${name}.\n`+Array.from(entries.entries()).map(([key,value])=>`${key}: ${value||"Please advise"}`).join("\n")+"\nPlease confirm availability, ingredients and total price.");
 }}><div className="form-grid"><label>Portions<input type="number" min="1" max="40" defaultValue="1" name="Portions" required/></label><label>Dining date<input type="date" name="Date" min={today||undefined} required/></label><label>Dining preference<select name="Preference">{["Dine-in","Advance reservation","Group meal","With a tour","Takeaway enquiry"].map(preference=><option key={preference}>{preference}</option>)}</select></label><label>Dietary requirements<input name="Dietary requirements"/></label></div><button className="button green" type="submit">Prepare meal enquiry <ArrowRight size={16}/></button></form>{message&&<Enquiry message={message}/>}</>;
}

export function Gallery({photos}:{photos:{image:string,name:string}[]}){
 const [active,setActive]=useState(0);
 const dialog=useRef<HTMLDialogElement>(null);
 const trigger=useRef<HTMLButtonElement|null>(null);
 function change(offset:number){setActive(index=>(index+offset+photos.length)%photos.length);}
 return <><div className="gallery-grid">{photos.map((photo,index)=><button key={photo.image} onClick={event=>{trigger.current=event.currentTarget;setActive(index);dialog.current?.showModal();}} aria-label={"Enlarge "+photo.name}><Photo image={photo.image} alt={photo.name}/><span>{photo.name}</span></button>)}</div><dialog ref={dialog} aria-label="Photo viewer" onClose={()=>trigger.current?.focus()} onKeyDown={event=>{if(event.key==="ArrowLeft")change(-1);if(event.key==="ArrowRight")change(1);}}><div className="lightbox"><button aria-label="Close photo" onClick={()=>dialog.current?.close()}><X/></button><Photo image={photos[active].image} alt={photos[active].name}/><div><button onClick={()=>change(-1)}>Previous</button><span aria-live="polite">{photos[active].name}</span><button onClick={()=>change(1)}>Next</button></div></div></dialog></>;
}
export function Showroom({views}:{views:{label:string,image:string}[]}){
 const [index,setIndex]=useState(0);
 if(!views.length)return <Photo image=""/>;
 return <div className="showroom"><Photo image={views[index].image}/><div className="season-buttons" aria-label="Vehicle photo angle">{views.map((view,i)=><button key={view.label} type="button" aria-pressed={i===index} onClick={()=>setIndex(i)}>{view.label}</button>)}</div><p className="muted">Model reference photos. Confirm the actual vehicle with the operator.</p></div>;
}
