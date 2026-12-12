import { assetPath } from '../lib/assetPath';

export type AttractionCategory = 'all' | 'lakes' | 'trails' | 'heritage';

export interface GalleryPhoto {
  id: string;
  src: string;
  shortLabel: string;
  title: string;
  area: string;
  caption: string;
  vibeLine: string;
}

export interface RoomTab {
  id: string;
  label: string;
  headline: string;
  copy: string;
  highlights: string[];
  metricValue: string;
  metricLabel: string;
}

export interface FeaturedAttraction {
  id: string;
  name: string;
  category: Exclude<AttractionCategory, 'all'>;
  categoryLabel: string;
  distanceKm: string;
  travelTime: string;
  bestTime: string;
  image: string;
  summary: string;
  hostNote: string;
}

export interface DirectoryAttraction {
  id: string;
  name: string;
  category: Exclude<AttractionCategory, 'all'>;
  categoryLabel: string;
  distanceKm: string;
  travelTime: string;
  bestTime: string;
  elevationOrEra: string;
  summary: string;
  hostTip: string;
}

export interface ItineraryDay {
  day: number;
  label: string;
  title: string;
  pace: string;
  stops: {
    time: string;
    place: string;
    detail: string;
  }[];
}

export interface GuestReview {
  id: string;
  name: string;
  origin: string;
  stayPeriod: string;
  nights: number;
  highlight: string;
  quote: string;
}

export const PROPERTY_IMAGES = {
  // Real photos of the suite (public/images/suite/)
  suiteOverview: assetPath('/images/suite/suite-overview.jpg'),
  bedroom: assetPath('/images/suite/four-poster-bedroom.jpg'),
  loft: assetPath('/images/suite/loft-lounge.jpg'),
  kitchenette: assetPath('/images/suite/kitchenette.jpg'),
  teaCorner: assetPath('/images/suite/tea-coffee-corner.jpg'),
  windowNook: assetPath('/images/suite/window-nook.jpg'),
  dressingTable: assetPath('/images/suite/dressing-table.jpg'),
  stairs: assetPath('/images/suite/stairs-to-loft.jpg'),
  // Nearby attractions (public/images/attractions/)
  bhimtalLake: assetPath('/images/attractions/bhimtal-lake.jpg'),
  sattal: assetPath('/images/attractions/sattal-forest.jpg'),
  naukuchiatal: assetPath('/images/attractions/naukuchiatal-lake.jpg'),
} as const;

/** Nightly rate, shown in the hero spec strip and in House Basics. */
export const RATE = {
  price: '₹6,000',
  guests: 'up to 4 guests',
  extraGuests: 'Charge for extra guests can be discussed',
} as const;

export const PROPERTY_SPECS = [
  { label: 'Altitude', value: '1,370 m', note: 'Mist literally drifts past the deck' },
  { label: 'Work Wi-Fi', value: '150 Mbps', note: 'Fiber + 24h power backup' },
  { label: 'Per Suite / Night', value: RATE.price, note: `For ${RATE.guests} · Groceries included` },
  { label: 'To Bhimtal Lake', value: '≈ 2 km', note: 'As the crow flies · short drive' },
] as const;

/** Current offers, shown as a centred row under the spec strip. Empty the list to hide the row. */
export const SPECIAL_OFFERS: readonly string[] = [
  'Seasonal Discount Available',
  'Extra Long Stay Discount also Available, such as WFH, etc.',
];

/** Statement band between the suite and the Bhimtal guide. One point per phrase, in order. */
export const STAY_PROMISE = {
  eyebrow: 'Your home away from home',
  phrases: ['Work in Peace,', 'Eat Healthy,', 'Relax in Nature!'],
  points: [
    { value: '150 Mbps', detail: 'Fiber Wi-Fi with 24h power backup, and quiet surroundings to focus in.' },
    { value: '24/7', detail: 'Kitchen and groceries to cook your own healthy meals, or ask us to cook (chargeable).' },
    { value: '≈ 2 km', detail: 'To Bhimtal Lake, with pine hills and lush greenery all around you.' },
  ],
  ctaLabel: 'See Long-Stay Offers',
} as const;

/** Long-stay discount panel, shown just above the enquiry form. */
export const LONG_STAY_OFFER = {
  eyebrow: 'Special Long-Stay Discounts',
  heading: 'Stay Longer, Save More!',
  intro:
    'Planning an extended stay? We offer special discounts for work-from-home professionals, remote workers and anyone after a peaceful home away from home, surrounded by lush greenery.',
  /** Highlighted in the long-stay panel and in House Basics. */
  discount: { value: '10% off', condition: '4+ nights' },
  facilitiesHeading: 'Our special facilities',
  /** `icon` is a key of FACILITY_ICONS in LongStayOffer.tsx. */
  facilities: [
    { icon: 'work', title: 'Peaceful workspace', detail: 'Quiet surroundings, ideal for remote working' },
    { icon: 'home', title: 'Comfortable stay', detail: 'Homely suite with essential amenities' },
    { icon: 'food', title: 'Kitchen & groceries 24/7', detail: 'Cook your own meals, or have them cooked on request (chargeable)' },
    { icon: 'pickup', title: 'Airport pickup', detail: 'Chargeable · 12 hours’ prior notice needed' },
    { icon: 'discount', title: 'Long-stay discounts', detail: 'Attractive savings on extended stays' },
  ],
  tagline: 'Work in Peace, Eat Healthy, Relax in Nature!',
  contactLine: 'Contact us for exclusive long-stay packages.',
  enquireLabel: 'Send an Enquiry',
  whatsappLabel: 'Chat on WhatsApp',
} as const;

/**
 * Photo tour of the suite. Order matters:
 * - [0..3] are the Hero preview tabs (the first one is the default hero image),
 * - [1] and [2] fill the two large tiles of the SuiteShowcase gallery,
 * - all of them appear in the fullscreen lightbox tour.
 */
export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'suite',
    src: PROPERTY_IMAGES.suiteOverview,
    shortLabel: 'The Suite',
    title: 'The A-Frame Attic Suite',
    area: 'Main floor · Bed, desk & stairs to the loft',
    vibeLine: 'Pine-panelled from floor to the pitched roof, lit warm after dark.',
    caption:
      'The whole space at a glance: a draped four-poster bed under the vaulted pine ceiling, a lit under-stair shelf, and wooden stairs climbing to the loft.',
  },
  {
    id: 'bedroom',
    src: PROPERTY_IMAGES.bedroom,
    shortLabel: 'Bedroom',
    title: 'Four-Poster Bedroom',
    area: 'Main floor · Canopy bed & dressing table',
    vibeLine: 'Sheer canopy drapes, fairy lights and a chandelier overhead.',
    caption:
      'A four-poster bed wrapped in sheer white drapes, with a lit dressing table and two chairs across the room.',
  },
  {
    id: 'loft',
    src: PROPERTY_IMAGES.loft,
    shortLabel: 'Loft',
    title: 'Loft Lounge',
    area: 'Upper floor · Under the A-frame peak',
    vibeLine: 'A shaggy rug and a pile of cushions tucked under the roof beams.',
    caption:
      'Up the stairs, a cosy lounge loft right under the roof peak, laid with a deep shag rug, bolsters and cushions.',
  },
  {
    id: 'kitchenette',
    src: PROPERTY_IMAGES.kitchenette,
    shortLabel: 'Kitchenette',
    title: 'Kitchenette',
    area: 'Main floor · Two-burner stove & chimney',
    vibeLine: 'Cook a quick Maggi at midnight without leaving the suite.',
    caption:
      'A wooden kitchenette with a two-burner gas stove, an extractor chimney, a dish rack and cabinets for crockery.',
  },
  {
    id: 'tea-corner',
    src: PROPERTY_IMAGES.teaCorner,
    shortLabel: 'Tea Corner',
    title: 'Tea & Coffee Corner',
    area: 'Main floor · Kettle, cups & snacks',
    vibeLine: 'Chai on demand, any hour of the day.',
    caption:
      'An electric kettle, a flask, mugs, wine glasses and a tray of snacks, tea and coffee, set out and ready to go.',
  },
  {
    id: 'window-nook',
    src: PROPERTY_IMAGES.windowNook,
    shortLabel: 'Window Nook',
    title: 'Window Nook',
    area: 'Under the eaves · Floor cushions',
    vibeLine: 'Curl up by the window with a book and a blanket.',
    caption:
      'A low floor bed and cushions beneath a curtained window, tucked into the slope of the A-frame roof.',
  },
  {
    id: 'dressing-table',
    src: PROPERTY_IMAGES.dressingTable,
    shortLabel: 'Dressing Table',
    title: 'Dressing Table',
    area: 'Main floor · Mirror & seating',
    vibeLine: 'A proper mirror, good light and somewhere to sit.',
    caption:
      'A wooden dressing table with a framed mirror and a warm pendant lamp, plus two cushioned chairs.',
  },
  {
    id: 'stairs',
    src: PROPERTY_IMAGES.stairs,
    shortLabel: 'Stairs',
    title: 'Stairs to the Loft',
    area: 'Main floor → loft',
    vibeLine: 'Solid wooden steps up to the lounge under the roof.',
    caption:
      'A steep wooden staircase alongside the bed leads up to the loft lounge.',
  },
];

export const ROOM_TABS: RoomTab[] = [
  {
    id: 'sleep',
    label: 'Sleep & Views',
    headline: 'Wake up to lake fog, not hotel hallway noise',
    copy: 'You get the entire upper floor to yourself with a private stone-step entry, a single acoustic door, and thick slate walls that stay breezy in summer and cozy in winter.',
    metricValue: '640 sq ft',
    metricLabel: 'Private suite + covered deck',
    highlights: [
      'Solid teak double bed with orthopedic latex mattress & crisp cotton percale',
      'Single door opening straight from the bed onto the lake veranda',
      'Hot pressurized rain shower with locally pressed Himalayan apricot bath oils',
      'Blackout khadi drapes for guilt-free 10 AM mountain sleep-ins',
    ],
  },
  {
    id: 'work',
    label: 'Workcation Setup',
    headline: 'Actually reliable Wi-Fi so you can extend your trip',
    copy: 'No pretending 3G hotspot counts as "work-friendly." We run dedicated 150 Mbps fiber straight into the suite backed by a 24-hour lithium inverter.',
    metricValue: '150 Mbps',
    metricLabel: 'Symmetrical fiber + power backup',
    highlights: [
      'Dedicated router inside the room with clean video-call upload speeds',
      'Window-facing solid teak desk with real chair & surge-protected plugs',
      'Zero generator noise — silent automatic battery switchover during storms',
      'Fresh pour-over coffee & Kausani green tea stocked at your desk',
    ],
  },
  {
    id: 'food',
    label: 'Food & Chai',
    headline: 'Groceries included, so cook whenever you like',
    copy: 'Skip overpriced tourist buffets. Cook your own breakfast, lunch and dinner in the suite’s kitchenette with the groceries we provide. Want a night off? Our caretaker family can cook for you on request, at an extra charge.',
    metricValue: 'Included',
    metricLabel: 'Groceries · Meals on request are chargeable',
    highlights: [
      'Two-burner gas stove, dish rack and crockery for cooking your own meals',
      'Bottomless masala chai, Kausani green tea & freshly ground pour-over',
      'Hearthside Kumaoni thali dinners cooked fresh on request (chargeable)',
      'Filtered mountain spring water refilled daily in glass carafes',
    ],
  },
  {
    id: 'chill',
    label: 'Night & Arrival',
    headline: 'Easy road access, zero mall-road traffic chaos',
    copy: 'Tucked into the quiet Nishola hillside on the Bhowali range, about 2 km from Bhimtal Lake as the crow flies — close to the lakes, far enough that all you hear at night are crickets.',
    metricValue: '45 min',
    metricLabel: 'Drive from Kathgodam Railway Station',
    highlights: [
      'Wood-burning stone fireplace stocked with seasoned oak logs (Oct – Mar)',
      'Private gated car parking bay with smooth hill-road entry',
      'Curated mini-library of Kumaon lore, indie photography & board games',
      'Trusted local drivers on speed dial for station pickups & Sattal runs',
    ],
  },
];

export const FEATURED_ATTRACTIONS: FeaturedAttraction[] = [
  {
    id: 'bhimtal-lake',
    name: 'Bhimtal Lake & Island',
    category: 'lakes',
    categoryLabel: 'Lakes & Kayaks',
    distanceKm: '≈ 2 km',
    travelTime: 'Short drive',
    bestTime: '06:30 – 09:00',
    image: PROPERTY_IMAGES.bhimtalLake,
    summary:
      'Bigger, greener, and way less crowded than Nainital. Grab an early wooden rowboat out to the tiny forested island right in the middle of the lake.',
    hostNote:
      'Head to the old stone dam end before 08:00 — the water turns into a literal mirror and you get the whole lake practically to yourself before day-trippers roll in.',
  },
  {
    id: 'sattal',
    name: 'Sattal Forest Lakes',
    category: 'trails',
    categoryLabel: 'Forest & Trails',
    distanceKm: '≈ 1.5 km',
    travelTime: '10 min drive',
    bestTime: '07:00 – 11:30',
    image: PROPERTY_IMAGES.sattal,
    summary:
      'Seven interconnected turquoise lakes hidden inside thick oak and deodar woods. Insane birding, quiet pine-needle trails, and zero honking.',
    hostNote:
      'Skip the crowded main picnic dock and walk the quiet dirt loop past Nal Damyanti Tal and Garuda Tal. Bring your camera for iridescent blue magpies.',
  },
  {
    id: 'naukuchiatal',
    name: 'Naukuchiatal',
    category: 'lakes',
    categoryLabel: 'Lakes & Kayaks',
    distanceKm: '≈ 5.5 km',
    travelTime: '15–20 min drive',
    bestTime: '15:30 – 18:00',
    image: PROPERTY_IMAGES.naukuchiatal,
    summary:
      'The deepest nine-cornered lake in the region, framed by lotus blooms and terraced hillsides. Best spot around for sunset kayaking or doing absolutely nothing.',
    hostNote:
      'Walk the shaded western footpath around 16:30, then grab hot ginger-lemon tea at the tiny ridge café above Kamal Tal.',
  },
];

export const DIRECTORY_ATTRACTIONS: DirectoryAttraction[] = [
  {
    id: 'bhimeshwar-temple',
    name: 'Bhimeshwar Mahadev Temple',
    category: 'heritage',
    categoryLabel: 'Old-School Gems',
    distanceKm: '0.9 km',
    travelTime: '12 min walk',
    bestTime: '07:00 – 10:00',
    elevationOrEra: '17th Century Stone Shrine',
    summary:
      'A peaceful carved-stone Kumaoni Shiva temple tucked right beside the lake outlet with slatted timber eaves and cool slate courtyards.',
    hostTip:
      'Super easy loop right after your morning lake walk — stop for 15 quiet minutes before heading back up for breakfast.',
  },
  {
    id: 'butterfly-research',
    name: 'Butterfly Research Centre, Jones Estate',
    category: 'heritage',
    categoryLabel: 'Old-School Gems',
    distanceKm: '2.1 km',
    travelTime: '8 min drive',
    bestTime: '10:30 – 15:00',
    elevationOrEra: '2,400+ Himalayan Specimens',
    summary:
      'A delightfully nerdy hidden gem inside a colonial oak bungalow housing India’s fourth-largest collection of Himalayan butterflies and giant moths.',
    hostTip:
      'Tell us the night before so we can call ahead for the curator walkthrough — the shaded estate walk up to the bungalow is worth it alone.',
  },
  {
    id: 'folk-culture-museum',
    name: 'Lok Sanskriti Sangrahalaya',
    category: 'heritage',
    categoryLabel: 'Old-School Gems',
    distanceKm: '1.8 km',
    travelTime: '6 min drive',
    bestTime: '10:00 – 16:30',
    elevationOrEra: 'Kumaoni Folk & Aipan Art',
    summary:
      'An intimate private museum celebrating traditional Kumaoni Aipan geometric art, antique copper craft, wood carvings, and prehistoric Himalayan rock art.',
    hostTip:
      'Don’t rush past the upstairs room — the 19th-century archival hill photos of old Kumaon trails are genuinely fascinating.',
  },
  {
    id: 'hidimba-parvat',
    name: 'Hidimba Parvat Ridge Trail',
    category: 'trails',
    categoryLabel: 'Forest & Trails',
    distanceKm: '3.6 km',
    travelTime: '10 min drive to start',
    bestTime: '06:30 – 09:30',
    elevationOrEra: '1,620 m · 4 km Pine Loop',
    summary:
      'A crisp pine-scented hike up to the Vankhandi wildlife ridge with wide-angle views over Bhimtal valley and distant snow peaks on clear mornings.',
    hostTip:
      'Wear sneakers with real grip — dry pine needles get slippery. Grab our bamboo walking sticks from the front entry before heading out.',
  },
];

export const ITINERARY_DAYS: ItineraryDay[] = [
  {
    day: 1,
    label: 'Day 01',
    title: 'Main Character Arrival & Lake Dusk',
    pace: 'Zero rushing · All on foot',
    stops: [
      {
        time: '14:30',
        place: 'Drop Bags & Deck Chai',
        detail: 'Kick off your shoes on the veranda with hot Kausani green tea and roasted pahadi walnuts while the lake clouds roll in.',
      },
      {
        time: '16:15',
        place: 'Bhimtal Embankment & Island Row',
        detail: 'Head down to Bhimtal Lake for a slow wooden rowboat loop around the central island as the light turns gold.',
      },
      {
        time: '18:00',
        place: 'Bhimeshwar Stone Courtyard',
        detail: 'Catch the evening bells at the 17th-century temple right beside the dam wall before twilight.',
      },
      {
        time: '20:00',
        place: 'Fireplace Kumaoni Dinner',
        detail: 'Head back to crackling oak logs and cook your own dinner, or request a Kumaoni spread of bhatt ki churkani and red mountain rice (chargeable).',
      },
    ],
  },
  {
    day: 2,
    label: 'Day 02',
    title: 'Sattal Forest Mode & Hidden Estates',
    pace: 'Outdoorsy morning · Slow afternoon',
    stops: [
      {
        time: '07:15',
        place: 'Sattal Secret Shoreline Loop',
        detail: '10-minute scenic drive into the oak sanctuary for forest trails around Nal Damyanti Tal and Garuda Tal.',
      },
      {
        time: '11:30',
        place: 'Butterfly Research Centre',
        detail: 'Step inside the historic Jones Estate bungalow for rare Himalayan butterflies and vintage natural-history vibes.',
      },
      {
        time: '13:30',
        place: 'Bhowali Orchard & Café Stop',
        detail: 'Pick up fresh mountain peaches, wildflower honey, and grab coffee along shaded orchard roads.',
      },
      {
        time: '16:30',
        place: 'Golden Hour Reading or Remote Sprint',
        detail: 'Wrap up work or sink into the veranda daybed with playlists and mountain mist.',
      },
    ],
  },
  {
    day: 3,
    label: 'Day 03',
    title: 'Ridge Sunrise, Kayaks & Goodbye',
    pace: 'Big views · Easy checkout',
    stops: [
      {
        time: '06:45',
        place: 'Hidimba Parvat Morning Hike',
        detail: 'Watch valley mist lift off the lakes from the pine ridge above Bhimtal — totally worth the early alarm.',
      },
      {
        time: '09:15',
        place: 'Big Veranda Breakfast',
        detail: 'Cook up a slow breakfast, or request one in advance (chargeable), with one last coffee facing the water.',
      },
      {
        time: '11:30',
        place: 'Naukuchiatal & Folk Art Museum',
        detail: 'Swing by Lok Sanskriti Sangrahalaya and spend a final hour by Naukuchiatal’s wooden dock before heading to Kathgodam.',
      },
    ],
  },
];

export const GUEST_REVIEWS: GuestReview[] = [
  {
    id: 'r1',
    name: 'Meera & Siddharth K.',
    origin: 'Pune',
    stayPeriod: 'Nov 2025',
    nights: 4,
    highlight: 'Zero-drop workcation + insane morning lake fog',
    quote:
      'We booked for a 4-day workcation and genuinely didn’t want to leave. Took client calls all day from the teak desk with rock-solid fiber Wi-Fi, then walked down to the lake at 5 PM with zero Nainital chaos.',
  },
  {
    id: 'r2',
    name: 'Ananya Deshmukh',
    origin: 'Bengaluru',
    stayPeriod: 'Mar 2026',
    nights: 5,
    highlight: 'Real Kumaoni food & the secret Sattal trail',
    quote:
      'Most hill Airbnbs look aesthetic in photos and feel freezing or half-baked IRL. This place is the opposite — warm stone, proper linen, incredible bhatt ki churkani by the hearth, and spot-on local recommendations.',
  },
  {
    id: 'r3',
    name: 'Rohan Oberoi',
    origin: 'New Delhi',
    stayPeriod: 'Jan 2026',
    nights: 3,
    highlight: 'Easy Shatabdi weekend escape from Delhi',
    quote:
      'Caught the morning train to Kathgodam and was sipping chai on this veranda 45 minutes later. Watching the lights reflect across Bhimtal Lake with a real wood fireplace crackling behind us was peak winter.',
  },
];

export const ARRIVAL_ROUTES = [
  {
    hub: 'Kathgodam Railway Station (KGM)',
    distance: '22 km',
    duration: '45 min drive',
    notes: 'Direct Shatabdi & overnight trains from Delhi. We can send our regular local cab.',
  },
  {
    hub: 'Pantnagar Airport (PGH)',
    distance: '56 km',
    duration: '1 hr 40 min',
    notes: 'Short daily flights from Delhi & Dehradun with a scenic uphill drive. Airport pickup available (chargeable) with 12 hours’ prior notice.',
  },
  {
    hub: 'Delhi NCR Road Trip (NH-9)',
    distance: '302 km',
    duration: '6 hr 30 min',
    notes: 'Smooth highway run till Haldwani, then an easy 20 km mountain climb with private parking.',
  },
  {
    hub: 'Nainital Mall Road (Optional Detour)',
    distance: '21 km',
    duration: '45 min drive',
    notes: 'Visit for momos or boat rides, then escape back to Bhimtal’s peaceful lake views.',
  },
] as const;

export const SEASONS = [
  {
    season: 'Spring · Mar – May',
    temp: '12°C – 24°C',
    note: 'Blooming rhododendrons, sunny deck mornings, prime kayak weather.',
  },
  {
    season: 'Monsoon · Jul – Sep',
    temp: '16°C – 22°C',
    note: 'Clouds literally drifting through the veranda, deep emerald hills, zero crowds.',
  },
  {
    season: 'Autumn · Oct – Nov',
    temp: '9°C – 20°C',
    note: 'Crispest blue skies, sharpest mountain views, golden light every evening.',
  },
  {
    season: 'Winter · Dec – Feb',
    temp: '3°C – 14°C',
    note: 'Sunny afternoons outdoors and wood-fireplace coziness after sunset.',
  },
] as const;

/**
 * Spots pre-bookmarked when the page loads. Derived from FEATURED_ATTRACTIONS by id
 * so renaming an attraction can't silently leave a stale name in the shortlist.
 */
export const DEFAULT_SAVED_SPOT_IDS = ['bhimtal-lake'] as const;

export const DEFAULT_SAVED_SPOTS: string[] = FEATURED_ATTRACTIONS.filter((spot) =>
  (DEFAULT_SAVED_SPOT_IDS as readonly string[]).includes(spot.id)
).map((spot) => spot.name);

/** Who runs the stay. Used in the footer, the house-details list and the booking form. */
export const HOSTS = {
  host: 'Manash Kumar Roy',
  coHost: 'Madhumita Roy',
  /** First names, for friendly copy such as "Manash & Madhumita usually reply…". */
  shortNames: 'Manash & Madhumita',
  email: 'chaayaneer@gmail.com',
  phoneDisplay: '+91 79807 89278',
  /** E.164 format; turned into a WhatsApp link by whatsappUrl(). */
  phoneTel: '+917980789278',
} as const;

/** The stay's Instagram profile, shown in the footer with its scannable QR code. */
export const INSTAGRAM = {
  handle: '@chaayaneer',
  url: 'https://www.instagram.com/chaayaneer?avpt=OHVnMnoxM21vaGxk',
  qrImage: assetPath('/images/social/instagram-qr.jpg'),
} as const;

/** Website credit shown at the bottom of the footer. */
export const DEVELOPER = {
  name: 'Mridul Roy',
  url: 'https://d4rkr0n1n.github.io/',
  email: 'midlry.mr@gmail.com',
  phoneDisplay: '+91 94587 08036',
  /** E.164 format; turned into a WhatsApp link by whatsappUrl(). */
  phoneTel: '+919458708036',
} as const;

/** Where the stay is. Plus code 9G6W+32C (full: 7JXX9G6W+32C). */
export const LOCATION = {
  tagline: 'A-Frame Attic Cottage in Bhimtal',
  locality: 'Nishola, Bhimtal',
  range: 'Bhowali Range',
  plusCode: '9G6W+32C',
  address: '9G6W+32C, Nishola, Bhimtal, Bhowali Range, Uttarakhand 263136, India',
  /** Centre of plus code 7JXX9G6W+32C. */
  coordinates: '29.3602° N, 79.5450° E',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=7JXX9G6W%2B32C',
} as const;

export interface AirbnbListing {
  /** Airbnb room ID, passed to the embed as data-id. */
  id: string;
  /** Short name, used in the book button's accessible label. */
  name: string;
  url: string;
  /** Fallback link text, shown if Airbnb's script can't load. */
  summary: string;
}

/** The Airbnb listings, shown side by side as Airbnb's embed widget in the aside under the guest reviews. */
export const AIRBNB_LISTINGS: AirbnbListing[] = [
  {
    id: '1743409918847592357',
    name: 'Bed and breakfast',
    url: 'https://www.airbnb.co.in/rooms/1743409918847592357?guests=1&adults=1&s=66&source=embed_widget',
    summary: 'Bed and breakfast in Bhimtal · ★5.0 · 3 bedrooms · 7 beds · 2 private bathrooms',
  },
  {
    id: '1724662601592371975',
    name: 'Cabin',
    url: 'https://www.airbnb.co.in/rooms/1724662601592371975?adults=1&s=66&source=embed_widget',
    summary: 'Cabin in Bhimtal · ★5.0 · 1 bedroom · 2 beds · 1.5 bathrooms',
  },
];

/** Copy for the Airbnb aside, and the script that turns the frames into listing cards. */
export const AIRBNB_ASIDE = {
  sdkUrl: 'https://www.airbnb.co.in/embeddable/airbnb_jssdk',
  eyebrow: 'Also on Airbnb',
  heading: 'Prefer booking through Airbnb?',
  body: 'Same hosts, two ways to stay. Book either listing on Airbnb if you want its payment protection and reviews in one place, or send a direct request below.',
  bookLabel: 'Click to book',
} as const;

/** Copy for the direct-booking enquiry form (#reserve). "Compose Email" opens a mailto: draft to HOSTS.email. */
export const ENQUIRY_FORM = {
  eyebrow: 'Direct Booking Enquiry',
  heading: 'Ask the hosts directly',
  intro: 'Fill this in and tap Compose Email. Your email app opens with everything ready to send to the hosts.',
  submitLabel: 'Compose Email',
  emailSubject: 'Booking enquiry',
  /** The aside beside the form: what each field needs and why. */
  asideEyebrow: 'Before You Start',
  asideHeading: 'Details to keep handy',
  asideFields: [
    { label: 'Name', hint: 'Full name of the lead guest, as on your ID.' },
    { label: 'Phone No', hint: 'A 10-digit mobile number, ideally on WhatsApp. That is where the hosts reply fastest.' },
    { label: 'Aadhaar No', hint: 'The 12-digit number on your Aadhaar card, for guest ID verification.' },
    { label: 'Email Id', hint: 'Where you want the confirmation and any follow-up.' },
    { label: 'Query', hint: 'Check-in and check-out dates, number of guests, arrival plans or any question.' },
  ],
  asideNote: 'Nothing is sent from this site. Compose Email opens a draft in your own email app, and you choose when to send it.',
} as const;
