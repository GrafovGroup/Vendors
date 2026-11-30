import { townAreas } from "./town-areas";
import type { TownGuide } from "./guide-content";

// Identifiers match the community records in public/data/places.
// Metro names follow Statistics Canada's 2021 Census. The guides also include
// every provincial and territorial capital and each municipality with at least
// 200,000 residents in the 2021 Census, alongside the smaller-town guides.
export type CityArea = {
  province: string;
  slug: string;
  name: string;
  fr?: string;
  town?: TownGuide;
  places: readonly (readonly [placeId: string, name: string])[];
};

export const cityAreas: readonly CityArea[] = [
  { province: "AB", slug: "calgary", name: "Calgary", places: [["c-4806016", "Calgary"]] },
  { province: "AB", slug: "edmonton", name: "Edmonton", places: [["c-4811061", "Edmonton"]] },
  { province: "AB", slug: "lethbridge", name: "Lethbridge", places: [["c-4802012", "Lethbridge"]] },
  { province: "AB", slug: "red-deer", name: "Red Deer", places: [["c-4808011", "Red Deer"]] },
  { province: "BC", slug: "abbotsford-mission", name: "Abbotsford–Mission", places: [["c-5909052", "Abbotsford"], ["c-5909056", "Mission"]] },
  { province: "BC", slug: "burnaby", name: "Burnaby", places: [["c-5915025", "Burnaby"]] },
  { province: "BC", slug: "chilliwack", name: "Chilliwack", places: [["c-5909020", "Chilliwack"]] },
  { province: "BC", slug: "kamloops", name: "Kamloops", places: [["c-5933042", "Kamloops"]] },
  { province: "BC", slug: "kelowna", name: "Kelowna", places: [["c-5935010", "Kelowna"]] },
  { province: "BC", slug: "nanaimo", name: "Nanaimo", places: [["c-5921007", "Nanaimo"]] },
  { province: "BC", slug: "richmond", name: "Richmond", places: [["c-5915015", "Richmond"]] },
  { province: "BC", slug: "surrey", name: "Surrey", places: [["c-5915004", "Surrey"]] },
  { province: "BC", slug: "vancouver", name: "Vancouver", places: [["c-5915022", "Vancouver"]] },
  { province: "BC", slug: "victoria", name: "Victoria", places: [["c-5917034", "Victoria"]] },
  { province: "MB", slug: "winnipeg", name: "Winnipeg", places: [["c-4611040", "Winnipeg"]] },
  { province: "NB", slug: "fredericton", name: "Fredericton", places: [["c-1331069", "Fredericton"]] },
  { province: "NB", slug: "moncton", name: "Moncton", places: [["c-1327034", "Moncton"]] },
  { province: "NB", slug: "saint-john", name: "Saint John", places: [["c-1329050", "Saint John"]] },
  { province: "NL", slug: "st-johns", name: "St. John's", places: [["c-1001519", "St. John's"]] },
  { province: "NS", slug: "halifax", name: "Halifax", places: [["c-1209034", "Halifax"]] },
  { province: "NT", slug: "yellowknife", name: "Yellowknife", places: [["c-6106023", "Yellowknife"]] },
  { province: "NU", slug: "iqaluit", name: "Iqaluit", places: [["c-6204003", "Iqaluit"]] },
  { province: "ON", slug: "barrie", name: "Barrie", places: [["c-3543042", "Barrie"]] },
  { province: "ON", slug: "belleville-quinte-west", name: "Belleville–Quinte West", places: [["c-3512005", "Belleville"], ["c-3512015", "Quinte West"]] },
  { province: "ON", slug: "brampton", name: "Brampton", places: [["c-3521010", "Brampton"]] },
  { province: "ON", slug: "brantford", name: "Brantford", places: [["c-3529006", "Brantford"]] },
  { province: "ON", slug: "greater-sudbury", name: "Greater Sudbury", fr: "Grand Sudbury", places: [["c-3553005", "Greater Sudbury"]] },
  { province: "ON", slug: "guelph", name: "Guelph", places: [["c-3523008", "Guelph"]] },
  { province: "ON", slug: "hamilton", name: "Hamilton", places: [["c-3525005", "Hamilton"]] },
  { province: "ON", slug: "kingston", name: "Kingston", places: [["c-3510010", "Kingston"]] },
  { province: "ON", slug: "kitchener-cambridge-waterloo", name: "Kitchener–Cambridge–Waterloo", places: [["c-3530013", "Kitchener"], ["c-3530010", "Cambridge"], ["c-3530016", "Waterloo"]] },
  { province: "ON", slug: "london", name: "London", places: [["c-3539036", "London"]] },
  { province: "ON", slug: "markham", name: "Markham", places: [["c-3519036", "Markham"]] },
  { province: "ON", slug: "mississauga", name: "Mississauga", places: [["c-3521005", "Mississauga"]] },
  { province: "ON", slug: "oakville", name: "Oakville", places: [["c-3524001", "Oakville"]] },
  { province: "ON", slug: "oshawa", name: "Oshawa", places: [["c-3518013", "Oshawa"]] },
  { province: "ON", slug: "ottawa", name: "Ottawa", places: [["c-3506008", "Ottawa"]] },
  { province: "ON", slug: "peterborough", name: "Peterborough", places: [["c-3515014", "Peterborough"]] },
  { province: "ON", slug: "richmond-hill", name: "Richmond Hill", places: [["c-3519038", "Richmond Hill"]] },
  { province: "ON", slug: "st-catharines-niagara", name: "St. Catharines–Niagara", places: [["c-3526053", "St. Catharines"], ["c-3526043", "Niagara Falls"]] },
  { province: "ON", slug: "thunder-bay", name: "Thunder Bay", places: [["c-3558004", "Thunder Bay"]] },
  { province: "ON", slug: "toronto", name: "Toronto", places: [["c-3520005", "Toronto"]] },
  { province: "ON", slug: "vaughan", name: "Vaughan", places: [["c-3519028", "Vaughan"]] },
  { province: "ON", slug: "windsor", name: "Windsor", places: [["c-3537039", "Windsor"]] },
  { province: "PE", slug: "charlottetown", name: "Charlottetown", places: [["c-1102075", "Charlottetown"]] },
  { province: "QC", slug: "drummondville", name: "Drummondville", places: [["c-2449058", "Drummondville"]] },
  { province: "QC", slug: "gatineau", name: "Gatineau", places: [["c-2481017", "Gatineau"]] },
  { province: "QC", slug: "laval", name: "Laval", places: [["c-2465005", "Laval"]] },
  { province: "QC", slug: "longueuil", name: "Longueuil", places: [["c-2458227", "Longueuil"]] },
  { province: "QC", slug: "montreal", name: "Montréal", places: [["c-2466023", "Montréal"]] },
  { province: "QC", slug: "quebec-city", name: "Québec City", fr: "Québec", places: [["c-2423027", "Québec"]] },
  { province: "QC", slug: "saguenay", name: "Saguenay", places: [["c-2494068", "Saguenay"]] },
  { province: "QC", slug: "sherbrooke", name: "Sherbrooke", places: [["c-2443027", "Sherbrooke"]] },
  { province: "QC", slug: "trois-rivieres", name: "Trois-Rivières", places: [["c-2437067", "Trois-Rivières"]] },
  { province: "SK", slug: "regina", name: "Regina", places: [["c-4706027", "Regina"]] },
  { province: "SK", slug: "saskatoon", name: "Saskatoon", places: [["c-4711066", "Saskatoon"]] },
  { province: "YT", slug: "whitehorse", name: "Whitehorse", places: [["c-6001009", "Whitehorse"]] },
  ...townAreas,
];

export function cityName(city: CityArea, french: boolean) {
  return french ? city.fr || city.name : city.name;
}

export function cityPath(city: CityArea) {
  return "/coverage/" + city.province.toLowerCase() + "/" + city.slug;
}

export function cityQuotePath(area: CityArea, place: CityArea["places"][number], french: boolean, service?: string) {
  const city = area.places.length === 1 && !area.town ? cityName(area, french) : place[1];
  const values = new URLSearchParams({ city, province: area.province, placeId: place[0] });
  if (service) values.set("service", service);
  return "/request?" + values;
}

export function guidePhotoPath(city: CityArea) {
  return (city.town ? "towns/" : "cities/") + city.slug;
}

// The interactive finder needs destinations only. Keep guide copy on the server.
export function finderGuidePaths(areas: readonly CityArea[]) {
  return Object.fromEntries(areas.flatMap((area) => area.places.map(([id]) => [
    area.province + "/" + id,
    cityPath(area) + (area.places.length > 1 ? "?place=" + id : ""),
  ])));
}
