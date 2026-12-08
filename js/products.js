// Cloudinary base (images stored at account root). Image URL = {IMG_BASE}/{img}.jpg
// "img" must match the Public ID of the image in Cloudinary (no .jpg).
const IMG_BASE="https://res.cloudinary.com/ypjrazwk/image/upload";

// To add a product: add one line  [name, brand, price (TZS), size, cloudinary-public-id, description]
const ITEMS=[
["Soft Drinks","Assorted",1000,"500ml","soft-drinks","Refreshing soft drinks, best served chilled."],
["Potato Chips","Pringles",6500,"165g","potato-chips","Crispy, tasty potato chips for any time of day."],
["Cologne Perfume","Assorted",25000,"100ml","cologne-perfume","Long-lasting fragrance for everyday wear."],
["White Bread","Mkwabi Bakery",2000,"400g","white-bread","Soft sliced white bread, baked fresh in store."],
["Cereal","Assorted",8000,"500g","cereal","Wholesome breakfast cereal, ready to serve with milk."],
["Yoghurt","Asas",1800,"500ml","yoghurt","Creamy yoghurt. Keep refrigerated and check the expiry date."],
["Chocolate","Assorted",2500,"80g","chocolate","Smooth, rich chocolate for a sweet treat."],
["Ice Cream","DairyLand",6000,"1L","Ice-cream","Creamy ice cream. Keep frozen."],
["Body Works","Body Works",18000,"250ml","body-works","Fragrant body care to keep you fresh all day."],
["Coffee","Assorted",7000,"200g","coffee","Rich, aromatic coffee for a great start to your day."],
["Drinking Water","Hill",800,"1L","water","Pure, clean bottled drinking water."],
["Candy","Assorted",1000,"Pack","candy","Sweet, colourful candy for kids and adults alike."],
["Soap","Doffi",1800,"175g","soap","Gentle, everyday bathing soap."],
["Sanitary Pads","Always",3500,"10 pack","sanitary-pads","Soft, comfortable and reliable protection."],
["Cooking Oil","Sundrop",9500,"3L","cooking-oil","Quality cooking oil for everyday meals."],
["Chicken Meat","Fresh Cut",12000,"1kg","chicken-meat","Fresh chicken, hygienically prepared. Keep refrigerated."]
];
const PRODUCTS=ITEMS.map((x,i)=>({id:i+1,name:x[0],brand:x[1],price:x[2],size:x[3],slug:x[4],desc:x[5],stock:"in",sku:"MKW-"+String(i+1).padStart(4,"0")}));
const BRANCHES=[["Tanga","Tanga – Tanzania","Our home and first branch, opened 11 March 2017."],["Muhimbili","Muhimbili, Dar es Salaam – Tanzania","Serving the Muhimbili area."],["Kigamboni","Kigamboni, Dar es Salaam – Tanzania","Serving the Kigamboni community."],["SGR Station","SGR Station, Dar es Salaam – Tanzania","Convenient for rail travellers."]];
