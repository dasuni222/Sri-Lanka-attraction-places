export type Place = {
  slug: string;
  name: string;
  category: string;
  brief: string;
  image: string;
  imageAlt: string;
  location: string;
  bestTime: string;
  highlights: string[];
  description: string;
  gallery: { src: string; alt: string }[];
};

function createVisualDataUri(title: string, subtitle: string, hue: number) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" role="img" aria-labelledby="title desc">
      <title>${title}</title>
      <desc>${subtitle}</desc>
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="hsl(${hue} 90% 18%)" />
          <stop offset="55%" stop-color="hsl(${(hue + 28) % 360} 82% 30%)" />
          <stop offset="100%" stop-color="hsl(${(hue + 62) % 360} 76% 42%)" />
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="28%" r="70%">
          <stop offset="0%" stop-color="rgba(255,255,255,0.38)" />
          <stop offset="100%" stop-color="rgba(255,255,255,0)" />
        </radialGradient>
        <pattern id="grid" width="52" height="52" patternUnits="userSpaceOnUse">
          <path d="M 52 0 L 0 0 0 52" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1" />
        </pattern>
      </defs>
      <rect width="1200" height="800" fill="url(#bg)" />
      <rect width="1200" height="800" fill="url(#grid)" opacity="0.5" />
      <circle cx="940" cy="140" r="240" fill="url(#glow)" />
      <circle cx="180" cy="620" r="260" fill="rgba(255,255,255,0.07)" />
      <path d="M0 620 C150 560 260 560 400 620 C540 680 660 680 820 610 C950 556 1060 548 1200 590 L1200 800 L0 800 Z" fill="rgba(255,255,255,0.12)" />
      <path d="M0 690 C180 630 300 650 460 705 C610 760 760 760 940 700 C1060 658 1130 650 1200 666 L1200 800 L0 800 Z" fill="rgba(0,0,0,0.14)" />
      <text x="72" y="132" fill="rgba(255,255,255,0.88)" font-family="Arial, Helvetica, sans-serif" font-size="34" font-weight="700" letter-spacing="4">${subtitle.toUpperCase()}</text>
      <text x="72" y="242" fill="#ffffff" font-family="Arial, Helvetica, sans-serif" font-size="78" font-weight="700">${title}</text>
      <text x="72" y="302" fill="rgba(255,255,255,0.82)" font-family="Arial, Helvetica, sans-serif" font-size="30">Sri Lanka showcase visual</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const visualPalette: Record<string, number[]> = {
  "Beach Escapes": [194, 202, 210, 186],
  "Cultural Heritage": [28, 35, 18, 42],
  "Wildlife & Nature": [102, 110, 88, 126],
  "Temples & Heritage": [18, 26, 36, 46],
  "Highlands & Scenery": [255, 242, 268, 278],
  "Coastal Heritage": [16, 18, 202, 212],
  "Spiritual & Mountains": [40, 52, 16, 30],
};

function buildLocalPlaceVisuals(place: Place): Place {
  const palette = visualPalette[place.category] ?? [200, 220, 240, 260];

  return {
    ...place,
    image: createVisualDataUri(place.name, place.category, palette[0]),
    gallery: place.gallery.map((photo, index) => ({
      src: createVisualDataUri(photo.alt, place.name, palette[(index + 1) % palette.length]),
      alt: photo.alt,
    })),
  };
}

const rawPlaces: Place[] = [
  {
    slug: "sigiriya",
    name: "Sigiriya Rock Fortress",
    category: "Cultural Heritage",
    brief:
      "Climb the iconic Lion Rock and explore frescoes, gardens, and panoramic views from a 5th-century palace fortress.",
    image:
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80",
    imageAlt: "Sigiriya Rock Fortress aerial view surrounded by jungle",
    location: "Matale District, Central Province",
    bestTime: "January to April (dry season)",
    highlights: [
      "UNESCO World Heritage Site",
      "Ancient frescoes of the Sigiriya maidens",
      "Water gardens and mirror wall",
      "Summit views over the Cultural Triangle",
    ],
    description:
      "Sigiriya is one of Sri Lanka's most celebrated landmarks — a massive rock column rising nearly 200 metres above the surrounding plains. King Kashyapa built a royal citadel here in the 5th century, complete with sophisticated water gardens, frescoes, and a lion-shaped gateway. Today, visitors climb a series of stairways to reach the summit ruins and enjoy sweeping views of forests, villages, and distant mountains.",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80",
        alt: "Sigiriya Rock from the base",
      },
      {
        src: "https://images.unsplash.com/photo-1588598126712-4ab8ba3915bc?w=1200&q=80",
        alt: "Staircase climbing up Sigiriya Rock",
      },
      {
        src: "https://images.unsplash.com/photo-1608958415715-db14856f6345?w=1200&q=80",
        alt: "Ancient stone lions paws entrance at Sigiriya",
      },
    ],
  },
  {
    slug: "horton-plains",
    name: "Horton Plains National Park",
    category: "Wildlife & Nature",
    brief:
      "Walk misty grasslands to World's End cliff and Baker's Falls in this cool highland wilderness.",
    image:
      "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=800&q=80",
    imageAlt: "Misty highland plateau at Horton Plains",
    location: "Nuwara Eliya District, Central Highlands",
    bestTime: "January to March (clear mornings)",
    highlights: [
      "World's End — an 880 m sheer drop",
      "Baker's Falls waterfall trail",
      "Cloud forests and endemic wildlife",
      "Cool climate at 2,100 m elevation",
    ],
    description:
      "Horton Plains is a unique montane ecosystem of rolling grasslands, cloud forests, and dramatic escarpments. The most famous viewpoint is World's End, where the plateau plunges into the valleys below — best visited early morning before mist rolls in. The park is home to sambar deer, purple-faced langurs, and many bird species found nowhere else on Earth.",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=1200&q=80",
        alt: "World's End sheer drop viewpoint",
      },
      {
        src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80",
        alt: "Highland mountain peaks in Sri Lanka",
      },
      {
        src: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=1200&q=80",
        alt: "Highland forest trail path",
      },
    ],
  },
  {
    slug: "sri-pada",
    name: "Sri Pada (Adam's Peak)",
    category: "Spiritual & Mountains",
    brief:
      "Join pilgrims on a sacred night climb to the summit footprint shrine, rewarded by a spectacular sunrise.",
    image:
      "https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?w=800&q=80",
    imageAlt: "Adam's Peak summit rising above the morning mist",
    location: "Ratnapura District, Sabaragamuwa Province",
    bestTime: "December to May (pilgrimage season)",
    highlights: [
      "Sacred footprint shrine at the summit",
      "Pilgrimage route lit with lanterns at night",
      "Sunrise views over the hill country",
      "Revered by Buddhists, Hindus, Muslims, and Christians",
    ],
    description:
      "Sri Pada — also known as Adam's Peak or Samanalakande — is one of the most spiritually significant mountains in Sri Lanka. At 2,243 metres, its conical summit holds a shrine around a rock depression revered as a sacred footprint. During pilgrimage season, thousands climb through the night, guided by strings of lights, to reach the top for a breathtaking sunrise over the island.",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?w=1200&q=80",
        alt: "Misty mountain peaks at sunrise",
      },
      {
        src: "https://images.unsplash.com/photo-1620127252536-03bdfcf6d5c3?w=1200&q=80",
        alt: "Staircase trail lit up for night climb of Sri Pada",
      },
      {
        src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
        alt: "Golden morning light over mountain ridges",
      },
    ],
  },
  {
    slug: "hikkaduwa",
    name: "Hikkaduwa Beach",
    category: "Beach Escapes",
    brief:
      "Snorkel coral reefs, surf warm waves, and unwind on golden sands along the southwest coast.",
    image:
      "https://images.unsplash.com/photo-1580983231062-817812586617?w=800&q=80",
    imageAlt: "Golden beach and palm trees at sunset in Hikkaduwa",
    location: "Galle District, Southern Province",
    bestTime: "November to April",
    highlights: [
      "Hikkaduwa National Park coral sanctuary",
      "Surf breaks for beginners and intermediates",
      "Beach cafés and vibrant coastal nightlife",
      "Sea turtle sightings near the shore",
    ],
    description:
      "Hikkaduwa is one of Sri Lanka's original beach destinations, famous for its accessible coral reefs just metres from the shore. Snorkelers and divers can explore colourful marine life in the protected sanctuary, while surfers enjoy consistent swells. The town has a relaxed, social atmosphere with beachside restaurants serving fresh seafood and stunning Indian Ocean sunsets.",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1580983231062-817812586617?w=1200&q=80",
        alt: "Sunset over Hikkaduwa beach",
      },
      {
        src: "https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?w=1200&q=80",
        alt: "Crystal clear water in Sri Lanka reef",
      },
      {
        src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80",
        alt: "Palm-fringed shoreline of the southwest coast",
      },
    ],
  },
  {
    slug: "anuradhapura",
    name: "Anuradhapura Sacred City",
    category: "Temples & Heritage",
    brief:
      "Walk among ancient stupas, bodhi trees, and monasteries in Sri Lanka's first capital.",
    image:
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80",
    imageAlt: "The grand Ruwanwelisaya stupa in Anuradhapura",
    location: "Anuradhapura District, North Central Province",
    bestTime: "January to September",
    highlights: [
      "Sri Maha Bodhi — world's oldest documented tree",
      "Ruwanwelisaya and Jetavanaramaya stupas",
      "UNESCO World Heritage ancient city",
      "Over 1,300 years as a royal capital",
    ],
    description:
      "Anuradhapura was the first established kingdom capital of Sri Lanka and remains one of Buddhism's most sacred cities. Massive dagobas (stupas) dominate the landscape, while the Sri Maha Bodhi tree — a sapling from the tree under which Buddha attained enlightenment — draws pilgrims from across the world. Cycling between ruins is the best way to explore this vast archaeological park.",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&q=80",
        alt: "Ruwanwelisaya White Buddhist stupa",
      },
      {
        src: "https://images.unsplash.com/photo-1586185257571-0a6ea5b83984?w=1200&q=80",
        alt: "Ancient stone ruins and guardstone carvings",
      },
      {
        src: "https://images.unsplash.com/photo-1608958415715-db14856f6345?w=1200&q=80",
        alt: "Stone columns of the ancient brazen palace",
      },
    ],
  },
  {
    slug: "polonnaruwa",
    name: "Polonnaruwa Ancient City",
    category: "Temples & Heritage",
    brief:
      "Discover well-preserved statues, royal palaces, and temple complexes from Sri Lanka's medieval golden age.",
    image:
      "https://images.unsplash.com/photo-1608958415715-db14856f6345?w=800&q=80",
    imageAlt: "Polonnaruwa Vatadage stone shrine and Buddha statue",
    location: "Polonnaruwa District, North Central Province",
    bestTime: "January to September",
    highlights: [
      "Gal Vihara rock-carved Buddha statues",
      "Royal Palace and Council Chamber ruins",
      "Rankoth Vehera stupa",
      "UNESCO World Heritage Site",
    ],
    description:
      "Polonnaruwa succeeded Anuradhapura as the island's capital and flourished in the 11th and 12th centuries. Unlike many ancient sites, its monuments are remarkably well preserved — especially the Gal Vihara, where four magnificent Buddha figures are carved from a single granite rock face. The compact archaeological zone makes it easy to explore by bicycle in a single day.",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1608958415715-db14856f6345?w=1200&q=80",
        alt: "Stone Buddha statue at Vatadage shrine",
      },
      {
        src: "https://images.unsplash.com/photo-1586185257571-0a6ea5b83984?w=1200&q=80",
        alt: "Elaborately carved stone stairs at Polonnaruwa",
      },
      {
        src: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&q=80",
        alt: "Rankoth Vehera brick dagoba in Polonnaruwa",
      },
    ],
  },
  {
    slug: "kandy",
    name: "Temple of the Tooth (Kandy)",
    category: "Temples & Heritage",
    brief:
      "Visit the sacred relic temple in the hill-country capital, surrounded by lake views and cultural performances.",
    image:
      "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=800&q=80",
    imageAlt: "Kandy Lake with the Temple of the Tooth in the distance",
    location: "Kandy District, Central Province",
    bestTime: "January to April and July to August (Esala Perahera)",
    highlights: [
      "Sacred Tooth Relic of the Buddha",
      "Kandy Lake and hill-country scenery",
      "Traditional Kandyan dance performances",
      "Royal Botanical Gardens at Peradeniya",
    ],
    description:
      "Kandy is Sri Lanka's cultural capital, nestled among green hills and centred on the serene Kandy Lake. The Temple of the Sacred Tooth Relic (Sri Dalada Maligawa) is the city's spiritual heart — a gilded complex housing Buddhism's most venerated relic. Each evening, drummers and dancers perform rituals, and the annual Esala Perahera festival fills the streets with elephants, fire dancers, and processions.",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=1200&q=80",
        alt: "Kandy Lake at dusk",
      },
      {
        src: "https://images.unsplash.com/photo-1588598126712-4ab8ba3915bc?w=1200&q=80",
        alt: "Gilded roof and octagonal tower of the Temple of the Tooth",
      },
      {
        src: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=1200&q=80",
        alt: "Green hills and gardens surrounding Kandy",
      },
    ],
  },
  {
    slug: "yala",
    name: "Yala National Park",
    category: "Wildlife & Nature",
    brief:
      "Spot leopards, elephants, and exotic birds on jeep safaris through Sri Lanka's most famous wildlife park.",
    image:
      "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=800&q=80",
    imageAlt: "Sri Lankan leopard resting on a tree branch in Yala",
    location: "Hambantota & Monaragala Districts, Southern Province",
    bestTime: "February to July (dry season)",
    highlights: [
      "One of the world's highest leopard densities",
      "Elephants, sloth bears, and crocodiles",
      "Coastal lagoons and scrub forest habitats",
      "Over 200 bird species recorded",
    ],
    description:
      "Yala National Park is Sri Lanka's premier safari destination, combining dry-zone forests, open grasslands, and coastal wetlands. Early-morning jeep safaris offer the best chance to spot the elusive Sri Lankan leopard, while elephants are frequently seen near waterholes. The park's diverse landscapes also support sloth bears, spotted deer, mugger crocodiles, and a rich array of birdlife.",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=1200&q=80",
        alt: "Sri Lankan leopard on a branch in Yala",
      },
      {
        src: "https://images.unsplash.com/photo-1581888227599-779811939961?w=1200&q=80",
        alt: "Wild Asian elephant in the scrub forest",
      },
      {
        src: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200&q=80",
        alt: "Safari jeep driving through the dusty tracks of Yala",
      },
    ],
  },
  {
    slug: "ella",
    name: "Ella & Nine Arch Bridge",
    category: "Highlands & Scenery",
    brief:
      "Hike to Ella Rock, cross the iconic railway bridge, and enjoy tea-country views from this hill-town gem.",
    image:
      "https://images.unsplash.com/photo-1542856391-010fb87dcfed?w=800&q=80",
    imageAlt: "The iconic Nine Arch Bridge surrounded by lush hills in Ella",
    location: "Badulla District, Uva Province",
    bestTime: "January to April",
    highlights: [
      "Nine Arch Bridge — colonial-era railway viaduct",
      "Ella Rock and Little Adam's Peak hikes",
      "Ravana Falls waterfall",
      "Scenic train ride from Kandy or Nuwara Eliya",
    ],
    description:
      "Ella has become one of Sri Lanka's most beloved hill-country towns, offering dramatic views, cool air, and a relaxed backpacker-friendly vibe. The Nine Arch Bridge is the star attraction — a stone railway viaduct framed by jungle where trains pass through regularly. Hiking trails lead to Ella Rock and Little Adam's Peak, both rewarding walkers with panoramic valley views.",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1542856391-010fb87dcfed?w=1200&q=80",
        alt: "Sri Lankan passenger train crossing the Nine Arch Bridge",
      },
      {
        src: "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=1200&q=80",
        alt: "Nine Arch Bridge viewed from above",
      },
      {
        src: "https://images.unsplash.com/photo-1550950158-d0d960dff51b?w=1200&q=80",
        alt: "Tea plantations and hills surrounding Ella",
      },
    ],
  },
  {
    slug: "galle",
    name: "Galle Fort",
    category: "Coastal Heritage",
    brief:
      "Stroll cobblestone lanes within a 17th-century Dutch fort overlooking the Indian Ocean.",
    image:
      "https://images.unsplash.com/photo-1544990142-f37090f4db5e?w=800&q=80",
    imageAlt: "The historic white Galle Lighthouse standing on the fort ramparts",
    location: "Galle District, Southern Province",
    bestTime: "November to April",
    highlights: [
      "UNESCO World Heritage Dutch colonial fort",
      "Lighthouse and rampart sunset walks",
      "Boutique shops and cafés within the walls",
      "Blend of European and South Asian architecture",
    ],
    description:
      "Galle Fort is a living heritage site — a walled city built by the Portuguese and expanded by the Dutch, perched on a peninsula jutting into the Indian Ocean. Inside the ramparts, colonial-era buildings house art galleries, cafés, and guesthouses. Walking the fort walls at sunset, with waves crashing below and the lighthouse glowing, is one of Sri Lanka's most memorable experiences.",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1544990142-f37090f4db5e?w=1200&q=80",
        alt: "Galle Lighthouse against blue sky and palm trees",
      },
      {
        src: "https://images.unsplash.com/photo-1563189331-1ab466e300ad?w=1200&q=80",
        alt: "Historic street and colonial architecture inside the Fort",
      },
      {
        src: "https://images.unsplash.com/photo-1584810359583-96fc3448beaa?w=1200&q=80",
        alt: "Waves breaking against the old stone ramparts of Galle Fort",
      },
    ],
  },
  {
    slug: "dambulla",
    name: "Dambulla Cave Temple",
    category: "Temples & Heritage",
    brief:
      "Explore five cave shrines filled with golden Buddha statues and vivid ceiling murals.",
    image:
      "https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=800&q=80",
    imageAlt: "Row of golden Buddha statues inside Dambulla Cave Temple",
    location: "Matale District, Central Province",
    bestTime: "January to April",
    highlights: [
      "Five caves with over 150 Buddha statues",
      "1,500+ years of continuous worship",
      "Panoramic views from the rock temple",
      "Gateway to the Cultural Triangle",
    ],
    description:
      "The Dambulla Cave Temple (Golden Temple) is the largest and best-preserved cave temple complex in Sri Lanka. Carved into a massive rock outcrop, five sanctuaries contain an extraordinary collection of Buddha statues and intricate ceiling paintings spanning centuries. The site has been a place of pilgrimage for over two millennia and sits conveniently between Sigiriya and Kandy.",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=1200&q=80",
        alt: "Golden Buddha statues inside cave temple",
      },
      {
        src: "https://images.unsplash.com/photo-1608958415715-db14856f6345?w=1200&q=80",
        alt: "Steps carved in the rock leading up to Dambulla cave temple",
      },
      {
        src: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80",
        alt: "Scenic views from the top of Dambulla Rock",
      },
    ],
  },
  {
    slug: "mirissa",
    name: "Mirissa Beach",
    category: "Beach Escapes",
    brief:
      "Watch blue whales, swim in calm bays, and enjoy palm-fringed shores on the south coast.",
    image:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80",
    imageAlt: "The iconic Coconut Tree Hill point in Mirissa",
    location: "Matara District, Southern Province",
    bestTime: "November to April",
    highlights: [
      "Blue whale and dolphin watching tours",
      "Crescent-shaped bay with calm swimming",
      "Parrot Rock viewpoint at sunset",
      "Fresh seafood and beachside dining",
    ],
    description:
      "Mirissa is a crescent-shaped bay on Sri Lanka's south coast, known for its relaxed atmosphere and excellent whale-watching opportunities. From November to April, boat tours regularly spot blue whales — the largest animals on Earth — along with dolphins and sea turtles. The beach itself is ideal for swimming, and Parrot Rock offers a short climb to panoramic sunset views.",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1200&q=80",
        alt: "Coconut Tree Hill in Mirissa",
      },
      {
        src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80",
        alt: "Tropical golden beach at Mirissa",
      },
      {
        src: "https://images.unsplash.com/photo-1580983231062-817812586617?w=1200&q=80",
        alt: "Spectacular ocean sunset at Mirissa",
      },
    ],
  },
];

export const places: Place[] = rawPlaces.map(buildLocalPlaceVisuals);

export function getPlaceBySlug(slug: string): Place | undefined {
  return places.find((place) => place.slug === slug);
}

export function getAllPlaceSlugs(): string[] {
  return places.map((place) => place.slug);
}

export function getCategories(): string[] {
  return [...new Set(places.map((place) => place.category))];
}

export function getPlacesByCategory(category: string): Place[] {
  return places.filter((place) => place.category === category);
}

export function getRelatedPlaces(slug: string, limit = 3): Place[] {
  const current = getPlaceBySlug(slug);
  if (!current) return places.slice(0, limit);

  const sameCategory = places.filter(
    (place) => place.category === current.category && place.slug !== slug,
  );
  const rest = places.filter(
    (place) => place.category !== current.category && place.slug !== slug,
  );

  return [...sameCategory, ...rest].slice(0, limit);
}
