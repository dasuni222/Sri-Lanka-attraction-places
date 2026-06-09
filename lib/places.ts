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

export const places: Place[] = [
  {
    slug: "sigiriya",
    name: "Sigiriya Rock Fortress",
    category: "Cultural Heritage",
    brief:
      "Climb the iconic Lion Rock and explore frescoes, gardens, and panoramic views from a 5th-century palace fortress.",
    image:
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80",
    imageAlt: "Sigiriya Rock Fortress rising above the jungle",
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
        src: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&q=80",
        alt: "Ancient stone architecture in Sri Lanka",
      },
      {
        src: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=1200&q=80",
        alt: "Lush green landscape near Sigiriya",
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
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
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
        src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
        alt: "Mountain plateau with dramatic cliffs",
      },
      {
        src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80",
        alt: "Highland mountain scenery",
      },
      {
        src: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=1200&q=80",
        alt: "Forest trail through misty highlands",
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
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
    imageAlt: "Mountain peak at sunrise, Sri Pada region",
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
        src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80",
        alt: "Mountain peak at dawn",
      },
      {
        src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
        alt: "Highland ridges and valleys",
      },
      {
        src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=80",
        alt: "Starry night over mountain landscape",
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
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    imageAlt: "Golden beach and turquoise water at Hikkaduwa",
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
        src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80",
        alt: "Tropical beach with palm trees",
      },
      {
        src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80",
        alt: "Turquoise ocean and sandy coastline",
      },
      {
        src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=80",
        alt: "Sunset over the ocean",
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
    imageAlt: "Ancient white stupa at Anuradhapura",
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
        alt: "White Buddhist stupa at Anuradhapura",
      },
      {
        src: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80",
        alt: "Ancient stone ruins in Sri Lanka",
      },
      {
        src: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=1200&q=80",
        alt: "Green countryside near heritage sites",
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
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80",
    imageAlt: "Ancient stone Buddha statues at Polonnaruwa",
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
        src: "https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=80",
        alt: "Stone Buddha statue in ancient city",
      },
      {
        src: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&q=80",
        alt: "Historic temple architecture",
      },
      {
        src: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80",
        alt: "Ancient ruins surrounded by trees",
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
    imageAlt: "Kandy lake and temple district",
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
        alt: "Kandy lake at sunset",
      },
      {
        src: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&q=80",
        alt: "Buddhist temple architecture",
      },
      {
        src: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=1200&q=80",
        alt: "Tea plantations in the hill country",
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
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80",
    imageAlt: "Safari landscape in Yala National Park",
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
        src: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200&q=80",
        alt: "Wild savanna landscape",
      },
      {
        src: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=1200&q=80",
        alt: "Elephant in the wild",
      },
      {
        src: "https://images.unsplash.com/photo-1444464666168-49d633b86797?w=1200&q=80",
        alt: "Colorful tropical bird",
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
      "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80",
    imageAlt: "Green tea hills near Ella",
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
        src: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=1200&q=80",
        alt: "Tea plantation hills in Ella",
      },
      {
        src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
        alt: "Mountain valley views",
      },
      {
        src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80",
        alt: "Highland ridge at sunrise",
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
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
    imageAlt: "Historic fort walls overlooking the ocean in Galle",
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
        src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80",
        alt: "Fort walls and ocean in Galle",
      },
      {
        src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80",
        alt: "Coastal scenery near Galle",
      },
      {
        src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80",
        alt: "Turquoise waters of the southern coast",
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
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80",
    imageAlt: "Buddha statues inside Dambulla Cave Temple",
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
        src: "https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=80",
        alt: "Stone Buddha statue in cave temple",
      },
      {
        src: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&q=80",
        alt: "Ancient temple structure",
      },
      {
        src: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80",
        alt: "Rock temple surroundings",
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
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
    imageAlt: "Palm-lined beach at Mirissa",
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
        src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80",
        alt: "Calm bay with turquoise water",
      },
      {
        src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80",
        alt: "Tropical beach paradise",
      },
      {
        src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=80",
        alt: "Golden sunset over the ocean",
      },
    ],
  },
];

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
