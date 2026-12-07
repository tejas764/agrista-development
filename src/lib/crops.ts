export type Lang = "en" | "mr" | "hi";

/**
 * Crop catalogue. `commodity` matches the commodity name used by the
 * Government of India Agmarknet dataset, so it can be sent straight to the API.
 */
export type Crop = {
  id: string;
  commodity: string;
  commodityAliases?: string[];
  name: Record<Lang, string>;
  unit: string;
  group: "grain" | "vegetable" | "fruit" | "pulse" | "oilseed" | "fibre" | "sugarCrop" | "spice";
};

export const crops: Crop[] = [
  {
    id: "onion",
    commodity: "Onion",
    commodityAliases: ["Onion", "Pyaj", "Kanda"],
    name: { en: "Onion", mr: "कांदा", hi: "प्याज" },
    unit: "quintal",
    group: "vegetable",
  },
  {
    id: "tomato",
    commodity: "Tomato",
    commodityAliases: ["Tomato", "Tamatar"],
    name: { en: "Tomato", mr: "टोमॅटो", hi: "टमाटर" },
    unit: "quintal",
    group: "vegetable",
  },
  {
    id: "potato",
    commodity: "Potato",
    commodityAliases: ["Potato", "Aloo", "Batata"],
    name: { en: "Potato", mr: "बटाटा", hi: "आलू" },
    unit: "quintal",
    group: "vegetable",
  },
  {
    id: "wheat",
    commodity: "Wheat",
    commodityAliases: ["Wheat", "Gehun", "Gehu"],
    name: { en: "Wheat", mr: "गहू", hi: "गेहूं" },
    unit: "quintal",
    group: "grain",
  },
  {
    id: "paddy",
    commodity: "Paddy(Dhan)(Common)",
    commodityAliases: ["Paddy", "Dhan", "Paddy Dhan Common", "Rice", "Paddy(Dhan)"],
    name: { en: "Paddy", mr: "भात", hi: "धान" },
    unit: "quintal",
    group: "grain",
  },
  {
    id: "cotton",
    commodity: "Cotton",
    commodityAliases: ["Cotton", "Kapas", "Cotton (Unhulled)"],
    name: { en: "Cotton", mr: "कापूस", hi: "कपास" },
    unit: "quintal",
    group: "fibre",
  },
  {
    id: "soyabean",
    commodity: "Soyabean",
    commodityAliases: ["Soybean", "Soya Bean", "Soyabean"],
    name: { en: "Soybean", mr: "सोयाबीन", hi: "सोयाबीन" },
    unit: "quintal",
    group: "oilseed",
  },
  {
    id: "maize",
    commodity: "Maize",
    commodityAliases: ["Maize", "Makka", "Corn"],
    name: { en: "Maize", mr: "मका", hi: "मक्का" },
    unit: "quintal",
    group: "grain",
  },
  {
    id: "bajra",
    commodity: "Bajra(Pearl Millet/Cumbu)",
    commodityAliases: ["Bajra", "Pearl Millet", "Cumbu", "Bajri"],
    name: { en: "Bajra", mr: "बाजरी", hi: "बाजरा" },
    unit: "quintal",
    group: "grain",
  },
  {
    id: "jowar",
    commodity: "Jowar(Sorghum)",
    commodityAliases: ["Jowar", "Sorghum", "Jowari"],
    name: { en: "Jowar", mr: "ज्वारी", hi: "ज्वार" },
    unit: "quintal",
    group: "grain",
  },
  {
    id: "tur",
    commodity: "Arhar (Tur/Red Gram)(Whole)",
    commodityAliases: ["Arhar", "Tur", "Red Gram", "Pigeon Pea", "Arhar (Tur)"],
    name: { en: "Tur / Arhar", mr: "तूर", hi: "अरहर" },
    unit: "quintal",
    group: "pulse",
  },
  {
    id: "gram",
    commodity: "Bengal Gram(Gram)(Whole)",
    commodityAliases: ["Bengal Gram", "Gram", "Chickpea", "Chana", "Gram Raw(Whole)"],
    name: { en: "Gram", mr: "हरभरा", hi: "चना" },
    unit: "quintal",
    group: "pulse",
  },
  {
    id: "groundnut",
    commodity: "Groundnut",
    commodityAliases: ["Groundnut", "Peanut", "Ground Nut", "Moongfali"],
    name: { en: "Groundnut", mr: "भुईमूग", hi: "मूंगफली" },
    unit: "quintal",
    group: "oilseed",
  },
  {
    id: "sugarcane",
    commodity: "Sugarcane",
    commodityAliases: ["Sugarcane", "Sugar Cane", "Ganna"],
    name: { en: "Sugarcane", mr: "ऊस", hi: "गन्ना" },
    unit: "quintal",
    group: "sugarCrop",
  },
  {
    id: "grapes",
    commodity: "Grapes",
    commodityAliases: ["Grapes", "Grape", "Angoor"],
    name: { en: "Grapes", mr: "द्राक्षे", hi: "अंगूर" },
    unit: "quintal",
    group: "fruit",
  },
  {
    id: "banana",
    commodity: "Banana",
    commodityAliases: ["Banana", "Kela", "Banana - Ripe", "Banana - Green"],
    name: { en: "Banana", mr: "केळी", hi: "केला" },
    unit: "quintal",
    group: "fruit",
  },
  {
    id: "chilli",
    commodity: "Green Chilli",
    commodityAliases: ["Green Chilly", "Chilli Green", "Chili Green", "Chillies(Green)", "Chilli"],
    name: { en: "Green Chilli", mr: "हिरवी मिरची", hi: "हरी मिर्च" },
    unit: "quintal",
    group: "vegetable",
  },
  {
    id: "turmeric",
    commodity: "Turmeric",
    commodityAliases: ["Turmeric", "Haldi", "Turmeric (raw)"],
    name: { en: "Turmeric", mr: "हळद", hi: "हल्दी" },
    unit: "quintal",
    group: "spice",
  },
];

export const findCrop = (idOrCommodity: string) => {
  if (!idOrCommodity) return undefined;
  const target = idOrCommodity.trim().toLowerCase();
  return (
    crops.find((c) => c.id.toLowerCase() === target) ??
    crops.find((c) => c.commodity.toLowerCase() === target) ??
    crops.find((c) => c.commodityAliases?.some((a) => a.toLowerCase() === target)) ??
    crops.find((c) => c.name.en.toLowerCase() === target) ??
    crops.find((c) => c.name.mr === idOrCommodity.trim()) ??
    crops.find((c) => c.name.hi === idOrCommodity.trim())
  );
};

export function searchCrops(search: string): Crop[] {
  const query = search.normalize("NFKC").trim().toLowerCase();
  return crops.filter((crop) =>
    [crop.commodity, ...Object.values(crop.name), ...(crop.commodityAliases ?? [])].some((name) =>
      name.normalize("NFKC").toLowerCase().includes(query),
    ),
  );
}

export const INDIAN_STATES = [
  "Andhra Pradesh",
  "Assam",
  "Bihar",
  "Chandigarh",
  "Chattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu and Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "NCT of Delhi",
  "Odisha",
  "Pondicherry",
  "Punjab",
  "Rajasthan",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttrakhand",
  "West Bengal",
] as const;
