export const foodAreas = ["Skardu","Shigar","Khaplu & Ghanche","Kharmang","Hunza","Nagar","Gilgit","Ghizer","Astore & Deosai","Diamer & Fairy Meadows"] as const;
type FoodArea = typeof foodAreas[number];

const baltistan: FoodArea[] = ["Skardu","Shigar","Khaplu & Ghanche","Kharmang"];
const upperValleys: FoodArea[] = ["Hunza","Nagar"];
const highlands: FoodArea[] = ["Ghizer","Astore & Deosai","Diamer & Fairy Meadows"];

export const foodGuides = {
  Skardu: {dish:"Momos", note:"Start with steamed dumplings and explore Balti noodles and tea."},
  Shigar: {dish:"Prapo", note:"Ask about handmade Balti noodles and family-style cooking."},
  "Khaplu & Ghanche": {dish:"Tras Balay", note:"Try Balti noodle soup and a cup of salted tea."},
  Kharmang: {dish:"Marzan", note:"Explore Balti wheat dishes and ask how the host serves apricot oil."},
  Hunza: {dish:"Diram Phitti", note:"Look for sprouted-wheat bread, pancakes and apricot preserves."},
  Nagar: {dish:"Chapshuro", note:"Try the meat-filled flatbread and handmade noodle traditions."},
  Gilgit: {dish:"Dawdoo", note:"Ask about noodle soup, dumplings and other shared Gilgit-Baltistan dishes."},
  Ghizer: {dish:"Trout", note:"If local kitchens are serving trout, ask where it was sourced."},
  "Astore & Deosai": {dish:"Trout", note:"Ask in Astore about local fish and warm meals before heading to Deosai."},
  "Diamer & Fairy Meadows": {dish:"Harissa", note:"Ask hosts about hearty regional meals in advance, especially at remote stops."},
} satisfies Record<FoodArea,{dish:string,note:string}>;

export const foodSources = [
  {title:"Gilgit-Baltistan Tourism · regional food and culture",href:"https://visitgilgitbaltistan.gov.pk/public/categories/posts/3/8"},
  {title:"Pakistan Tourism Development Corporation · Travel in Pakistan",href:"https://tourism.gov.pk/advertisements/Tourism%20in%20Pakistan%20English%20with%20PTDC%20%281%29.pdf#page=61"},
  {title:"SOCH Outreach Foundation · Traditional Foods of Hunza and Gilgit-Baltistan",href:"https://artsandculture.google.com/story/traditional-foods-of-hunza-and-gilgit-baltistan/kAVRIgnAI7drzw"},
  {title:"Auriga Ventures · regional foods and trout",href:"https://aurigaventure.com/guides/gilgit-baltistan-food"},
  {title:"Daily Life Pakistan · Gilgit-Baltistani dishes",href:"https://dailylife.pk/food/cuisines/gilgit-baltistani/"},
];

type Dish = [name:string,category:string,description:string,image:string,areas:FoodArea[],illustrated?:false];
export const dishes: Dish[] = [
 ["Momos","Main course","10 traditional dumplings with chicken and a local herb filling. Known as mamtu in Baltistan and Gilgit.","momos",[...baltistan,"Gilgit"],false],
 ["Chapshuro","Main course","Wheat pastry stuffed with minced meat and local mountain herbs, associated with Nagar and Hunza.","food-chapshuro",upperValleys],
 ["Tras Balay","Main course","A bowl of handmade chicken noodles in soup, made with local herbs.","food-balay",baltistan],
 ["Prapo","Main course","A vegetarian plate of cubed cooked wheat served with Moskot sauce.","food-prapo",baltistan],
 ["Marzan","Main course","A vegetarian plate of cooked buckwheat served with local butter or apricot oil.","food-marzan",baltistan],
 ["Rsap Khoor","Main course","Four barley-sprout breads served with apricot oil or walnut oil. Vegetarian.","food-diram-phitti",baltistan],
 ["Moskot Chicken","Main course","Chicken curry made with traditional Moskot sauce.","moskot-chicken",baltistan,false],
 ["Gyaling or Gral","Breakfast","Thin griddled pancakes, often enjoyed with apricot oil, butter or fruit preserves.","food-gyaling",upperValleys],
 ["Diram Phitti","Breakfast","A traditional sprouted-wheat preparation associated with Hunza. Ask about the household’s version and accompaniments.","food-diram-phitti",["Hunza"]],
 ["Namkeen Tea","Drinks","Salted tea served in Baltistan and elsewhere in Gilgit-Baltistan. Some versions include butter or milk.","food-namkeen-tea",[...baltistan,"Gilgit",...highlands]],
 ["Apricot preserves","Snacks","Dried and preserved apricots carry the summer orchard harvest into the colder months.","food-apricots",upperValleys],
 ["Trout","Main course","Ask about grilled or pan-fried trout when visiting Ghizer or Astore. Source and availability vary.","food-trout",["Ghizer","Astore & Deosai"]],
 ["Dawdoo","Main course","A bowl of handmade noodles cooked with stir-fried onions and herbs.","food-dawdoo",["Gilgit","Hunza","Nagar","Ghizer","Astore & Deosai"]],
 ["Harissa","Main course","A slow-cooked dish of wheat and shredded meat. Ask hosts about this hearty regional option, especially in colder months.","food-harissa",["Gilgit","Astore & Deosai","Diamer & Fairy Meadows"]],
 ["Chicken Karahi","Main course","A bowl of wok-fired chicken infused with ginger, green chillies and tomatoes.","karahi",[],false],
 ["Mutton Karahi","Main course","Mutton, tomato, green chilli and ginger cooked in a karahi and served for sharing.","food-mutton-karahi",[]],
 ["Smoked Biryani","Main course","Beef biryani steam-cooked with local spices.","biryani",[],false],
 ["Spinach Chicken","Main course","A bowl of chicken and spinach purée served with white rice.","spinach-chicken",[],false],
 ["Pulao","Main course","Traditional rice cooked with chicken and peas.","pulao",[],false],
 ["BBQ","Main course","Ask about charcoal-grilled items such as seekh kebabs for a group meal.","food-bbq",[]],
 ["Daal","Vegetarian","Lentils with a fragrant tempering, served with rice or bread. Confirm the cooking fat and stock.","food-daal",[]],
 ["Traditional Breakfast","Breakfast","Ask about halwa puri, chickpeas and tea or the kitchen’s breakfast options.","food-breakfast",[]],
 ["Family Platters","Family meals","Shared dishes for a group, planned around headcount and dietary needs.","food-platter",[]],
 ["Chai","Drinks","Pakistani milk tea, made to the kitchen’s preferred strength and sweetness.","food-chai",[]],
];