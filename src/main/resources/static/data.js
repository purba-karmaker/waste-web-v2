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
// Fictional businesses and one individual. Weights are per pickup.
const samples = [
  [
    "Hudson Fulfillment",
    "12 clean cardboard cartons, flattened after deliveries",
    "Paper & cardboard",
    "10001",
    4,
    "Weekly · Loading bay, Fridays 2–4 pm",
  ],
  [
    "Atlantic Denim Studio",
    "Blue denim offcuts from cutting tables, sorted by size",
    "Textiles",
    "11201",
    28,
    "Weekly · Bring reusable sacks",
  ],
  [
    "Chelsea Event Hall",
    "120 empty glass bottles, rinsed and crated",
    "Glass",
    "10001",
    48,
    "One time · Return crates after unloading",
  ],
  [
    "Canal Cabinetry",
    "Untreated maple strips, 30–60 cm long",
    "Wood",
    "10001",
    75,
    "Monthly · Van required",
  ],
  [
    "Bridge Roasters",
    "Dry burlap coffee sacks, 40 available",
    "Textiles",
    "11201",
    24,
    "Monthly · Collect before noon",
  ],
  [
    "Fulton Sign Works",
    "Clear acrylic sheet remnants with protective film",
    "Plastic",
    "11201",
    18,
    "One time · Flat transport needed",
  ],
  [
    "Westside Print House",
    "Uncoated paper trimmings in sealed cartons",
    "Paper & cardboard",
    "10001",
    80,
    "Weekly · Dock pickup by appointment",
  ],
  [
    "Pier Cycle Repair",
    "Sorted aluminum wheel rims without tires",
    "Metal",
    "11201",
    32,
    "Monthly · Rear workshop entrance",
  ],
  [
    "Broadway Office Supply",
    "20 tested USB keyboards from an office refit",
    "Electronics",
    "10001",
    12,
    "One time · Reception desk",
  ],
  [
    "Park Floral Co.",
    "Stackable nursery pots, washed and sorted",
    "Plastic",
    "10001",
    15,
    "Weekly · Bring bins",
  ],
  [
    "Harbor Stagecraft",
    "Reusable plywood scenery panels, painted on one side",
    "Wood",
    "11201",
    130,
    "One time · Two-person lift",
  ],
  [
    "Alex R. · Individual",
    "Six clean glass jars with matching lids",
    "Glass",
    "10001",
    2,
    "Weekend · Public meetup",
  ],
].map(([owner, description, category, zip, kg, pickup]) => ({
  owner,
  description,
  category,
  zip,
  kg,
  pickup,
}));

function localGuide(item, guide) {
  const text = item.description.toLowerCase();
  if (
    /hazard|chemical|contaminat|solvent|asbestos|medical|battery|batteries|mold|mould/.test(
      text,
    )
  )
    return [
      "Keep this batch out of the exchange until a qualified local waste handler confirms safe handling.",
    ];
  const rules = [
    [
      /card\s*board|cartons?/,
      "Sort intact cartons by internal dimensions and remove shipping labels.",
      "Offer uniform batches to online retailers for outgoing orders.",
    ],
    [
      /denim|jeans/,
      "Separate long denim strips from small patches and remove metal fasteners.",
      "Offer sorted bundles to upholstery or garment repair shops.",
    ],
    [
      /pallet/,
      "Separate damaged pallets and record dimensions and treatment stamps.",
      "Ask a pallet refurbisher about scheduled backhaul pickups.",
    ],
    [
      /coffee grounds/,
      "Keep spent grounds separate from cups, filters and cleaning products.",
      "Check whether a commercial composter accepts grounds and arrange frequent collection.",
    ],
    [
      /bottle|jar\b|jars/,
      "Separate intact containers by color and size. Set chipped pieces aside.",
      "Offer clean intact vessels to event florists for non-food displays.",
    ],
    [
      /fabric|textile|cotton/,
      "Separate clean fabric by fiber and usable width.",
      "Offer labeled bundles to sewing studios for sample runs.",
    ],
  ];
  const match = rules.find(([pattern]) => pattern.test(text));
  return match
    ? [
        match[1],
        match[2],
        "Confirm local handling requirements before arranging pickup of the " +
          item.kg +
          " kg batch.",
      ]
    : guide.slice(1, 4);
}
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
