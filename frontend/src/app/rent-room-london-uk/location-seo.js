import { areaSlug, postcodesForArea } from "./directory-areas";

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
  Ealing: ["Rent a Room in Ealing, London", "Rent a Room in Ealing | Rooms in Shared Houses Near Ealing Broadway", "Find a room to rent in Ealing, London. Rooms in shared house near Ealing Broadway station. Single, double, ensuite & studio rooms. Book a View."],
  Greenwich: ["Rent a Room in Greenwich, London", "Rent a Room in Greenwich | Rooms in Shared Houses Near Greenwich", "Find a room to rent in Greenwich, London. Rooms in Shared Houses near Greenwich & Cutty Sark stations. Single, double, ensuite & studio rooms. Enquire today."],
  Stockwell: ["Rent a Room in Stockwell, London", "Rent a Room in Stockwell | Rooms in Shared House Near Stockwell", "Find a room to rent in Stockwell, London. Shared house near Stockwell & Oval stations. Single, double, ensuite & studio rooms. Enquire today."],
  Hammersmith: ["Rent a Room in Hammersmith, London", "Rent a Room in Hammersmith | Shared Rooms Near Hammersmith", "Find a room to rent in Hammersmith, London. Shared accommodation near Hammersmith station. Single, double, ensuite & studio rooms. Enquire today."],
  Bermondsey: ["Rent a Room in Bermondsey, London", "Rent a Room in Bermondsey | Shared Rooms Near Bermondsey", "Find a room to rent in Bermondsey, London. Shared accommodation near Bermondsey station. Single, double, ensuite & studio rooms. Enquire today."],
  "Canary Wharf": ["Rent a Room in Canary Wharf, London", "Rent a Room in Canary Wharf | Shared Rooms Near Canary Wharf", "Find a room to rent in Canary Wharf, London. Shared accommodation near Canary Wharf station. Single, double, ensuite & studio rooms. Enquire today."],
  "Chadwell Heath": ["Rent a Room in Chadwell Heath, London", "Rent a Room in Chadwell Heath | Rooms Near Chadwell Heath", "Find a room to rent in Chadwell Heath, London. Shared accommodation near Chadwell Heath station. Single, double, ensuite & studio rooms. Enquire today."],
  Dagenham: ["Rent a Room in Dagenham, London", "Rent a Room in Dagenham | Flatshare Near Dagenham Heathway", "Find a room to rent in Dagenham, London. Rent a rooms in flatshare near Dagenham Heathway station. Single, double, ensuite & studio rooms. Book a view."],
  Greenford: ["Rent a Room in Greenford, London", "Rent a Room in Greenford | Shared Rooms Near Greenford", "Find a room to rent in Greenford, London. Rent a rooms from flatshare near Greenford & Perivale stations. Single, double, ensuite & studio rooms. Enquire today."],
  Harlesden: ["Rent a Room in Harlesden, London", "Rent a Room in Harlesden | Shared Rooms Near Harlesden", "Find a room to rent in Harlesden, London. Shared accommodation near Harlesden station. Single, double, ensuite & studio rooms. Enquire today."],
  Leyton: ["Rent a Room in Leyton, London", "Rent a Room in Leyton | Shared Rooms Near Leyton", "Find a room to rent in Leyton, London. Shared accommodation near Leyton station. Single, double, ensuite & studio rooms. Enquire today."],
  "Old Street": ["Rent a Room in Old Street, London", "Rent a Room in Old Street | Shared Rooms Near Old Street", "Find a room to rent in Old Street, London. Shared accommodation near Old Street & Moorgate stations. Single, double, ensuite & studio rooms. Enquire today."],
  Redbridge: ["Rent a Room in Redbridge, London", "Rent a Room in Redbridge | Shared Rooms Near Redbridge", "Find a room to rent in Redbridge, London. Rent a rooms from flatshare near Redbridge & Wanstead stations. Single, double, ensuite & studio rooms. Enquire today."],
  "Shepherd's Bush": ["Rent a Room in Shepherd's Bush, London", "Rent a Room in Shepherd's Bush | Rooms Near Shepherd's Bush", "Find a room to rent in Shepherd's Bush, London. Shared accommodation near Shepherd's Bush station. Single, double, ensuite & studio rooms. Enquire today."],
  Stratford: ["Rent a Room in Stratford, London", "Rent a Room in Stratford | Shared Accommodation Near Stratford", "Find a room to rent in Stratford, London. Rent a room in shared accommodation near Stratford station. Single, double, ensuite & studio rooms. Book a view today."],
  Tooting: ["Rent a Room in Tooting, London", "Rent a Room in Tooting | Flatshare Near Tooting Broadway", "Find a room to rent in Tooting, London. Rent a rooms from flatshare near Tooting Broadway station. Single, double, ensuite & studio rooms. Enquire today."],
  Tottenham: ["Rent a Room in Tottenham, London", "Rent a Room in Tottenham | Shared Rooms Near Tottenham Hale", "Find a room to rent in Tottenham, London. Shared accommodation near Tottenham Hale station. Single, double, ensuite & studio rooms. Enquire today."],
  Walthamstow: ["Rent a Room in Walthamstow, London", "Rent a Room in Walthamstow | Rooms Near Walthamstow Central", "Find a room to rent in Walthamstow, London. Shared accommodation near Walthamstow Central station. Single, double, ensuite & studio rooms. Enquire today."],
  // Main directory page (/rent-room-london-uk), not an area page.
  London: ["Rent a Room in London, UK", "Rent a Room in London | Rooms in flatshare Near Tube Stations", "Find a room to rent in London. Rent a rooms from flatshare near tube & rail stations. Single, double, ensuite & studio rooms. Enquire today."],
};

const locationSeoBySlug = new Map(Object.entries(locationSeo).map(([area, [h1, title, description]]) => [areaSlug(area), { h1, title, description }]));

// Returns { h1, title, description } for an area name such as "East Ham", or null.
export function getLocationSeo(areaName) {
  return areaName ? locationSeoBySlug.get(areaSlug(areaName)) || null : null;
}

// Hand-written copy for the room type pages of an area
// (/rent-room-london-uk/single-rooms-to-rent-in-east-ham): [H1, title tag, meta description].
const roomTypeSeo = {
  "East Ham": {
    Single: ["Single Room to Rent in East Ham, London", "Single Room to Rent in Shared Accommodation, East Ham", "Affordable single rooms to rent in East Ham, London. Shared accommodation & flats near East Ham stations, ideal for students & professionals. Call today."],
    Double: ["Double Room to Rent in East Ham, London", "Double Room to Rent in Shared House, East Ham | Bills Included", "Double rooms to rent in East Ham, London. Shared accommodation near East Ham stations, great for couples or solo renters. Enquire now."],
    Ensuite: ["Ensuite Room to Rent in East Ham, London", "Ensuite Room to Rent in Shared House, East Ham", "Rent an ensuite room in East Ham, London with your own private bathroom. Shared accommodation near East Ham & Upton Park stations. Book a viewing today."],
    "Ensuite Double": ["Ensuite Double Room to Rent in East Ham, London", "Ensuite Double Room to Rent in Shared House, East Ham", "Ensuite double rooms to rent in East Ham, London with a private bathroom. Shared accommodation near East Ham & Upton Park stations. Enquire today."],
    Studio: ["Studio to Rent in East Ham, London", "Studio to Rent in Shared Accommodation, East Ham", "Studio to rent in East Ham, London, with bills included. Close to East Ham stations. Enquire or book a viewing today."],
  },
  Hackney: {
    Single: ["Single Room to Rent in Hackney, London", "Single Room to Rent in Shared Accommodation, Hackney | Near Central", "Affordable single rooms to rent in Hackney, London. Shared houses & flats near Hackney Central stations, ideal for students & professionals. Enquire today."],
    Double: ["Double Room to Rent in Hackney, London", "Double Room to Rent in Shared Accommodation, Hackney | Bills Included", "Double rooms to rent in Hackney, London. Shared accommodation near Hackney Central stations, great for couples or solo renters with bills included. Call now."],
    Ensuite: ["Ensuite Room to Rent in Hackney, London", "Ensuite Room to Rent in Shared House, Hackney | Near Hackney Central", "Rent an ensuite room in Hackney, London with your own private bathroom. Shared accommodation near Hackney Central stations. Book a viewing today."],
    "Ensuite Double": ["Ensuite Double Room to Rent in Hackney, London", "Ensuite Double Room to Rent in Shared House, Hackney, London", "Ensuite double rooms to rent in Hackney, London with a private bathroom. Shared house near Hackney Central & Hackney Downs stations. Enquire today."],
    Studio: ["Studio to Rent in Hackney, London", "Studio to Rent in Shared House, Hackney | Flatshare in UK", "Self-contained studios to rent in Hackney, London, with your own space and privacy. Close to Hackney Central stations. Enquire or book a viewing today."],
  },
  Camden: {
    Single: ["Single Room to Rent in Camden, London", "Single Room to Rent in Flatshare, Camden | Near Camden Town", "Affordable single rooms to rent in Camden, London. Shared houses & flats near Camden Town stations, ideal for students & professionals. Enquire today."],
    Double: ["Double Room to Rent in Camden, London", "Double Room to Rent in Shared Accommodation, Camden | Bills Included", "Spacious double rooms to rent in Camden, London. Shared accommodation near Camden Town stations, great for couples or solo renters. Enquire now."],
    Ensuite: ["Ensuite Room to Rent in Camden, London", "Ensuite Room to Rent in Shared House, Camden | Near Camden Town", "Rent an ensuite room in Camden, London with your own private bathroom. Shared accommodation near Camden Town & Chalk Farm stations. Book a viewing today."],
    "Ensuite Double": ["Ensuite Double Room to Rent in Camden, London", "Ensuite Double Room to Rent in Flatshare, Camden | Near Camden Town", "Ensuite double rooms to rent in Camden, London with a private bathroom. Shared accommodation near Camden Town & Chalk Farm stations. Enquire today."],
    Studio: ["Studio to Rent in Camden, London", "Studio to Rent in Shared Accommodation, Camden | Flatshare in London", "Studio rooms to rent with bills included in Camden, London, with your own space and privacy. Close to Camden Town stations. Enquire or book a viewing today."],
  },
  Cricklewood: {
    Single: ["Single Room to Rent in Shared House, Cricklewood, London", "Single Room to Rent in Shared House Cricklewood | Flatshare in UK", "Affordable single rooms to rent in Cricklewood, London. Shared houses & flats near Cricklewood stations, ideal for students & professionals. Enquire today."],
    Double: ["Double Room to Rent in Flatshare, Cricklewood, London", "Double Room to Rent in Flatshare, Cricklewood | Shared House in UK", "Double rooms to rent in Cricklewood, London. Shared accommodation near Cricklewood stations, great for couples or solo renters. Enquire now."],
    Ensuite: ["Ensuite Room to Rent in Shared Accommodation, Cricklewood, London", "Ensuite Room to Rent in Shared Accommodation, Cricklewood | Flatshare", "Rent an ensuite room in Cricklewood, London with your own private bathroom. Shared accommodation near Cricklewood stations. Book a viewing today."],
    "Ensuite Double": ["Ensuite Double Room to Rent in Cricklewood, London", "Ensuite Double Room to Rent in Shared Accommodation, Cricklewood", "Ensuite double rooms to rent in Cricklewood, London with a private bathroom. Shared accommodation near Cricklewood & Brent Cross stations. Enquire today."],
    Studio: ["Studio to Rent in Shared Accommodation Cricklewood, London", "Studio to Rent in Flatshare, Cricklewood | Shared Accommodation in UK", "Self-contained studios to rent in Cricklewood, London, with your own space and privacy. Close to Cricklewood stations. Enquire or book a viewing today."],
  },
  Harrow: {
    Single: ["Single Room to Rent in Shared House, Harrow, London", "Single Room to Rent in Shared Accommodation, Harrow | Rooms at 800 pcm", "Affordable single rooms to rent in Harrow, London. Shared houses & flats near Harrow-on-the-Hill stations, ideal for students & professionals."],
    Double: ["Double Room to Rent in Flatshare, Harrow, London", "Double Room to Rent in Flatshare, Harrow | Shared Accommodation, UK", "Double rooms to rent in Harrow, London. Shared accommodation near Harrow-on-the-Hill stations, great for couples or solo renters. Enquire now."],
    Ensuite: ["Ensuite Room to Rent in Shared House, Harrow, London", "Ensuite Room to Rent in Shared House, Harrow, UK", "Rent an ensuite room in Harrow, London with your own private bathroom. Shared accommodation near Harrow-on-the-Hill stations. Book a viewing today."],
    "Ensuite Double": ["Ensuite Double Room to Rent in Flatshare, Harrow, London", "Ensuite Double Room to Rent in Flatshare, Harrow, UK", "Ensuite double rooms to rent in Harrow, London with a private bathroom. Shared accommodation near Harrow-on-the-Hill stations. Enquire today."],
    Studio: ["Studio to Rent in Shared Accommodation, Harrow, London", "Studio to Rent in Harrow | Near Harrow-on-the-Hill", "Studio rooms to rent in Harrow, London, with your own space and privacy. Close to Harrow-on-the-Hill stations. Enquire or book a viewing today."],
  },
  Hendon: {
    Single: ["Single Room to Rent in Shared House, Hendon, London", "Single Room to Rent in Hendon | Near Hendon Central", "Affordable single rooms to rent in Hendon, London. Shared houses & flats near Hendon Central stations, ideal for students & professionals. Enquire today."],
    Double: ["Double Room to Rent in Flatshare, Hendon, London", "Double Room to Rent in Hendon | Near Hendon Central", "Spacious double rooms to rent in Hendon, London. Shared accommodation near Hendon Central stations, great for couples or solo renters. Enquire now."],
    Ensuite: ["Ensuite Room to Rent in Shared Accommodation, Hendon, London", "Ensuite Room to Rent in Hendon | Near Hendon Central", "Rent an ensuite room in Hendon, London with your own private bathroom. Shared accommodation near Hendon Central & Colindale stations. Book a viewing today."],
    "Ensuite Double": ["Ensuite Double Room to Rent in Flatshare, Hendon, London", "Ensuite Double Room to Rent in Hendon | Near Hendon Central", "Ensuite double rooms to rent in Hendon, London with a private bathroom. Shared accommodation near Hendon Central & Colindale stations. Enquire today."],
    Studio: ["Studio to Rent in Shared Accommodation, Hendon, London", "Studio to Rent in Hendon | Near Hendon Central", "Self-contained studios to rent in Hendon, London, with your own space and privacy. Close to Hendon Central stations. Enquire or book a viewing today."],
  },
};

// Returns { h1, title, description } for an area name or its postcode district
// ("East Ham" or "E6") plus a room type, or null when there is no custom copy.
export function getRoomTypeSeo(location, filter) {
  if (!location || !filter) return null;
  const area = Object.keys(roomTypeSeo).find((name) =>
    areaSlug(name) === areaSlug(location) || postcodesForArea(name).includes(location.toUpperCase())
  );
  const copy = area && roomTypeSeo[area][filter];
  if (!copy) return null;
  const [h1, title, description] = copy;
  return { h1, title, description };
}
