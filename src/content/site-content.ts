// Heyday site content. Copy to src/content/site-content.ts.
// Fictional brand for a portfolio concept: people, clients, prices and figures are invented.

export type BrandColor = "tomato" | "cobalt" | "sun" | "mint" | "blush" | "ink";

export const site = {
  name: "Heyday",
  legalName: "Heyday Events Ltd",
  companyNo: "09412233",
  email: "hello@heyday.events",
  tagline: "Independent events studio · London · Lisbon · Dubai",
  booking: "Now booking spring–autumn 2027",
  nav: [
    { label: "Work", href: "/work" }, { label: "Services", href: "/services" }, { label: "About", href: "/about" },
    { label: "Journal", href: "/journal" }, { label: "Contact", href: "/contact" },
  ],
  socials: ["Instagram", "LinkedIn", "Vimeo"],
  sticker: "860 EVENTS · 31 COUNTRIES · SINCE 2014 · ",
};

export const studios = [
  { city: "London", lines: ["Unit 4, Coal Yard", "Hackney Wick, E9 5EN"], phone: "+44 20 7946 0321", team: 31, focus: "HQ and workshop · Europe & North America", color: "tomato" as BrandColor, photo: "Coal Yard warehouse" },
  { city: "Lisbon", lines: ["Rua da Moagem 12", "Marvila, 1950-195"], phone: "+351 21 000 4410", team: 21, focus: "Festivals & weddings · Southern Europe", color: "sun" as BrandColor, photo: "Marvila studio" },
  { city: "Dubai", lines: ["Warehouse 7, Alserkal", "Al Quoz 1"], phone: "+971 4 000 2218", team: 12, focus: "Corporate & launches · Gulf & South Asia", color: "cobalt" as BrandColor, photo: "Alserkal Avenue" },
];

export const clients = ["Nordlys Audio", "Mariner Bank", "Volta Motors", "Kiln Design Week", "Saltwater Festival", "Orla Hotels"];
export const moreClients = "Nordlys Audio, Mariner Bank, Volta Motors, Orla Hotels, Kiln Design Week, Fennel & Co, Atlas Air, Brightline Pharma and 60 more.";

// ---------- Home ----------
export const home = {
  lead: "Heyday plans and produces conferences, launches, weddings and festivals for people who want their guests talking about it for years, not minutes.",
  heroPhotos: [
    { caption: "Main stage reveal, Nordlys Summit", color: "cobalt" as BrandColor },
    { caption: "Garden ceremony, Sintra", color: "sun" as BrandColor },
    { caption: "Saltwater Festival crowd", color: "tomato" as BrandColor },
  ],
  heroStat: { kicker: "Last weekend", text: "18,400 people, 3 stages, zero queues at the bar." },
  statement: [
    { text: "Conferences that feel like ", accent: "festivals.", style: "serif-tomato" },
    { text: " Weddings that feel like ", accent: "home.", style: "serif-cobalt" },
    { text: " Festivals that run like ", accent: "clockwork.", style: "sun-highlight" },
  ],
  serviceCards: [
    { no: "01", title: "Corporate & brand", text: "Summits, launches, kick-offs and gala dinners that move a room and a share price.", meta: "320 events", color: "tomato" as BrandColor },
    { no: "02", title: "Weddings & private", text: "Weddings, milestone birthdays and weekends away, planned like a film shoot and felt like a party.", meta: "410 events", color: "cobalt" as BrandColor },
    { no: "03", title: "Festivals & public", text: "Music, food and culture events for thousands, from licensing to the last bin bag.", meta: "74 events", color: "sun" as BrandColor },
    { no: "04", title: "Design & production", text: "Set design, staging, lighting, sound and show-calling from our own in-house crew.", meta: "In-house crew of 46", color: "ink" as BrandColor },
  ],
  numbers: [
    { value: 860, suffix: "", label: "events since 2014" },
    { value: 31, suffix: "", label: "countries, from Reykjavík to Muscat" },
    { value: 94, suffix: "%", label: "of clients book us again", highlight: true },
    { value: 1.2, suffix: "M", label: "guests through our doors", decimals: 1 },
  ],
  process: [
    { no: "01", title: "Listen", text: "A workshop on who’s coming, what they should feel and what success looks like the morning after.", color: "tomato" as BrandColor },
    { no: "02", title: "Shape", text: "A concept, venue shortlist and honest budget within ten working days.", color: "cobalt" as BrandColor },
    { no: "03", title: "Build", text: "Design, suppliers, run-of-show and rehearsals, with a shared plan you can check any time.", color: "sun" as BrandColor },
    { no: "04", title: "Show", text: "We run the day so you can enjoy it, then send a full debrief within a week.", color: "ink" as BrandColor },
  ],
  processIntro: "One producer from first call to final bow, and a crew that has done it 860 times before.",
  // Section copy taken from reference/Main.dc.html.
  heroHeadline: { line1: "We make", line2: "rooms", accent: "roar." },
  heroCtas: { primary: { label: "Plan an event", href: "/contact" }, secondary: { label: "See our work", href: "/work" } },
  statementKicker: "What we do",
  recent: {
    heading: "Recent",
    accent: "noise",
    all: { label: "All 48 projects", href: "/work" },
    featured: { slug: "nordlys-summit-2026", caption: "Nordlys Summit keynote", label: "Lisbon · Corporate", text: "A two-day product summit for 2,400 people in a converted power station." },
    tiles: [
      { slug: "saltwater-festival", caption: "Saltwater main stage at dusk", label: "Comporta · Festival" },
      { slug: "amara-and-theo", caption: "Long-table dinner in the vines", label: "Douro Valley · Wedding" },
    ],
  },
  processHeading: { text: "How a Heyday", accent: "happens" },
  quote: { text: "Our CEO called it the best two days in the company’s history. Our CFO called it under budget. Nobody has ever made them agree before.", name: "Ingrid Solberg", role: "VP Brand, Nordlys Audio", initials: "IS" },
};

// ---------- About ----------
export const about = {
  lead: "We started in a Hackney warehouse in 2014 with one van, two producers and a wedding nobody else would take. Twelve years later we run events in 31 countries, still with our own crew and still answering the phone at 2 a.m.",
  stats: [{ value: "12", label: "years" }, { value: "64", label: "people" }, { value: "3", label: "studios" }],
  photos: [{ caption: "The whole team on the Coal Yard roof", color: "tomato" as BrandColor }, { caption: "Crew loading in at 5 a.m.", color: "cobalt" as BrandColor }],
  timeline: [
    { year: "2014", title: "One van, one wedding.", text: "Founders Maya Okafor and Luís Prata plan a 90-guest wedding in a Hackney car park. It rains. Everyone stays until 3 a.m.", color: "tomato" as BrandColor },
    { year: "2017", title: "Lisbon studio opens.", text: "Our first festival, Saltwater, launches on the Comporta coast with 2,000 people. This year: 18,400.", color: "cobalt" as BrandColor },
    { year: "2020", title: "The quiet year.", text: "We build our own staging and lighting workshop so we never depend on hire stock again.", color: "sun" as BrandColor },
    { year: "2023", title: "Dubai studio opens", text: "to look after clients across the Gulf and South Asia.", color: "ink" as BrandColor },
    { year: "2026", title: "Event number 860.", text: "We certify as a B Corp and cut event waste to landfill by 71% since 2022.", color: "tomato" as BrandColor },
  ],
  values: [
    { no: "01", title: "One producer, start to finish", text: "The person who takes your first call is the one calling the show on the night.", color: "tomato" as BrandColor },
    { no: "02", title: "Honest budgets", text: "Every quote is itemised, and we flag the costs we can cut before you have to ask.", color: "sun" as BrandColor },
    { no: "03", title: "Our own crew", text: "46 technicians, riggers and designers on staff. No mystery freelancers on show day.", color: "cobalt" as BrandColor },
    { no: "04", title: "Leave it better", text: "Reusable sets, local suppliers and a waste report after every event.", color: "mint" as BrandColor },
  ],
  team: [
    { name: "Maya Okafor", role: "Co-founder, Creative Director", color: "tomato" as BrandColor },
    { name: "Luís Prata", role: "Co-founder, Head of Production", color: "cobalt" as BrandColor },
    { name: "Hana Al-Rashid", role: "Studio Lead, Dubai", color: "sun" as BrandColor },
    { name: "Ben Whitaker", role: "Technical Director", color: "ink" as BrandColor },
    { name: "Inês Correia", role: "Head of Weddings", color: "mint" as BrandColor },
    { name: "Theo Mensah", role: "Festival Producer", color: "tomato" as BrandColor },
    { name: "Priya Nair", role: "Set & Spatial Design", color: "blush" as BrandColor },
    { name: "Jonas Weber", role: "Head of Client Partnerships", color: "cobalt" as BrandColor },
  ],
  hiring: "We’re hiring 4 roles",
  // Section copy taken from reference/About.dc.html.
  kicker: "About Heyday",
  heroHeadline: { line1: "64 people who", line2: "live for the", accent: "night before." },
  timelineHeading: { before: "A short,", accent: "loud", after: "history" },
  valuesHeading: { before: "Four things we", accent: "won’t", after: "compromise on" },
  teamHeading: { before: "The people", accent: "behind it" },
  studiosHeading: { before: "Three studios,", accent: "one crew" },
  // Hiring band (not in the reference; copy is new).
  hiringBand: {
    kicker: "Careers",
    heading: "We’re hiring",
    accent: "4 roles.",
    text: "Producers and crew for London, Lisbon and Dubai. If you’d rather write a run-of-show than sleep in, we should talk.",
    cta: { label: "Get in touch", href: "/contact" },
    sticker: "WE’RE HIRING · WE’RE HIRING · ",
  },
};

// ---------- Services ----------
export const services = [
  { title: "Conferences & summits", bg: "cobalt" as BrandColor, headline: "Two days people will clear their diaries for.", intro: "Product summits, sales kick-offs and industry conferences with stages built for the content, not the other way round.", includes: ["Agenda and speaker coaching", "Stage, AV and live streaming", "Registration and guest app", "Breakout and networking design"], size: "300–5,000", lead: "6–9 months", recent: "Nordlys Summit", photo: "Keynote stage, Nordlys Summit" },
  { title: "Product launches", bg: "tomato" as BrandColor, headline: "One reveal. Everyone filming it.", intro: "Launch moments for press, partners and the public, designed to look as good on a phone screen as in the room.", includes: ["Reveal concept and staging", "Press and influencer programme", "Content capture on site", "Embargo-safe guest management"], size: "80–1,500", lead: "3–6 months", recent: "Volta EV, Dubai", photo: "Car reveal under kinetic lights" },
  { title: "Galas & awards", bg: "sun" as BrandColor, headline: "Black tie that doesn’t feel stiff.", intro: "Dinners and award nights with pace: short speeches, great food and a dance floor that fills before dessert.", includes: ["Run-of-show and scripting", "Table plans and seating app", "Host and entertainment booking", "Fundraising tech for charity nights"], size: "150–1,200", lead: "4–8 months", recent: "Mariner Bank 50", photo: "Gala dinner in a glasshouse" },
  { title: "Weddings", bg: "blush" as BrandColor, headline: "Your wedding, minus the spreadsheet.", intro: "Full planning or the final months, in the UK, Portugal and across the Gulf. You make the decisions; we make them happen.", includes: ["Venue and supplier shortlists", "Design, florals and styling", "Guest travel and hotel blocks", "A coordinator glued to your side"], size: "40–400", lead: "9–18 months", recent: "Amara & Theo", photo: "Ceremony in the vines" },
  { title: "Private celebrations", bg: "mint" as BrandColor, headline: "Birthdays that become legends.", intro: "Milestones, anniversaries and weekend takeovers with the same crew and care we bring to a 5,000-person summit.", includes: ["Concept and theme design", "Venue takeovers and villas", "Music, performers and surprises", "Discreet, NDA-friendly team"], size: "20–300", lead: "2–6 months", recent: "A 50th in Marrakech", photo: "Courtyard party at night" },
  { title: "Festivals", bg: "ink" as BrandColor, headline: "Thousands of people, zero queues.", intro: "Music, food and culture festivals from licence application to the last litter pick, run by people who have done it for nine summers.", includes: ["Licensing and safety plans", "Site design and build", "Artist liaison and stage management", "Ticketing, bars and cashless"], size: "2,000–25,000", lead: "9–12 months", recent: "Saltwater Festival", photo: "Festival main stage from the crowd" },
];
// Page copy taken from reference/Services.dc.html.
export const servicesPage = {
  kicker: "Services",
  heroHeadline: { line1: "Six kinds of", accent: "unforgettable,", after: "one team." },
  lead: "Pick what you’re planning. Every service comes with a single producer, our in-house crew and a budget you can actually read.",
  listLabel: "Our services",
  engagementsHeading: { before: "Three ways to", accent: "work with us" },
  addOnsKicker: "Add to any event",
  faqHeading: { before: "Good", accent: "questions" },
  faqNote: { before: "Can’t see yours?", link: "Ask Jonas", href: "/contact", after: ", he answers within a day." },
};

export const engagements = [
  { kicker: "On the day", title: "Show crew", text: "You’ve planned it; we run it. Producer, stage manager, technicians and a rehearsal the day before.", price: "From £18k" },
  { kicker: "Most booked", title: "Full production", text: "Concept to clean-up: venue, design, suppliers, guests, show-calling and a debrief.", price: "From £60k", featured: true },
  { kicker: "Year-round", title: "Events partner", text: "A dedicated team for brands running 6+ events a year, with one retainer and one calendar.", price: "Retainer from £14k / month" },
];
export const engagementNote = "Budgets below cover our fees and production. Venue, catering and travel are quoted at cost with no hidden margin.";
export const addOns = ["Venue finding", "Set & spatial design", "Sound, light & video", "Guest app & RSVPs", "Travel & hotels", "Talent booking", "Waste report"];
export const faqs = [
  { q: "How early should we get in touch?", a: "For conferences and weddings, 9–12 months gives you the best venues. We have turned launches around in six weeks, but it costs more and limits the options." },
  { q: "Do you work outside your three cities?", a: "Yes. We have produced events in 31 countries. Our crew travels with our own kit, so quality doesn’t drop when the postcode changes." },
  { q: "How do your fees work?", a: "A fixed production fee agreed up front, plus suppliers at cost. You see every invoice. If we save money on a supplier, you keep it." },
  { q: "Can you work with our existing agency or venue?", a: "Often. We regularly slot in alongside brand agencies, in-house teams and venue coordinators, and we’re happy to just run the show." },
  { q: "What happens if it rains?", a: "There is always a wet-weather plan, costed and ready before the contract is signed. We have used it 112 times so far." },
];

// ---------- Work ----------
export type ProjectType = "Corporate" | "Private" | "Festival";
export const projects: { slug: string; title: string; type: ProjectType; place: string; stat: string; year: string; color: BrandColor; photo: string; hasCaseStudy?: boolean }[] = [
  { slug: "nordlys-summit-2026", title: "Nordlys Summit 2026", type: "Corporate", place: "Lisbon", stat: "2,400 guests", year: "2026", color: "cobalt", photo: "Keynote stage", hasCaseStudy: true },
  { slug: "saltwater-festival", title: "Saltwater Festival", type: "Festival", place: "Comporta", stat: "18,400 over 3 days", year: "2026", color: "tomato", photo: "Main stage at dusk" },
  { slug: "amara-and-theo", title: "Amara & Theo", type: "Private", place: "Douro Valley", stat: "160 guests", year: "2026", color: "sun", photo: "Long table in the vines" },
  { slug: "volta-ev-launch", title: "Volta EV launch", type: "Corporate", place: "Dubai", stat: "900 guests, 41M views", year: "2025", color: "ink", photo: "Car reveal" },
  { slug: "mariner-bank-50", title: "Mariner Bank at 50", type: "Corporate", place: "London", stat: "720-seat gala", year: "2025", color: "mint", photo: "Gala in a glasshouse" },
  { slug: "kiln-design-week", title: "Kiln Design Week", type: "Festival", place: "London", stat: "42 venues, 9 days", year: "2025", color: "blush", photo: "Opening night party" },
  { slug: "a-50th-in-marrakech", title: "A 50th in Marrakech", type: "Private", place: "Marrakech", stat: "120 guests, 3 nights", year: "2025", color: "tomato", photo: "Courtyard at night" },
  { slug: "orla-hotels-kick-off", title: "Orla Hotels kick-off", type: "Corporate", place: "Muscat", stat: "1,100 staff", year: "2024", color: "sun", photo: "Desert arena" },
  { slug: "lumen-night-market", title: "Lumen Night Market", type: "Festival", place: "Lisbon", stat: "6,000 a night", year: "2024", color: "cobalt", photo: "Lantern-lit stalls" },
];

// Page copy taken from reference/Work.dc.html.
export const workPage = {
  kicker: "Selected work · 2019–2026",
  heading: { before: "The", accent: "proof." },
  lead: "48 projects from a 90-guest dinner to an 18,000-person festival. Here are some we can show you.",
  filters: [
    { value: "All", label: "All" },
    { value: "Corporate", label: "Corporate" },
    { value: "Private", label: "Private" },
    { value: "Festival", label: "Festivals" },
  ] as const,
  caseStudySoon: "Case study soon",
  brands: { kicker: "Brands we’ve worked with", sticker: "94% BOOK AGAIN · 94% BOOK AGAIN · " },
};

// ---------- Case study ----------
export const caseStudy = {
  slug: "nordlys-summit-2026",
  title: "Nordlys Summit", year: "2026", tags: ["Corporate", "Product summit", "Lisbon · June 2026"],
  lead: "A Norwegian audio brand wanted its first global summit to feel less like a conference and more like a listening party. We turned a decommissioned power station into four sound-led worlds for 2,400 people.",
  heroPhoto: "Turbine Hall main stage, wide shot",
  facts: [{ label: "Client", value: "Nordlys Audio" }, { label: "Venue", value: "Central Tejo, Lisbon" }, { label: "Scope", value: "Full production" }, { label: "Timeline", value: "7 months, 2 days live" }],
  brief: { heading: "Make 2,400 people actually listen.", paragraphs: [
    "Nordlys had launched three products in a year and its partners were tired of slide decks. The leadership team wanted something people would remember, without losing the business content that justified flying everyone to Lisbon.",
    "The constraints were real: a listed building with no rigging points, a 36-hour build window and a sustainability target of zero single-use plastic on site.",
  ] },
  gallery: [
    { caption: "Silent-disco breakout, Boiler Room", color: "tomato" as BrandColor },
    { caption: "Free-standing truss towers", color: "sun" as BrandColor },
    { caption: "Listening pods", color: "ink" as BrandColor },
    { caption: "Riverside dinner", color: "mint" as BrandColor },
  ],
  worlds: [
    { no: "01", title: "Turbine Hall", text: "A 40-metre stage on free-standing truss towers, so we never touched the listed walls. Keynotes ran 18 minutes, maximum." },
    { no: "02", title: "Boiler Room", text: "Breakouts on wireless headphones, so four sessions ran side by side in one hall without a single partition." },
    { no: "03", title: "Listening pods", text: "Twelve acoustic pods built from reclaimed cork, where partners could test the new range before it shipped." },
    { no: "04", title: "The river", text: "A 2,400-seat dinner on the Tagus embankment, with a closing set from a Lisbon DJ collective as the sun went down." },
  ],
  results: [
    { value: "9.4", suffix: "/10", label: "average attendee rating" },
    { value: "€4.1M", label: "in partner pre-orders during the summit" },
    { value: "0", label: "single-use plastics on site", highlight: true },
    { value: "7%", label: "under the agreed budget" },
  ],
  quote: { text: "Our CEO called it the best two days in the company’s history. Our CFO called it under budget.", by: "Ingrid Solberg, VP Brand, Nordlys Audio" },
  next: { title: "Saltwater Festival", kicker: "Festival · Comporta", slug: "saltwater-festival" },
  // Section copy taken from reference/CaseStudy.dc.html.
  labels: { back: "All work", brief: "The brief", worldsKicker: "What we did", resultsKicker: "The morning after", next: "Next project" },
  worldsHeading: { before: "Four worlds, one", accent: "soundtrack" },
};

// ---------- Journal ----------
export const featuredPost = {
  category: "Festivals", read: "12 min read", title: "How we cut Saltwater’s waste by 71% in four summers",
  excerpt: "Deposit cups, a reusable stage and a very stubborn sustainability lead. The full numbers, including what didn’t work.",
  author: "Theo Mensah", authorRole: "Festival Producer", initials: "TM", date: "28 Nov 2026", photo: "Saltwater site from the air",
};
export const journalCategories = ["All", "Corporate", "Weddings", "Festivals", "Production", "Venues"] as const;
export const posts = [
  { category: "Venues", read: "6 min", title: "Nine Lisbon venues nobody has booked yet", excerpt: "Old factories, a tram depot and a rooftop with the best sunset in Alfama.", color: "cobalt" as BrandColor, photo: "Tram depot interior" },
  { category: "Weddings", read: "8 min", title: "The wet-weather plan: our 112 rainy days", excerpt: "What we keep in the van, and why every quote includes a marquee you hope you won’t need.", color: "blush" as BrandColor, photo: "Marquee in the rain" },
  { category: "Production", read: "10 min", title: "Building a 40-metre stage without touching a wall", excerpt: "Free-standing truss, ballast maths and a very patient heritage officer.", color: "ink" as BrandColor, photo: "Truss towers going up" },
  { category: "Corporate", read: "5 min", title: "Why we cap keynotes at 18 minutes", excerpt: "Attention, energy and the science of a room that stays awake after lunch.", color: "tomato" as BrandColor, photo: "Speaker on stage" },
  { category: "Festivals", read: "7 min", title: "Zero queues at the bar: how cashless changed Saltwater", excerpt: "Average wait went from 14 minutes to 90 seconds. Here is the set-up.", color: "sun" as BrandColor, photo: "Festival bar" },
  { category: "Production", read: "4 min", title: "Inside our London workshop", excerpt: "Where 300 reusable set pieces live between shows, and what each one has been.", color: "mint" as BrandColor, photo: "Workshop shelves" },
];
export const newsletter = { heading: "One good email", accent: "a month.", text: "New venues, behind-the-scenes builds and the occasional disaster story. 6,200 planners already read it." };

// Page copy taken from reference/Journal.dc.html.
export const journalPage = {
  kicker: "Journal",
  heading: { line1: "Notes from", accent: "backstage." },
  featuredLabel: "Featured",
  filterLabel: "Filter articles",
  newsletterForm: { label: "Email address", placeholder: "you@company.com", submit: "Subscribe", invalid: "That email doesn’t look right. Try again?", success: "You’re in.", successText: "The next one lands at the start of the month. No spam, ever." },
};

// ---------- Contact ----------
export const contact = {
  eventTypes: ["Conference", "Product launch", "Gala or awards", "Wedding", "Private party", "Festival"],
  budgets: ["Under £30k", "£30–60k", "£60–150k", "£150–400k", "£400k+", "Not sure yet"],
  defaults: { eventType: "Conference", budget: "£60–150k" },
  replyNote: "We reply within one working day. No mailing lists.",
  firstCall: { name: "Jonas Weber", role: "Head of Client Partnerships", quote: "I’ll ask a lot of questions, give you an honest budget range and tell you if we’re not the right fit." },
  weddingCall: "Inês runs our weddings team and books calls on Tuesdays and Thursdays.",
  success: (firstName: string) => `Got it, ${firstName || "thanks"}. Jonas will call you within one working day.`,
  // Page copy taken from reference/Contact.dc.html.
  kicker: "Contact",
  heading: { line1: "Tell us", line2: "the", accent: "plan." },
  fields: {
    eventType: "What are you planning?",
    name: { label: "Your name", placeholder: "Alex Morgan" },
    email: { label: "Email", placeholder: "alex@company.com" },
    company: { label: "Company", optional: "(optional)", placeholder: "Company name" },
    date: { label: "Rough date" },
    guests: { label: "Guests", placeholder: "e.g. 250" },
    location: { label: "Where?", optional: "(optional)", placeholder: "City, country or “help us choose”" },
    budget: "Budget",
    message: { label: "Anything else?", optional: "(optional)", placeholder: "The idea, the mood, the must-haves, the fears" },
  },
  errors: {
    name: "Tell us your name.",
    email: "That email doesn’t look right.",
    date: "Pick a month from now onwards.",
    guests: "Roughly how many? A whole number is fine.",
    message: "Keep it under 2,000 characters.",
  },
  submit: "Send the brief",
  sending: "Sending…",
  successLink: { before: "In the meantime, have a look at", link: "projects like yours", href: "/work", after: "." },
  reset: "Send another brief",
  firstCallKicker: "Your first call",
  wedding: { kicker: "Planning a wedding?", link: "Book a wedding call", subject: "Wedding call" },
  studiosHeading: { before: "Or come", accent: "say hello" },
};
