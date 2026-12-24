// Illustrative kg CO2e per kg reused, local guide and map query.
const materials = {
  "Paper & cardboard": [
    0.8,
    "Offer dry boxes to movers.",
    "Cut clean sheets into drawer dividers.",
    "Flatten clean boxes for paper recycling.",
    "cardboard recycling",
  ],
  Textiles: [
    3,
    "Offer wearable clothes to a clothing swap.",
    "Turn clean worn fabric into cleaning cloths.",
    "Check local textile collection rules for damaged fabric.",
    "textile donation",
  ],
  Glass: [
    0.4,
    "Use intact jars for small hardware.",
    "Offer clean jars to a craft group.",
    "Separate container glass from ceramics and check curbside rules.",
    "glass recycling",
  ],
  Wood: [
    0.6,
    "Offer sound boards to a workshop.",
    "Use clean untreated scraps for shelf supports.",
    "Ask a construction recycler about treated wood.",
    "building material reuse",
  ],
  Plastic: [
    1.4,
    "Reuse intact containers for sorting supplies.",
    "Offer clean tubs to a school art room.",
    "Check the resin code against local collection rules.",
    "plastic recycling",
  ],
  Metal: [
    2,
    "Offer usable parts to a repair shop.",
    "Use smooth tins as stationery holders.",
    "Keep batteries separate and check scrap yard rules.",
    "scrap metal recycling",
  ],
  Electronics: [
    4,
    "Back up and erase personal data before donation.",
    "Check repair options before replacing a device.",
    "Use certified e-waste collection. Never dismantle damaged batteries.",
    "electronics recycling",
  ],
  Other: [
    null,
    "Check whether the item is safe to share.",
    "Ask a repair group about usable parts.",
    "Contact municipal waste services about special handling.",
    "reuse center",
  ],
};
const samples = [
  {
    description: "12 clean moving boxes",
    category: "Paper & cardboard",
    zip: "10001",
    kg: 4,
  },
  {
    description: "Blue denim offcuts",
    category: "Textiles",
    zip: "11201",
    kg: 2,
  },
  {
    description: "Six glass jars with lids",
    category: "Glass",
    zip: "10001",
    kg: 1.5,
  },
];
const directory = [
  {
    name: "Chelsea Moving Exchange",
    zip: "10001",
    accepts: ["Paper & cardboard", "Wood"],
  },
  {
    name: "West Side Makers",
    zip: "10001",
    accepts: ["Glass", "Textiles", "Metal", "Plastic"],
  },
  { name: "Brooklyn Stitch Club", zip: "11201", accepts: ["Textiles"] },
  {
    name: "Downtown Repair Co-op",
    zip: "11201",
    accepts: ["Electronics", "Wood", "Metal"],
  },
];
