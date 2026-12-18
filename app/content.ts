import { photoNames } from "./photo-names";

export const business = {
  name: "GB Trails & Traditions",
  tagline: "Explore the mountains. Taste the culture.",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "",
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "",
};

export const tourism = "https://www.visitgilgitbaltistan.gov.pk/public/index.php/district/id/3";
export const culture = "https://visitgilgitbaltistan.gov.pk/public/categories/posts/3/8";
export const northernGuide = "https://tourism.gov.pk/publications/northern_pak_guidemap.pdf";
export const slugify = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/-$/,"");
export const reviewed = "16 December 2026";

type PlaceSeed = [name: string, area: string, category: string, image: string, description: string, season: string, visit: string];
const places: PlaceSeed[] = [
 ["Skardu", "Skardu", "Valleys", "skardu", "An Indus valley town and a base for lake, desert and heritage day trips in Baltistan.", "Spring to autumn", "Start with Manthal and the old fort before planning longer drives."],
 ["Upper Kachura Lake", "Skardu", "Lakes", "upper-kachura", "Walk from Kachura village to a lake beneath steep mountain slopes.", "Late spring to autumn", "Check the condition of the footpath and ask before arranging a boat ride."],
 ["Lower Kachura Lake", "Skardu", "Lakes", "lower-kachura", "Also known as Shangrila Lake, this is the lower of the commonly visited Kachura lakes.", "Spring to autumn", "Check resort entry arrangements separately from Upper Kachura."],
 ["Satpara Lake", "Skardu", "Lakes", "satpara", "A reservoir below the road towards the Deosai plateau.", "Spring to autumn", "Use permitted viewpoints and allow a separate day for Deosai."],
 ["Katpana Cold Desert", "Skardu", "Deserts", "desert", "Dunes at the edge of Skardu frame the surrounding mountain walls.", "Spring to autumn", "Walk on permitted paths and bring a wind layer."],
 ["Kharpocho Fort", "Skardu", "Heritage", "kharpocho", "The historic fortress above Skardu city looks over the Indus valley.", "Spring to autumn", "Check access locally before attempting the uphill footpath."],
 ["Manthal Buddha Rock", "Skardu", "Heritage", "manthal", "A Buddhist rock carving in Manthal records an earlier chapter of Baltistan’s cultural history.", "Spring to autumn", "Visit before or after Satpara and keep hands away from the carving."],
 ["Basho Valley", "Skardu", "Valleys", "basho", "A side valley with wooded slopes, water channels and high meadows.", "Summer to early autumn", "Ask a local driver to assess the final approach before setting out."],
 ["Soq Valley", "Skardu", "Valleys", "", "A quieter valley in the Kachura area, with a stream and small settlements.", "Late spring to autumn", "Ask about the road beyond Kachura and respect village access."],
 ["Chunda Valley", "Skardu", "Valleys", "chunda", "An orchard valley above Skardu, often visited for spring blossoms and autumn colours.", "Spring and autumn", "Ask locally about bloom timing and request permission before entering orchards."],
 ["Hussainabad Viewpoint", "Skardu", "Viewpoints", "marsur", "Look across the Skardu valley from the slopes above Hussainabad.", "Spring to autumn", "Check the footpath and visibility, particularly after rain."],
 ["Bilamik Meadows", "Rondu", "Valleys", "", "An upland meadow destination in the Rondu area.", "Summer", "Confirm approach, permission and local transport arrangements with a guide."],
 ["Deosai Plains", "Skardu & Astore", "Highlands", "deosai", "Wide high-altitude grassland crossed by streams and framed by mountain ridges.", "Summer", "Confirm park access and road conditions. Plan a full day with a local driver."],
 ["Sheosar Lake", "Deosai", "Lakes", "sheosar", "An alpine lake on the Deosai plateau, on the approach from Astore.", "Summer", "Check both ends of the plateau route before planning a through-drive."],
 ["Bara Pani", "Deosai", "Highlands", "", "A river stop in the interior of Deosai National Park.", "Summer", "Confirm park rules and approved stopping areas with local staff."],
 ["Shigar Fort", "Shigar", "Heritage", "fort", "A restored Balti fort and former residence set within the town of Shigar.", "Spring to autumn", "Ask about guided visits and interior photography before arrival."],
 ["Shigar Valley", "Shigar", "Valleys", "shigar-valley", "An inhabited valley of riverside settlements and orchards beyond the Indus.", "Spring to autumn", "Pair nearby heritage sites with a walk in town."],
 ["Sarfaranga Cold Desert", "Shigar", "Deserts", "sarfaranga", "An expanse of pale dunes near the meeting of the Skardu and Shigar routes.", "Spring to autumn", "Allow time for the winds to settle and stay off protected ground."],
 ["Amburiq Mosque", "Shigar", "Heritage", "amburiq", "A historic timber mosque in Shigar with intricate architectural detail.", "Spring to autumn", "Ask permission before entering and plan around worship."],
 ["Askole", "Shigar", "Valleys", "", "A village in upper Shigar that serves as a staging point for major Karakoram treks.", "Summer", "Arrange specialist trek support, permits and road checks in advance."],
 ["Khaplu Palace", "Ghanche", "Heritage", "khaplu", "A restored historic residence set above Khaplu’s old streets and gardens.", "Spring to autumn", "Plan time for the architecture and check palace access before setting off."],
 ["Chaqchan Mosque", "Ghanche", "Heritage", "chaqchan", "A historic mosque in Khaplu with carved timber and distinctive Balti architecture.", "Spring to autumn", "Ask about visiting etiquette and permission for photography."],
 ["Hushe Valley", "Ghanche", "Valleys", "hushe", "A mountain valley beyond Khaplu and a base for guided trekking.", "Summer to early autumn", "Confirm road access and leave expedition routes to a specialist operator."],
 ["Thalay Valley", "Ghanche", "Valleys", "", "A side valley between the Khaplu and Shigar areas with villages and seasonal pastures.", "Summer", "Ask locally about routes and guide availability."],
 ["Manthokha Waterfall", "Kharmang", "Waterfalls", "falls", "A waterfall stop along the Kharmang side of Baltistan.", "Late spring to autumn", "Allow a separate drive day and keep off wet rocks."],
 ["Khamosh Waterfall", "Kharmang", "Waterfalls", "", "Another waterfall excursion farther into the Kharmang area.", "Summer", "Confirm the final road and walking access with a local driver."],
 ["Hunza", "Hunza", "Valleys", "autumn", "A mountain valley of terraced villages, orchards and forts.", "Spring and autumn", "Base around Karimabad for Baltit and Altit before heading to Upper Hunza."],
 ["Passu Cones", "Hunza", "Viewpoints", "passu", "The pointed ridgeline above Passu rises beyond the Hunza River.", "Spring to autumn", "Use designated pull-offs and keep clear of the highway."],
 ["Attabad Lake", "Hunza", "Lakes", "lake", "A steep-sided lake along the Karakoram Highway in Upper Hunza.", "Spring to autumn", "Check approved lakeside access before arranging water activities."],
 ["Nagar", "Nagar", "Valleys", "hopar", "Explore the valley across from Hunza and the landscape around Hopar Glacier.", "Late spring to autumn", "View the glacier from established viewpoints with a local guide."],
 ["Gilgit", "Gilgit", "Heritage", "", "A regional transport hub with bazaars and the nearby Kargah Buddha carving.", "Spring to autumn", "Allow a separate excursion for Naltar and check onward travel plans."],
 ["Naltar Valley", "Gilgit", "Valleys", "naltar", "Forest, mountain slopes and lakes make Naltar a distinct excursion from Gilgit.", "Summer and early autumn", "Ask about the upper road and plan locally suitable transport."],
 ["Astore", "Astore", "Valleys", "rama", "A mountain district with access towards Rama Lake and the southern Deosai approach.", "Summer to early autumn", "Keep highland trips flexible and check the route before departure."],
 ["Ghizer", "Ghizer", "Valleys", "phander", "River valleys and lakes connect the settlements west of Gilgit towards Phander.", "Late spring to autumn", "Build in time for stops around Gupis and Phander."],
 ["Fairy Meadows", "Diamer", "Highlands", "meadows", "Meadows facing Nanga Parbat reached by a local transfer and a walking approach.", "Summer to early autumn", "Discuss the transfer, hike and overnight options with a specialist guide."],
 ["Nangsoq Village","Skardu","Heritage","","A small settlement behind Kharpocho Fort, listed by GB Tourism under Nangsoq Valley.","Spring to autumn","Ask locally about the walking route and village visiting etiquette."],
 ["Skardu Bazaar","Skardu","Heritage","","Browse Skardu’s town bazaar for supplies and regional produce.","Year-round, weather permitting","Leave this stop for a flexible morning close to your accommodation."],
 ["K2 Museum","Skardu","Heritage","","A museum stop associated with the mountaineering history of the Karakoram.","Spring to autumn","Check public access and opening arrangements ahead of time."],
 ["Khaplu","Ghanche","Valleys","khaplu","A Balti town with traditional architecture, village lanes and nearby mountain valleys.","Spring to autumn","Set aside time for the palace and Chaqchan Mosque."],
 ["Saling","Ghanche","Valleys","","A village area on the route between Khaplu and Hushe.","Spring to autumn","Ask locally about routes through the village and riverside stops."],
 ["Kharmang Valley","Kharmang","Valleys","","An Indus valley district south-east of Skardu, with village and waterfall excursions.","Spring to autumn","Discuss which stops can fit into a day with your local driver."],
 ["Phander Lake","Ghizer","Lakes","phander","A lakeside stop in the Ghizer valley beyond Gupis.","Late spring to autumn","Allow enough time for the drive west from Gilgit."],
 ["Rama Lake","Astore","Lakes","rama","An alpine lake in Astore above the Rama meadow area.","Summer","Ask about the distance to walk and current access."],
 ["Kargah Buddha","Gilgit","Heritage","kargah","A historic Buddha relief carved into a cliff near Gilgit.","Spring to autumn","Use the established viewing area and keep clear of the rock face."],
 ["Baltit Fort","Hunza","Heritage","","A historic fort overlooking Karimabad and the Hunza valley.","Spring to autumn","Check guided visiting arrangements before walking up from the village."],
 ["Altit Fort","Hunza","Heritage","","A heritage fort and village stop in central Hunza.","Spring to autumn","Allow time to explore the village and ask about fort access."],
];
export const destinations = places.map(([name,area,category,image,description,season,visit])=>({name,area,category,image:photoNames[image]?image:"",description,season,visit,slug:slugify(name)}));

type TourSeed = [name:string, days:number, style:string, group:string, priceBand:string, image:string, stops:string[], itinerary:string[]];
const packages:TourSeed[] = [
 ["Skardu Escape",3,"Private","2–6","Essentials","upper-kachura",["Skardu","Upper Kachura Lake","Katpana Cold Desert"],["Arrive in Skardu and spend the afternoon around Manthal.","Walk to Upper Kachura Lake and stop at Katpana when the light softens.","Visit a local bazaar and leave time for the onward transfer."]],
 ["Skardu & Shigar Experience",5,"Culture","2–8","Comfort","fort",["Skardu","Shigar Fort","Sarfaranga Cold Desert"],["Arrive and settle in Skardu.","Explore both Kachura lakes.","Walk through Shigar and enquire about a guided fort visit.","See the dunes at Sarfaranga and return through the valley.","Leave a relaxed morning before departure."]],
 ["Hunza Valley Adventure",5,"Adventure","2–8","Comfort","passu",["Hunza","Passu Cones","Attabad Lake"],["Arrive in Gilgit and transfer to Hunza.","Walk around Karimabad and Baltit.","Spend a day at Attabad and Gulmit.","Visit Passu viewpoints.","Transfer back to Gilgit."]],
 ["Hunza & Skardu Journey",7,"Group","4–10","Extended","river",["Hunza","Skardu","Shigar Fort"],["Arrive in Gilgit and continue to Hunza.","Explore Karimabad and the forts.","Visit Upper Hunza.","Set aside a full day for the transfer to Skardu.","Explore the Kachura area.","Visit Shigar.","Depart from Skardu."]],
 ["Astore & Deosai Adventure",4,"Adventure","2–6","Comfort","deosai",["Astore","Deosai Plains","Sheosar Lake"],["Transfer to Astore.","Explore Rama if the access road is open.","Visit the Deosai plateau with an approved local driver.","Return via the confirmed route."]],
 ["Fairy Meadows Trekking Experience",4,"Adventure","2–8","Comfort","meadows",["Fairy Meadows"],["Stage near the confirmed transfer point.","Take the local transfer and walk to Fairy Meadows.","Explore with a guide at a suitable pace.","Walk down and connect with your onward transfer."]],
 ["Autumn in Gilgit-Baltistan",5,"Photography","2–6","Comfort","autumn",["Hunza","Passu Cones"],["Arrive in Hunza.","Explore orchard lanes with permission.","Photograph village architecture in Altit.","Visit the Passu area.","Return to Gilgit."]],
 ["Northern Honeymoon Experience",5,"Honeymoon","2","Comfort","lower-kachura",["Skardu","Lower Kachura Lake","Shigar Fort"],["Arrive and settle in Skardu.","Take a slow afternoon by Lower Kachura.","Visit a Shigar heritage site.","Keep a flexible lakeside or dining day.","Transfer for departure."]],
 ["Family Mountain Holiday",4,"Family","3–8","Essentials","satpara",["Skardu","Satpara Lake","Upper Kachura Lake"],["Arrive and settle into your accommodation.","Visit a Satpara viewpoint and Manthal.","Enjoy a relaxed day around Kachura.","Visit the bazaar ahead of departure."]],
 ["Traditional Food & Cultural Tour",4,"Culture","2–8","Comfort","khaplu",["Skardu","Shigar Fort","Khaplu Palace"],["Arrive and talk through dietary requirements.","Explore Shigar and enquire about a Balti dinner.","Continue to Khaplu for its heritage sites.","Return to Skardu for onward travel."]],
];
export const tours = packages.map(([name,days,style,group,priceBand,image,stops,itinerary])=>({name,days,style,group,priceBand,image,stops,itinerary,slug:slugify(name)}));
export const vehicles = [
 {name:"Toyota Corolla", type:"Sedan", seats:3, bags:2, terrain:"Paved", details:"A compact choice for town transfers and paved valley routes."},
 {name:"Toyota Yaris", type:"Sedan", seats:3, bags:2, terrain:"Paved", details:"A smaller sedan reference for airport and city transfers."},
 {name:"Toyota Prado", type:"4×4", seats:5, bags:3, terrain:"Rough roads", details:"An SUV category to discuss for routes requiring higher clearance."},
 {name:"Toyota Land Cruiser", type:"4×4", seats:5, bags:4, terrain:"Rough roads", details:"A larger SUV reference for private groups with extra bags."},
 {name:"Toyota Fortuner", type:"4×4", seats:5, bags:3, terrain:"Rough roads", details:"An SUV reference for families and private groups."},
 {name:"Toyota Hiace", type:"Van", seats:10, bags:6, terrain:"Paved", details:"A group option for paved routes when luggage capacity is confirmed."},
 {name:"Local 4×4 Jeep", type:"4×4", seats:4, bags:2, terrain:"Rough roads", details:"A local category to enquire about for approved high-clearance transfers."},
 {name:"Coaster", type:"Minibus", seats:18, bags:10, terrain:"Paved", details:"A group transport reference for confirmed paved itineraries."},
].map(vehicle=>({...vehicle,slug:slugify(vehicle.name)}));
const dishes: [string,string,string,string][] = [
 ["Mamtu","Regional","Snacks","Steamed dumplings with a seasoned filling. Ask your host about meat and dough."],
 ["Chapshuro","Regional","Main course","A filled flatbread associated with Hunza and Nagar. The official regional overview describes a minced meat filling."],
 ["Balay","Regional","Main course","A Balti-style noodle soup commonly made with meat broth."],
 ["Prapo","Regional","Main course","A Balti noodle dish with local variations. Ask how the sauce is prepared."],
 ["Marzan","Regional","Breakfast","A preparation of wheat dough served with apricot oil in the regional tourism description."],
 ["Gyaling or Gral","Regional","Breakfast","Thin wheat bread, served with accompaniments that vary by household."],
 ["Diram Phitti","Regional","Breakfast","A traditional sprouted-wheat preparation associated with Hunza."],
 ["Namkeen Tea","Regional","Drinks","Salted tea with preparations that vary by household and locality."],
 ["Apricot preserves","Regional","Snacks","A way to serve local apricots beyond the summer harvest."],
 ["Trout","Regional","Main course","Ask about the fish source, preparation and current availability."],
 ["Chicken Karahi","Pakistani","Main course","Chicken cooked in a karahi with a tomato and spice base."],
 ["Mutton Karahi","Pakistani","Main course","Mutton cooked in a karahi, often ordered for sharing."],
 ["Biryani","Pakistani","Main course","Layered seasoned rice with a preparation confirmed by the kitchen."],
 ["BBQ","Pakistani","Main course","Grilled dishes to discuss for a group meal."],
 ["Daal","Pakistani","Vegetarian","Lentils served with rice or bread. Confirm the cooking fat and stock."],
 ["Traditional Breakfast","Pakistani","Breakfast","Discuss bread, eggs and tea with the kitchen."],
 ["Family Platters","Pakistani","Family meals","Shared dishes for a group, planned around headcount and dietary needs."],
 ["Chai","Pakistani","Drinks","Milk tea served according to the kitchen’s preparation."],
];
const dishPhotos:Record<string,string> = { "Chicken Karahi":"karahi", Biryani:"biryani" };
export const cuisine = dishes.map(([name,origin,category,description])=>({name,origin,category,description,slug:slugify(name),image:photoNames[dishPhotos[name]]?dishPhotos[name]:""}));
export const dining = ["Traditional Balti dinner","Hunza food tasting","Village-style breakfast","Mountain picnic","Traditional cooking experience","Family desi feast","Local hospitality experience"];
export const seasons = [
 {name:"Spring", months:"March–May", image:photoNames.chunda?"chunda":"passu", location:photoNames.chunda?"Apricot blossoms · Chunda Valley":"Passu Cones · April", note:"Visit lower valleys for orchard walks. Blossom timing shifts with elevation and weather.", stops:["Chunda Valley","Hunza","Passu Cones"]},
 {name:"Summer", months:"June–August", image:"meadows", location:"Fairy Meadows · June", note:"Build in a flexible day for valley drives, meadow walks and confirmed highland access.", stops:["Deosai Plains","Fairy Meadows","Basho Valley"]},
 {name:"Autumn", months:"September–November", image:"autumn", location:"Passu · October", note:"Follow the colour through orchard villages and plan shorter days as temperatures drop.", stops:["Hunza","Chunda Valley","Shigar Fort"]},
 {name:"Winter", months:"December–February", image:photoNames["winter-desert"]?"winter-desert":"", location:"Snow-covered Katpana Desert", note:"Focus on lower-valley heritage and warm meals. Confirm road and weather conditions before any outing.", stops:["Skardu","Khaplu Palace","Shigar Fort"]},
];
export const guides = [
 ["Best time to visit Gilgit-Baltistan","Choose your main activity first. Orchard walks and fort visits are easier to plan around lower-valley conditions, while highland routes depend on snow clearance. Confirm access shortly before departure.","autumn"],
 ["Planning a family trip to Skardu","Stay in one base for the first few nights. Pair Manthal with a nearby viewpoint, give Kachura its own day, and keep a flexible morning for transfers or weather.","upper-kachura"],
 ["Traditional foods to try in Gilgit-Baltistan","Ask about Balay and Prapo in Baltistan and Gyaling or Chapshuro when exploring Hunza. Discuss allergies, ingredients and preparation directly with the kitchen.",""],
 ["Choosing the right vehicle for mountain travel","Count passengers and luggage separately. Discuss the full route with a driver, including the final approach to each stop. Use the showroom as a starting point for a quote.",""],
 ["Hunza versus Skardu for first-time visitors","Choose Hunza for orchard villages, historic forts and Upper Hunza viewpoints. Choose Skardu for lake, dune and Balti heritage day trips from one base. Budget a full transfer day if combining them.","river"],
 ["Seasonal travel in northern Pakistan","Plan flexible transport days in spring, keep highland plans conditional in summer, allow shorter daylight hours in autumn, and confirm lower-valley access in winter.","passu"],
 ["Planning a cultural and culinary trip","Allow time to visit a fort, browse a local bazaar and sit down for a regional meal. Ask before photographing people or entering religious buildings.","fort"],
 ["What to pack for Gilgit-Baltistan","Bring adaptable layers, walking shoes, sun protection, a refillable bottle and offline copies of your itinerary. Discuss specialist gear with your guide for any trek.","basho"],
].map(([name,description,image])=>({name,description,image,slug:slugify(name)}));
