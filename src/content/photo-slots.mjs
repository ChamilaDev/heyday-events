// Every photo slot on the site, keyed by the caption the <Photo> placeholder shows.
// `npm run photos` fetches a stock photo for each slot (hand-picked Pexels ids in scripts/photo-picks.json,
// or an API search with `query` when a key is set), saves one image per slot to public/images
// and records it in src/content/photo-manifest.json. Captions listed together share one image, so the
// same event looks the same wherever it appears. Plain .mjs so the Node script can import it too.

/** @typedef {{ id: string; captions: string[]; query: string; orientation: "landscape" | "portrait" | "square"; position?: string }} PhotoSlot */
// `position` is the CSS object-position used when the frame crops the photo (keeps faces in portraits).

/** @type {PhotoSlot[]} */
export const photoSlots = [
  // Corporate
  { id: "keynote-stage", captions: ["Main stage reveal, Nordlys Summit", "Nordlys Summit keynote", "Keynote stage", "Keynote stage, Nordlys Summit"], query: "conference keynote stage audience lights", orientation: "landscape" },
  { id: "turbine-hall", captions: ["Turbine Hall main stage, wide shot"], query: "large industrial hall event stage wide", orientation: "landscape" },
  { id: "car-reveal", captions: ["Car reveal", "Car reveal under kinetic lights"], query: "car launch event stage lights", orientation: "landscape" },
  { id: "glasshouse-gala", captions: ["Gala in a glasshouse", "Gala dinner in a glasshouse"], query: "gala dinner tables chandelier evening", orientation: "landscape" },
  { id: "desert-arena", captions: ["Desert arena"], query: "desert event night lights", orientation: "landscape" },
  { id: "speaker", captions: ["Speaker on stage"], query: "speaker on stage microphone spotlight", orientation: "landscape" },
  { id: "silent-disco", captions: ["Silent-disco breakout, Boiler Room"], query: "silent disco headphones party", orientation: "portrait" },
  { id: "listening-pods", captions: ["Listening pods"], query: "conference lounge seating pods", orientation: "landscape" },
  { id: "riverside-dinner", captions: ["Riverside dinner"], query: "outdoor dinner riverside string lights", orientation: "landscape" },

  // Festivals
  { id: "festival-crowd", captions: ["Saltwater Festival crowd"], query: "festival crowd hands up confetti", orientation: "portrait" },
  { id: "festival-stage-dusk", captions: ["Saltwater main stage at dusk", "Main stage at dusk", "Festival main stage from the crowd"], query: "music festival main stage sunset crowd", orientation: "landscape" },
  { id: "festival-aerial", captions: ["Saltwater site from the air"], query: "festival site aerial view tents", orientation: "landscape" },
  { id: "festival-bar", captions: ["Festival bar"], query: "festival bar drinks counter", orientation: "landscape" },
  { id: "opening-party", captions: ["Opening night party"], query: "gallery opening night party people", orientation: "landscape" },
  { id: "lantern-market", captions: ["Lantern-lit stalls"], query: "night market lanterns stalls", orientation: "landscape" },

  // Weddings & private
  { id: "garden-ceremony", captions: ["Garden ceremony, Sintra"], query: "garden wedding ceremony flowers aisle", orientation: "portrait" },
  { id: "vine-ceremony", captions: ["Ceremony in the vines"], query: "vineyard wedding ceremony", orientation: "landscape" },
  { id: "long-table", captions: ["Long-table dinner in the vines", "Long table in the vines"], query: "long table outdoor dinner vineyard", orientation: "landscape" },
  { id: "courtyard-night", captions: ["Courtyard at night", "Courtyard party at night"], query: "moroccan courtyard party night candles", orientation: "landscape" },
  { id: "marquee-rain", captions: ["Marquee in the rain"], query: "wedding marquee tent rain", orientation: "landscape" },

  // Studio & production
  { id: "team-roof", captions: ["The whole team on the Coal Yard roof"], query: "team group photo rooftop city", orientation: "landscape" },
  { id: "load-in", captions: ["Crew loading in at 5 a.m."], query: "stage crew road cases load in", orientation: "portrait" },
  { id: "truss-towers", captions: ["Free-standing truss towers", "Truss towers going up"], query: "stage truss lighting rig construction", orientation: "landscape" },
  { id: "workshop", captions: ["Workshop shelves"], query: "workshop warehouse shelves props", orientation: "landscape" },
  { id: "tram-depot", captions: ["Tram depot interior"], query: "industrial venue interior empty brick", orientation: "landscape" },
  { id: "studio-london", captions: ["Coal Yard warehouse"], query: "london warehouse brick exterior", orientation: "landscape" },
  { id: "studio-lisbon", captions: ["Marvila studio"], query: "lisbon street colourful building", orientation: "landscape" },
  { id: "studio-dubai", captions: ["Alserkal Avenue"], query: "dubai warehouse art district", orientation: "landscape" },

  // Portraits (team, plus Jonas on /contact)
  { id: "portrait-maya", captions: ["Portrait, Maya Okafor"], query: "portrait woman creative director smiling", orientation: "portrait", position: "50% 25%" },
  { id: "portrait-luis", captions: ["Portrait, Luís Prata"], query: "portrait man beard smiling casual", orientation: "portrait", position: "50% 25%" },
  { id: "portrait-hana", captions: ["Portrait, Hana Al-Rashid"], query: "portrait woman professional confident", orientation: "portrait", position: "50% 25%" },
  { id: "portrait-ben", captions: ["Portrait, Ben Whitaker"], query: "portrait man glasses friendly", orientation: "portrait", position: "50% 25%" },
  { id: "portrait-ines", captions: ["Portrait, Inês Correia"], query: "portrait woman warm smile", orientation: "portrait", position: "50% 25%" },
  { id: "portrait-theo", captions: ["Portrait, Theo Mensah"], query: "portrait young man smiling outdoors", orientation: "portrait", position: "50% 25%" },
  { id: "portrait-priya", captions: ["Portrait, Priya Nair"], query: "portrait woman designer studio", orientation: "portrait", position: "50% 25%" },
  { id: "portrait-jonas", captions: ["Portrait, Jonas Weber"], query: "portrait man professional smiling", orientation: "portrait", position: "50% 25%" },
];
