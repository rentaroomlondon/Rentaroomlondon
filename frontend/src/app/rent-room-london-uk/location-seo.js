import { areaSlug } from "./directory-areas";

// Hand-written SEO copy for key location pages: [H1, title tag, meta description].
const locationSeo = {
  "East Ham": ["Rent a Room in East Ham, London", "Rent a Room in East Ham | Shared Rooms Near East Ham", "Find a room to rent in East Ham, London. Shared accommodation near East Ham & Upton Park stations. Single, double, ensuite & studio rooms. Enquire today."],
  Hackney: ["Rent a Room in Hackney, London", "Rent a Room in Hackney | Shared Rooms Near Hackney Central", "Find a room to rent in Hackney, London. Shared House near Hackney Central station. Single, double, ensuite & studio rooms. Enquire today."],
  Camden: ["Rent a Room in Camden, London", "Rent a Room in Camden | Rooms in Share House Camden Town", "Find a room to rent in Camden, London. Rooms in Shared House near Camden Town & Chalk Farm stations. Single, double, ensuite & studio rooms. Enquire today."],
  Cricklewood: ["Rent a Room in Cricklewood, London", "Rent a Room in Cricklewood | Shared House Near Cricklewood", "Find a room to rent in Cricklewood, London. Shared house near Cricklewood station. Single, double, ensuite & studio rooms. Enquire today."],
  Harrow: ["Rent a Room in Harrow, London", "Rent a Room in Harrow | Shared Rooms Near Harrow-on-the-Hill", "Find a room to rent in Harrow, London. Shared accommodation near Harrow-on-the-Hill station. Single, double, ensuite & studio rooms. Enquire today."],
  Hendon: ["Rent a Room in Hendon, London", "Rent a Room in Hendon | Rent in Flatshare Near Hendon Central", "Find a room to rent in Hendon, London. Rent a room in flatshare near Hendon Central station. Single, double, ensuite & studio rooms. Enquire today."],
  Islington: ["Rent a Room in Islington, London", "Rent a Room in Islington | Rent a Room in Shared House Near Angel", "Find a room to rent in Islington, London. Rent a Room in Shared House near Angel station. Single, double, ensuite & studio rooms. Enquire today."],
  Kingsbury: ["Rent a Room in Kingsbury, London", "Rent a Room in Kingsbury | Shared Rooms Near Kingsbury", "Find a room to rent in Kingsbury, London. Shared accommodation near Kingsbury & Neasden stations. Single, double, ensuite & studio rooms. Enquire today."],
  Wembley: ["Rent a Room in Wembley, London", "Rent a Room in Wembley | Rooms To Let Near Wembley Park", "Find a room to rent in Wembley, London. Rooms to let in shared accommodation near Wembley Park station. Single, double, ensuite & studio rooms. Book a View"],
  "West Hampstead": ["Rent a Room in West Hampstead, London", "Rent a Room in West Hampstead | Flat Share Near West Hampstead", "Find a room to rent in West Hampstead, London. Flat Share near West Hampstead station. Single, double, ensuite & studio rooms. Enquire today."],
  Eltham: ["Rent a Room in Eltham, London", "Rent a Room in Eltham | Shared Accommodation Near Eltham", "Find a room to rent in Eltham, London. Shared accommodation near Eltham & Mottingham stations. Single, double, ensuite & studio rooms. Enquire today."],
  Clapham: ["Rent a Room in Clapham, London", "Rent a Room in Clapham | Rooms from Flatshare Near Clapham Common", "Find a room to rent in Clapham, London. Rent a rooms from flatshare near Clapham Common station. Single, double, ensuite & studio rooms. Enquire today."],
};

const locationSeoBySlug = new Map(Object.entries(locationSeo).map(([area, [h1, title, description]]) => [areaSlug(area), { h1, title, description }]));

// Returns { h1, title, description } for an area name such as "East Ham", or null.
export function getLocationSeo(areaName) {
  return areaName ? locationSeoBySlug.get(areaSlug(areaName)) || null : null;
}
