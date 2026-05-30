// ============================================================================
// LIBERTY INDIA — Itineraries Data
// ============================================================================
// This file contains all itinerary data for the Liberty India travel platform.
// Images use placeholder paths — replace with actual assets before deployment.
// ============================================================================

// ─── Category Definitions ───────────────────────────────────────────────────

export type ItineraryCategory =
  | "Heritage"
  | "Culture"
  | "Architecture"
  | "Nature"
  | "Spiritual"
  | "Wellness"
  | "Wildlife"
  | "Adventure";

export const CATEGORIES: { label: ItineraryCategory; description: string }[] = [
  { label: "Heritage", description: "Explore India's UNESCO sites, forts, palaces, and monuments that span millennia of history." },
  { label: "Culture", description: "Immerse yourself in India's living traditions, performing arts, craftsmanship, and festivals." },
  { label: "Architecture", description: "Marvel at Mughal masterpieces, Dravidian temples, colonial landmarks, and ancient cave complexes." },
  { label: "Nature", description: "Discover India's diverse landscapes — from Himalayan peaks and tea gardens to backwaters and beaches." },
  { label: "Spiritual", description: "Walk in the footsteps of saints and sages across India's most sacred pilgrimage routes." },
  { label: "Wellness", description: "Restore mind, body, and spirit with Ayurvedic treatments, yoga retreats, and holistic healing." },
  { label: "Wildlife", description: "Track Bengal tigers, one-horned rhinos, elephants, and exotic birdlife across India's finest reserves." },
  { label: "Adventure", description: "Ride toy trains, cruise backwaters, explore caves, and embark on safaris across incredible terrain." },
];

// ─── Interfaces ─────────────────────────────────────────────────────────────

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  overnight: string;
  image?: string;
}

export interface SignatureExperience {
  category: string;
  title: string;
  image?: string;
}

export interface SuggestedHotel {
  name: string;
  city: string;
  image: string;
}

export interface Itinerary {
  slug: string;
  title: string;
  subtitle: string;
  categories: ItineraryCategory[];
  duration: string;
  durationDays: number;            // numeric for sorting/filtering
  startingPrice: string;           // e.g. "€390"
  startingPriceNote: string;       // e.g. "per person"
  route: string;
  bestTime: string;
  overview: string[];
  summary: string[];
  summaryRight: string[];
  days: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  datesPrices: string[];
  notes: string[];
  signatureExperiences: SignatureExperience[];
  heroImage: string;
  overviewImage: string;
  mapImage: string;
  coordinates?: MapStop[];
  suggestedHotels?: SuggestedHotel[];
}

// ─── Helper: Get itineraries by category ────────────────────────────────────

export function getItinerariesByCategory(category: ItineraryCategory): Itinerary[] {
  return itineraries.filter((it) => it.categories.includes(category));
}

export function getItineraryBySlug(slug: string): Itinerary | undefined {
  return itineraries.find((it) => it.slug === slug);
}

// ─── Map routes for interactive maps ────────────────────────────────────────

export interface MapStop {
  name: string;
  lat: number;
  lng: number;
  modeToNext?: "road" | "air" | "rail";
}

// Keyed by itinerary slug
export const ITINERARY_MAP_ROUTES: Record<string, MapStop[]> = {
  // 1. Northeast India & The City of Joy
  "northeast-india-city-of-joy": [
    { name: "Kolkata", lat: 22.5726, lng: 88.3639, modeToNext: "air" },
    { name: "Dibrugarh", lat: 27.4728, lng: 94.912, modeToNext: "road" },
    { name: "Jorhat", lat: 26.7509, lng: 94.2037, modeToNext: "road" },
    { name: "Kaziranga", lat: 26.5775, lng: 93.1711, modeToNext: "road" },
    { name: "Shillong", lat: 25.5788, lng: 91.8933, modeToNext: "road" },
    { name: "Guwahati", lat: 26.1445, lng: 91.7362, modeToNext: "air" },
    { name: "Kolkata", lat: 22.5726, lng: 88.3639 },
  ],

  // 2. Kairali Ayurvedic Healing Village
  "kairali-ayurvedic-healing-village": [
    { name: "Kochi", lat: 9.9312, lng: 76.2673, modeToNext: "road" },
    { name: "Palakkad (Kairali)", lat: 10.7867, lng: 76.6548 },
  ],

  // 3. Classical Golden Triangle
  "classical-golden-triangle": [
    { name: "Delhi", lat: 28.6139, lng: 77.209, modeToNext: "road" },
    { name: "Agra", lat: 27.1767, lng: 78.0081, modeToNext: "road" },
    { name: "Jaipur", lat: 26.9124, lng: 75.7873, modeToNext: "road" },
    { name: "Delhi", lat: 28.6139, lng: 77.209 },
  ],

  // 7. Taj & Tigers (Golden Triangle with Ranthambhore)
  "taj-and-tigers": [
    { name: "Delhi", lat: 28.6139, lng: 77.209, modeToNext: "road" },
    { name: "Agra", lat: 27.1767, lng: 78.0081, modeToNext: "road" },
    { name: "Jaipur", lat: 26.9124, lng: 75.7873, modeToNext: "road" },
    { name: "Ranthambhore", lat: 26.0173, lng: 76.5026, modeToNext: "road" },
    { name: "Delhi", lat: 28.6139, lng: 77.209 },
  ],

  // 12. Unveiling the Enchanting South — Tamil Nadu
  "unveiling-the-enchanting-south-tamil-nadu": [
    { name: "Chennai", lat: 13.0827, lng: 80.2707, modeToNext: "road" },
    { name: "Mahabalipuram", lat: 12.6269, lng: 80.192, modeToNext: "road" },
    { name: "Pondicherry", lat: 11.9416, lng: 79.8083, modeToNext: "road" },
    { name: "Chidambaram", lat: 11.3995, lng: 79.6914, modeToNext: "road" },
    { name: "Darasuram", lat: 10.9568, lng: 79.3587, modeToNext: "road" },
    { name: "Tanjore", lat: 10.787, lng: 79.1378, modeToNext: "road" },
    { name: "Chettinad", lat: 10.17, lng: 78.8, modeToNext: "road" },
    { name: "Madurai", lat: 9.9252, lng: 78.1198, modeToNext: "air" },
    { name: "Chennai", lat: 13.0827, lng: 80.2707 },
  ],

  // Northeast India Sojourn
  "northeast-india-sojourn": [
    { name: "Kolkata", lat: 22.5726, lng: 88.3639, modeToNext: "air" },
    { name: "Darjeeling", lat: 27.036, lng: 88.2627, modeToNext: "road" },
    { name: "Pelling", lat: 27.3167, lng: 88.2333, modeToNext: "road" },
    { name: "Gangtok", lat: 27.3389, lng: 88.6065, modeToNext: "road" },
    { name: "Kalimpong", lat: 27.068, lng: 88.471, modeToNext: "road" },
    { name: "Bagdogra", lat: 26.6812, lng: 88.3286, modeToNext: "air" },
    { name: "Kolkata", lat: 22.5726, lng: 88.3639 },
  ],

  "colourful-rajasthan": [
    { name: "Delhi",       lat: 28.6139, lng: 77.2090, modeToNext: "road" },
    { name: "Mandawa",     lat: 28.0630, lng: 75.1499, modeToNext: "road" },
    { name: "Bikaner",     lat: 28.0229, lng: 73.3119, modeToNext: "road" },
    { name: "Jaisalmer",   lat: 26.9157, lng: 70.9083, modeToNext: "road" },
    { name: "Jodhpur",     lat: 26.2389, lng: 73.0243, modeToNext: "road" },
    { name: "Ranakpur",    lat: 25.1158, lng: 73.4710, modeToNext: "road" },
    { name: "Udaipur",     lat: 24.5854, lng: 73.7125, modeToNext: "road" },
    { name: "Chittorgarh", lat: 24.8887, lng: 74.6269, modeToNext: "road" },
    { name: "Bundi",       lat: 25.4305, lng: 75.6390, modeToNext: "road" },
    { name: "Jaipur",      lat: 26.9124, lng: 75.7873, modeToNext: "road" },
    { name: "Agra",        lat: 27.1767, lng: 78.0081, modeToNext: "road" },
    { name: "Delhi",       lat: 28.6139, lng: 77.2090 },
  ],

  // Vibrant Gujrat With Central India (replaced 2026-05-26 with new doc route)
  "vibrant-gujarat-central-india": [
    { name: "Delhi",          lat: 28.6139, lng: 77.2090, modeToNext: "air" },
    { name: "Bhuj",           lat: 23.2420, lng: 69.6669, modeToNext: "road" },
    { name: "Surendra Nagar", lat: 22.7196, lng: 71.6369, modeToNext: "road" },
    { name: "Kevadia",        lat: 21.8350, lng: 73.7160, modeToNext: "road" },
    { name: "Maheshwar",      lat: 22.1761, lng: 75.5851, modeToNext: "road" },
    { name: "Mandu",          lat: 22.3603, lng: 75.4002, modeToNext: "road" },
    { name: "Ujjain",         lat: 23.1765, lng: 75.7885, modeToNext: "road" },
    { name: "Bhopal",         lat: 23.2599, lng: 77.4126, modeToNext: "air" },
    { name: "Lucknow",        lat: 26.8467, lng: 80.9462, modeToNext: "road" },
    { name: "Prayagraj",      lat: 25.4358, lng: 81.8463, modeToNext: "road" },
    { name: "Ayodhya",        lat: 26.7995, lng: 82.2032, modeToNext: "air" },
    { name: "Mumbai",         lat: 19.0760, lng: 72.8777 },
  ],

  // Gems of South India
  "gems-of-south-india": [
    { name: "Bengaluru",  lat: 12.9716, lng: 77.5946, modeToNext: "road" },
    { name: "Mysuru",     lat: 12.2958, lng: 76.6394, modeToNext: "road" },
    { name: "Hassan",     lat: 13.0033, lng: 76.0958, modeToNext: "road" },
    { name: "Chikmagalur",lat: 13.3161, lng: 75.7720, modeToNext: "road" },
    { name: "Hampi",      lat: 15.3350, lng: 76.4600, modeToNext: "road" },
    { name: "Badami",     lat: 15.9149, lng: 75.6770, modeToNext: "air" },
    { name: "Goa",        lat: 15.2993, lng: 74.1240 },
  ],

  // Safari & Heritage Trail
  "safari-and-heritage-trail": [
    { name: "Delhi",       lat: 28.6139, lng: 77.2090, modeToNext: "air" },
    { name: "Bandhavgarh", lat: 23.6975, lng: 81.0335, modeToNext: "road" },
    { name: "Kanha",       lat: 22.3344, lng: 80.6111, modeToNext: "road" },
    { name: "Pench",       lat: 21.7611, lng: 79.2417, modeToNext: "air" },
    { name: "Agra",        lat: 27.1767, lng: 78.0081 },
  ],

  // Incredible North East India
  "incredible-north-east-india": [
    { name: "Kolkata",     lat: 22.5726, lng: 88.3639, modeToNext: "air" },
    { name: "Bagdogra",    lat: 26.6812, lng: 88.3286, modeToNext: "road" },
    { name: "Darjeeling",  lat: 27.0360, lng: 88.2627, modeToNext: "road" },
    { name: "Pelling",     lat: 27.3167, lng: 88.2333, modeToNext: "road" },
    { name: "Ravangla",    lat: 27.2867, lng: 88.3712, modeToNext: "road" },
    { name: "Gangtok",     lat: 27.3389, lng: 88.6065, modeToNext: "road" },
    { name: "Kalimpong",   lat: 27.0680, lng: 88.4710, modeToNext: "air" },
    { name: "Delhi",       lat: 28.6139, lng: 77.2090 },
  ],

  // Golden Triangle with Ranthambore
  "golden-triangle-with-ranthambore": [
    { name: "Delhi",       lat: 28.6139, lng: 77.2090, modeToNext: "road" },
    { name: "Agra",        lat: 27.1767, lng: 78.0081, modeToNext: "road" },
    { name: "Jaipur",      lat: 26.9124, lng: 75.7873, modeToNext: "road" },
    { name: "Ranthambore", lat: 26.0173, lng: 76.5026, modeToNext: "road" },
    { name: "Delhi",       lat: 28.6139, lng: 77.2090 },
  ],

  // Enchanting Central India
  "enchanting-central-india": [
    { name: "Mumbai",      lat: 19.0760, lng: 72.8777, modeToNext: "air" },
    { name: "Aurangabad",  lat: 19.8762, lng: 75.3433, modeToNext: "road" },
    { name: "Burhanpur",   lat: 21.3081, lng: 76.2295, modeToNext: "road" },
    { name: "Maheshwar",   lat: 22.1761, lng: 75.5851, modeToNext: "road" },
    { name: "Ujjain",      lat: 23.1765, lng: 75.7885, modeToNext: "road" },
    { name: "Bhopal",      lat: 23.2599, lng: 77.4126, modeToNext: "air" },
    { name: "Mumbai",      lat: 19.0760, lng: 72.8777 },
  ],

  // Enchanting South India — Tamil Nadu & Kerala
  "enchanting-south-india-tamilnadu-kerala": [
    { name: "Chennai",       lat: 13.0827, lng: 80.2707, modeToNext: "road" },
    { name: "Mahabalipuram", lat: 12.6269, lng: 80.1920, modeToNext: "road" },
    { name: "Pondicherry",   lat: 11.9416, lng: 79.8083, modeToNext: "road" },
    { name: "Tanjore",       lat: 10.7870, lng: 79.1378, modeToNext: "road" },
    { name: "Chettinad",     lat: 10.0721, lng: 78.7745, modeToNext: "road" },
    { name: "Madurai",       lat: 9.9252,  lng: 78.1198, modeToNext: "road" },
    { name: "Periyar",       lat: 9.5916,  lng: 77.1606, modeToNext: "road" },
    { name: "Alleppey",      lat: 9.4981,  lng: 76.3388, modeToNext: "road" },
    { name: "Mararikulam",   lat: 9.5851,  lng: 76.3041, modeToNext: "road" },
    { name: "Kochi",         lat: 9.9312,  lng: 76.2673 },
  ],

  // India's Natural & Historical Treasures
  "indias-natural-and-historical-treasures": [
    { name: "Delhi",       lat: 28.6139, lng: 77.2090, modeToNext: "air" },
    { name: "Tadoba",      lat: 20.2569, lng: 79.3814, modeToNext: "road" },
    { name: "Pench",       lat: 21.7611, lng: 79.2417, modeToNext: "air" },
    { name: "Jaipur",      lat: 26.9124, lng: 75.7873, modeToNext: "road" },
    { name: "Ranthambore", lat: 26.0173, lng: 76.5026, modeToNext: "rail" },
    { name: "Agra",        lat: 27.1767, lng: 78.0081, modeToNext: "road" },
    { name: "Delhi",       lat: 28.6139, lng: 77.2090 },
  ],

  // Encounter With The Royal Bengal Tiger
  "encounter-with-the-royal-bengal-tiger": [
    { name: "Delhi",       lat: 28.6139, lng: 77.2090, modeToNext: "air" },
    { name: "Bandhavgarh", lat: 23.6975, lng: 81.0335, modeToNext: "road" },
    { name: "Kanha",       lat: 22.3344, lng: 80.6111, modeToNext: "road" },
    { name: "Pench",       lat: 21.7611, lng: 79.2417, modeToNext: "road" },
    { name: "Tadoba",      lat: 20.2569, lng: 79.3814, modeToNext: "air" },
    { name: "Delhi",       lat: 28.6139, lng: 77.2090 },
  ],

  // Southern Splendour
  "southern-splendour": [
    { name: "Bengaluru",   lat: 12.9716, lng: 77.5946, modeToNext: "road" },
    { name: "Mysore",      lat: 12.2958, lng: 76.6394, modeToNext: "road" },
    { name: "Kabini",      lat: 11.9651, lng: 76.3469, modeToNext: "road" },
    { name: "Coorg",       lat: 12.4244, lng: 75.7382, modeToNext: "road" },
    { name: "Hassan",      lat: 13.0033, lng: 76.0958, modeToNext: "road" },
    { name: "Chikmagalur", lat: 13.3161, lng: 75.7720, modeToNext: "road" },
    { name: "Hampi",       lat: 15.3350, lng: 76.4600, modeToNext: "road" },
    { name: "Aihole",      lat: 16.0167, lng: 75.8833, modeToNext: "road" },
    { name: "Goa",         lat: 15.2993, lng: 74.1240 },
  ],

  // On the Footsteps of Lord Buddha
  "footsteps-of-lord-buddha": [
    { name: "Delhi",       lat: 28.6139, lng: 77.2090, modeToNext: "air" },
    { name: "Lucknow",     lat: 26.8467, lng: 80.9462, modeToNext: "road" },
    { name: "Sravasti",    lat: 27.5167, lng: 82.0500, modeToNext: "road" },
    { name: "Lumbini",     lat: 27.4694, lng: 83.2747, modeToNext: "road" },
    { name: "Kushinagar",  lat: 26.7400, lng: 83.8900, modeToNext: "road" },
    { name: "Vaishali",    lat: 25.9912, lng: 85.1300, modeToNext: "road" },
    { name: "Patna",       lat: 25.5941, lng: 85.1376, modeToNext: "road" },
    { name: "Rajgir",      lat: 25.0322, lng: 85.4189, modeToNext: "road" },
    { name: "Nalanda",     lat: 25.1359, lng: 85.4438, modeToNext: "road" },
    { name: "Bodhgaya",    lat: 24.6961, lng: 84.9921, modeToNext: "road" },
    { name: "Varanasi",    lat: 25.3176, lng: 82.9739, modeToNext: "air" },
    { name: "Delhi",       lat: 28.6139, lng: 77.2090 },
  ],

};


// ─── Itineraries Data ───────────────────────────────────────────────────────

export const itineraries: Itinerary[] = [

  // ==========================================================================
  // 1. NORTHEAST INDIA & THE CITY OF JOY
  // ==========================================================================
  {
    slug: "northeast-india-city-of-joy",
    title: "Northeast India & The City of Joy",
    subtitle: "Experience the iconic wonders of India's Golden Triangle. Visit the Taj Mahal at sunrise, explore Delhi's historic sites, and experience the pink city of Jaipur.",
    categories: ["Culture", "Nature", "Wildlife"],
    duration: "13 Days",
    durationDays: 13,
    startingPrice: "$1,330",
    startingPriceNote: "per person (2 Pax)",
    route: "Kolkata → Dibrugarh → Jorhat → Kaziranga → Shillong → Guwahati",
    bestTime: "October – March",
    overview: [
      "From the colonial elegance of Kolkata, famously known as The City of Joy, to the wild grasslands of Kaziranga, the living river island of Majuli, and the mist-laced hills of Meghalaya, this journey reveals India at its most poetic and untamed.",
      "Cruise along sacred rivers, track one-horned rhinos on safari, interact with monks on the world's largest river island, and explore villages where sustainability is a way of life. This is Northeast India—raw, soulful, and unforgettable.",
    ],
    summary: [
      "Boat ride on the Hooghly River in Kolkata, followed by a heritage walk at Dalhousie Square",
      "Scenic drive across the iconic Dhola Sadiya Bridge & Sunset cruise on the majestic Brahmaputra River",
      "Explore Dibru–Saikhowa National Park, known for its rare feral horses and riverine wilderness",
      "Cultural tour of Majuli Island with a traditional dance performance",
    ],
    summaryRight: [
      "Morning & evening jeep safaris in Kaziranga National Park, spotting one-horned rhinos, tigers, and elephants",
      "Visit Mawlynnong, celebrated as Asia's cleanest village & Darshan at the sacred Kamakhya Temple in Guwahati",
      "Discover waterfalls and limestone caves in Cherrapunjee",
      "Boat ride on the crystal-clear Umngot River in Dawki",
    ],
    days: [
      { day: 1, title: "Arrived In Kolkata", description: "Arrive in Kolkata, where colonial architecture and creative spirit coexist. You'll be met at the airport and transferred to your hotel. In the evening, enjoy an orientation tour of the city, highlighted by a serene boat ride on the Hooghly River, offering a first glimpse into Kolkata's timeless charm.", overnight: "Kolkata", image: "https://ik.imagekit.io/libertyindia/itineraries/north-east/day-1.svg" },
      { day: 2, title: "Exploring Kolkata", description: "Today is dedicated to discovering the cultural heart of the city. Visit iconic landmarks including the Victoria Memorial, St. Paul's Cathedral, Indian Museum, and Belur Math. Later, wander through Kumartuli, a historic potters' quarter where artisans craft clay idols using age-old techniques. End the day with a visit to Nahoum's, Kolkata's legendary Jewish bakery.", overnight: "Kolkata", image: "https://ik.imagekit.io/libertyindia/itineraries/north-east/day-2.svg" },
      { day: 3, title: "Kolkata → Dibrugarh", description: "Begin with a heritage walk around Dalhousie Square, exploring colonial-era sites such as the Flower Market, Writer's Building, Governor's House, and Charnock Mausoleum. After breakfast, fly to Dibrugarh, the gateway to Assam's tea country. On arrival, transfer to your hotel.", overnight: "Dibrugarh", image: "https://ik.imagekit.io/libertyindia/itineraries/north-east/day-3.svg" },
      { day: 4, title: "Dibrugarh", description: "Set out on a scenic drive across the iconic Dhola–Sadiya Bridge, one of India's longest river bridges. Continue to Dibru–Saikhowa National Park, home to rare wildlife including feral horses. Later, visit a traditional tea estate to learn about Assam's world-famous tea culture.", overnight: "Dibrugarh", image: "https://ik.imagekit.io/libertyindia/itineraries/north-east/day-4.svg" },
      { day: 5, title: "Dibrugarh → Jorhat", description: "Drive to Jorhat through the lush tea country of Upper Assam. En route, enjoy views of sprawling tea estates and the Brahmaputra floodplains. On arrival, check in at your hotel and enjoy the rest of the day at leisure.", overnight: "Jorhat", image: "https://ik.imagekit.io/libertyindia/itineraries/north-east/day-5.svg" },
      { day: 6, title: "Majuli Island Excursion", description: "Travel to Neemati Ghat and board a ferry to Majuli, the world's largest river island. Explore its renowned Vaishnavite monasteries (Satras) and interact with resident monks. Visit local villages known for pottery-making and mask craftsmanship, followed by a cultural performance reflecting the island's spiritual traditions.", overnight: "Jorhat", image: "https://ik.imagekit.io/libertyindia/itineraries/north-east/day-6.svg" },
      { day: 7, title: "Jorhat → Kaziranga National Park", description: "Drive to Kaziranga National Park, a UNESCO World Heritage Site famed for its population of one-horned rhinoceroses. In the afternoon, enjoy a river dolphin safari on the Brahmaputra, a rare and tranquil wildlife experience.", overnight: "Kaziranga National Park", image: "https://ik.imagekit.io/libertyindia/itineraries/north-east/day-7.svg" },
      { day: 8, title: "Kaziranga National Park", description: "Embark on an early morning jeep safari, tracking rhinos, elephants, wild buffalo, and birdlife across Kaziranga's grasslands. After breakfast, enjoy a second safari in the afternoon, offering another chance to witness the park's extraordinary biodiversity.", overnight: "Kaziranga National Park", image: "https://ik.imagekit.io/libertyindia/itineraries/north-east/day-8.svg" },
      { day: 9, title: "Kaziranga → Shillong", description: "After breakfast, drive through scenic landscapes to Shillong, the capital of Meghalaya. Check in at your hotel and enjoy the rest of the day at leisure in this hill town often called the Scotland of the East.", overnight: "Shillong", image: "https://ik.imagekit.io/libertyindia/itineraries/north-east/day-9.svg" },
      { day: 10, title: "Shillong → Cherrapunjee → Shillong", description: "Travel to Cherrapunjee, one of the wettest places on Earth. En route, visit Elephant Falls and Mawdok Valley. Explore dramatic natural wonders including Nohkalikai Falls, Seven Sisters Falls, Mawsmai Cave, and Wahkaba Falls.", overnight: "Shillong", image: "https://ik.imagekit.io/libertyindia/itineraries/north-east/day-10.svg" },
      { day: 11, title: "Dawki & Mawlynnong", description: "Visit Dawki for a boat ride on the crystal-clear Umngot River, with views extending into Bangladesh. Continue to Mawlynnong, celebrated as Asia's cleanest village, known for its eco-conscious lifestyle and community-driven sustainability.", overnight: "Shillong", image: "https://ik.imagekit.io/libertyindia/itineraries/north-east/day-11.svg" },
      { day: 12, title: "Shillong → Guwahati", description: "Drive to Guwahati. En route, visit the sacred Kamakhya Temple, one of the most revered shrines in India. Arrive in Guwahati and check in at your hotel. Enjoy the evening at leisure or explore the local markets.", overnight: "Guwahati", image: "https://ik.imagekit.io/libertyindia/itineraries/north-east/day-12.svg" },
      { day: 13, title: "Depart Guwahati", description: "Transfer to the airport for your onward journey. Optionally, visit local sites or markets if time permits before departure.", overnight: "—", image: "https://ik.imagekit.io/libertyindia/itineraries/north-east/day-13.svg" },
    ],
    inclusions: [
      "Twin/Double room accommodation",
      "Daily breakfast and dinner",
      "AC vehicle transfers and sightseeing",
      "English-speaking local guides",
      "Entrance fees and GST",
    ],
    exclusions: [
      "Personal expenses (laundry, heater charges)",
      "Medical expenses",
      "Items not explicitly mentioned",
    ],
    datesPrices: [
      "Northeast India & The City of Joy",
      "Price Validity OCT 2025 – MAR 2026",
    ],
    notes: [
      "Blackout Period: Dec 23 – Jan 5 (not available)",
      "Festival Premium: Extra charges during major festivals",
      "Weather Clause: Customer bears costs for natural disruptions",
      "Force Majeure: Company not liable for conditions beyond control",
    ],
    signatureExperiences: [
      { category: "Culture & History", title: "Walk around Botanical Garden", image: "/images/signature-experience/northeast-india/botanical-garden.jpg" },
      { category: "Adventure Tour",   title: "Tram Ride",                     image: "/images/signature-experience/northeast-india/tram-ride.jpg" },
      { category: "Culture & History", title: "Visit Mother Teresa's house", image: "/images/signature-experience/northeast-india/mother-teresa-house.jpg" },
      { category: "Culture & History", title: "Cooking Workshop",            image: "/images/signature-experience/northeast-india/cooking-workshop.jpg" },
      { category: "Adventure Tour",   title: "Miniature Painting Workshop", image: "/images/signature-experience/northeast-india/miniature-painting.jpg" },
      { category: "Culture",          title: "Drink at a jazz Bar",          image: "/images/signature-experience/northeast-india/jazz-bar.jpg" },
    ],
      heroImage: "https://ik.imagekit.io/libertyindia/itineraries/north-east/main-bg.svg",
      overviewImage: "https://ik.imagekit.io/libertyindia/itineraries/north-east/overview.svg",
      mapImage: "https://ik.imagekit.io/libertyindia/itineraries/north-east/map.svg",
      coordinates: ITINERARY_MAP_ROUTES["northeast-india-city-of-joy"],
      suggestedHotels: [
        { name: "The Oberoi Grand",     city: "Kolkata",   image: "https://ik.imagekit.io/libertyindia/itineraries/north-east/day-2.svg" },
        { name: "Wild Mahseer",         city: "Dibrugarh", image: "https://ik.imagekit.io/libertyindia/itineraries/north-east/day-4.svg" },
        { name: "Diphlu River Lodge",   city: "Kaziranga", image: "https://ik.imagekit.io/libertyindia/itineraries/north-east/day-7.svg" },
      ],
  },

  // ==========================================================================
  // 2. KAIRALI AYURVEDIC HEALING VILLAGE
  // ==========================================================================
  {
    slug: "kairali-ayurvedic-healing-village",
    title: "Kairali Ayurvedic Healing Village",
    subtitle: "Reconnect with ancient wellness traditions in the serene forests of Kerala. Experience authentic Ayurvedic therapies, daily yoga, and holistic healing at one of India's most celebrated retreat centres.",
    categories: ["Wellness", "Nature", "Spiritual"],
    duration: "7 / 14 / 21 Nights",
    durationDays: 7,
    startingPrice: "€1,230",
    startingPriceNote: "per person (2 Pax)",
    route: "Kochi → Palakkad (Kairali Healing Village)",
    bestTime: "October – March",
    overview: [
      "Nestled among the sweet-scented Pala forests of Kerala, the Kairali Ayurvedic Healing Village offers a transformative wellness experience rooted in India's 5,000-year-old healing tradition. This is not just a retreat—it is a return to balance, guided by expert practitioners in one of the country's most respected Ayurvedic institutions.",
      "Unwind with personalised therapies, nourish your body with wholesome vegetarian cuisine, and restore your spirit through daily yoga and meditation. Whether you choose 7, 14, or 21 nights, every moment is designed to heal, rejuvenate, and reconnect you with yourself.",
    ],
    summary: [
      "Two personalised Ayurvedic therapies per person daily, including steam bath",
      "Daily morning yoga and evening meditation sessions led by experienced practitioners",
      "Consultation-based wellness programme tailored to your unique dosha profile",
      "Full board wholesome vegetarian cuisine prepared with organic ingredients",
    ],
    summaryRight: [
      "Weekly Ayurveda lectures, yoga talks, and Ayurvedic cooking demonstrations",
      "Guided organic farm visit and traditional Kerala village walk",
      "Access to swimming pool, library, gym, and all indoor and outdoor facilities",
      "Return airport transfers from Kochi included",
    ],
    days: [
      { day: 1, title: "Arrival & Consultation", description: "Arrive at Kochi Airport, where you'll be met and transferred to the Kairali Ayurvedic Healing Village in Palakkad (approx. 3 hours). Settle into your villa amidst the tranquil forest surroundings. In the evening, meet your Ayurvedic physician for an initial consultation to assess your dosha profile and design a personalised treatment plan for your stay.", overnight: "Kairali Healing Village", image: "https://ik.imagekit.io/libertyindia/itineraries/ayurveda-kairali/day-1.jpeg" },
      { day: 2, title: "First Full Day of Wellness", description: "Begin your morning with a group yoga session at sunrise, followed by your first Ayurvedic therapy session tailored to your consultation. Enjoy a wholesome vegetarian breakfast. In the afternoon, experience your second therapy of the day along with a rejuvenating steam bath. Conclude the evening with a guided group meditation session.", overnight: "Kairali Healing Village", image: "https://ik.imagekit.io/libertyindia/itineraries/ayurveda-kairali/day-2.jpeg" },
      { day: 3, title: "Deepening the Healing", description: "Continue your personalised therapy programme with two Ayurvedic treatments and a steam bath. Attend your daily yoga and meditation sessions. Today features a lecture on Ayurveda, offering deeper insight into the ancient healing philosophy and how it applies to your individual wellness journey.", overnight: "Kairali Healing Village", image: "https://ik.imagekit.io/libertyindia/itineraries/ayurveda-kairali/day-3.png" },
      { day: 4, title: "Village Walk & Cultural Immersion", description: "After your morning yoga and therapy sessions, join a guided village walk through the surrounding countryside, experiencing the rhythms of rural Kerala life. Return for your afternoon treatment and steam bath, followed by evening meditation in the peaceful forest setting.", overnight: "Kairali Healing Village", image: "https://ik.imagekit.io/libertyindia/itineraries/ayurveda-kairali/day-4.webp" },
      { day: 5, title: "Farm Visit & Cooking Demonstration", description: "Following your morning wellness routine, explore the retreat's organic farm on a guided walk, learning about the herbs and ingredients used in Ayurvedic treatments and cuisine. Later, attend an Ayurvedic cooking demonstration and discover how traditional recipes support holistic well-being. Continue with your afternoon therapy and evening meditation.", overnight: "Kairali Healing Village", image: "https://ik.imagekit.io/libertyindia/itineraries/ayurveda-kairali/day-5.webp" },
      { day: 6, title: "Yoga Philosophy & Restoration", description: "Today's special activity is a lecture on yoga, exploring its philosophical roots and practical benefits for long-term wellness. Continue your daily rhythm of personalised therapies, steam bath, and meditation. Spend your free time at the pool, library, or wandering through the forest paths.", overnight: "Kairali Healing Village", image: "https://ik.imagekit.io/libertyindia/itineraries/ayurveda-kairali/day-6.webp" },
      { day: 7, title: "Final Day (7-Night Guests) / Continuation", description: "For 7-night guests, enjoy a final morning therapy session and a closing consultation with your physician, who will provide personalised lifestyle and dietary recommendations to carry forward at home. Transfer to Kochi Airport for departure. For guests continuing to 14 or 21 nights, the weekly cycle of therapies, lectures, farm visits, village walks, and cooking demonstrations repeats, deepening your healing journey with each passing week.", overnight: "Kairali Healing Village", image: "https://ik.imagekit.io/libertyindia/itineraries/ayurveda-kairali/day-7.png" },
    ],
    inclusions: [
      "Accommodation for selected nights in your chosen villa or suite category",
      "Full board meals — breakfast, lunch, and dinner (vegetarian)",
      "Two Ayurvedic therapies per person daily with steam bath",
      "Daily morning group yoga and evening group meditation",
      "Weekly Ayurveda lecture, yoga lecture, and Ayurvedic cooking demonstration",
      "Weekly village walk and organic farm visit with guided walk",
      "Daily personal lifestyle and fitness evaluation",
      "Daily in-room mineral water (1 per person per day, max 2 per room) and unlimited herbal water",
      "Use of swimming pool, library, gym, and all indoor and outdoor facilities",
      "Return airport transfers from Kochi Airport",
    ],
    exclusions: [
      "Domestic or international airfare",
      "Monument entrance fees and guide services",
      "Personal expenses (tips, laundry, beverages, telephone calls)",
      "Expenses caused by factors beyond control (flight cancellations, roadblocks, vehicle malfunction, natural calamities)",
      "Medical or evacuation insurance",
      "Travel insurance",
      "Items not explicitly mentioned in the programme",
    ],
    datesPrices: [
      "Kairali Ayurvedic Healing Village",
      "Price Validity OCT 2025 – MAR 2026",
      "Starting from €1,230 per person (7 Nights, Deluxe Villa, Single Occupancy)",
    ],
    notes: [
      "Blackout Period: Dec 20 – Jan 10 (prices above not valid)",
      "Festival Premium: Extra charges may apply during major festivals",
      "Weather Clause: Customer bears costs for natural disruptions",
      "Force Majeure: Company not liable for conditions beyond control",
      "Treatment Note: Basic Ayurveda Package included; specific/specialised treatments are not covered in the above pricing",
    ],
    signatureExperiences: [
      { category: "Wellness & Healing", title: "Personalised Ayurvedic consultation and dosha profiling" },
      { category: "Wellness & Healing", title: "Daily Ayurvedic therapies with steam bath" },
      { category: "Culture & Mindfulness", title: "Ayurvedic cooking demonstration" },
      { category: "Nature & Exploration", title: "Organic farm visit and guided herb walk" },
      { category: "Culture & Mindfulness", title: "Traditional Kerala village walk" },
      { category: "Wellness & Healing", title: "Sunrise yoga and sunset meditation" },
    ],
    heroImage: "https://ik.imagekit.io/libertyindia/itineraries/ayurveda-kairali/main-bg.png",
    overviewImage: "https://ik.imagekit.io/libertyindia/itineraries/ayurveda-kairali/overview.png",
    mapImage: "https://ik.imagekit.io/libertyindia/itineraries/north-east/map.svg",
    coordinates: ITINERARY_MAP_ROUTES["kairali-ayurvedic-healing-village"],
  },

  // ==========================================================================
  // 3. CLASSICAL GOLDEN TRIANGLE
  // ==========================================================================
  {
    slug: "classical-golden-triangle",
    title: "The Classical Golden Triangle of India",
    subtitle: "Experience the iconic wonders of India's Golden Triangle. Visit the Taj Mahal at sunrise, explore Delhi's historic sites, and experience the pink city of Jaipur.",
    categories: ["Heritage", "Culture", "Architecture"],
    duration: "7 Days",
    durationDays: 7,
    startingPrice: "€1,013",
    startingPriceNote: "per person (2 Pax)",
    route: "Delhi → Agra → Jaipur → Delhi",
    bestTime: "October – March",
    overview: [
      "From the bustling lanes of Old Delhi and the grandeur of Mughal monuments to the ethereal beauty of the Taj Mahal and the vibrant royal heritage of Jaipur, the Classical Golden Triangle is India's most celebrated journey—a tapestry of history, architecture, and living culture.",
      "Ride cycle rickshaws through centuries-old bazaars, witness the Taj Mahal bathed in sunrise light, explore magnificent forts and palaces, and wander through colourful markets brimming with traditional craftsmanship. This is India at its most iconic and unforgettable.",
    ],
    summary: [
      "Cycle rickshaw ride through the narrow, winding lanes of Old Delhi and Chandni Chowk",
      "Sunrise visit to the Taj Mahal, one of the Seven Wonders of the World",
      "Explore Agra Fort and the exquisite Itmad-ud-Daula Tomb, known as the Baby Taj",
      "Drive through the abandoned Mughal city of Fatehpur Sikri en route to Jaipur",
    ],
    summaryRight: [
      "Ascend the magnificent Amber Fort and discover the mystery of Panna Meena Step Well",
      "Visit the City Palace, Jantar Mantar observatory, and the iconic Hawa Mahal in Jaipur",
      "Drive past India Gate, Rashtrapati Bhawan, and explore Humayun's Tomb and Qutub Minar in Delhi",
      "Wander through Jaipur's traditional markets filled with handicrafts, textiles, and jewellery",
    ],
    days: [
      { day: 1, title: "Arrive in Delhi", description: "Arrive at Delhi International Airport, where you'll be met by our representative and transferred to your hotel. Settle in and rest after your journey. The evening is at leisure to begin soaking in the energy of India's capital city.", overnight: "Delhi", image: "https://ik.imagekit.io/libertyindia/itineraries/classical-golden-triangle/day-1.webp" },
      { day: 2, title: "Exploring Delhi", description: "Begin with a fascinating tour of Old Delhi. Drive past the Red Fort and Jama Masjid, India's largest mosque, then enjoy a cycle rickshaw ride through the narrow, bustling lanes of Chandni Chowk. Visit the Digambar Jain Temple along the way. In the afternoon, explore New Delhi's grand landmarks. Drive past Rashtrapati Bhawan, Rajpath, and India Gate, then visit Humayun's Tomb, a masterpiece of Mughal architecture, and Qutub Minar with its ancient Iron Pillar dating to the 4th century AD.", overnight: "Delhi", image: "https://ik.imagekit.io/libertyindia/itineraries/classical-golden-triangle/day-2.png" },
      { day: 3, title: "Delhi → Agra", description: "After breakfast, depart for Agra (approx. 4 hours). On arrival, visit Agra Fort, a magnificent 16th-century fortress blending military strength with refined Mughal interiors, where Emperor Shah Jahan was famously imprisoned by his own son. Later, explore the Itmad-ud-Daula Tomb, often called the Baby Taj Mahal. This delicate marble mausoleum, commissioned by Empress Nur Jahan, is the first tomb in India built entirely of marble, commissioned by Empress Nur Jahan for her father.", overnight: "Agra", image: "https://ik.imagekit.io/libertyindia/itineraries/classical-golden-triangle/day-3.png" },
      { day: 4, title: "Agra → Fatehpur Sikri → Jaipur", description: "Rise early to witness the Taj Mahal at sunrise—a sublime experience of shifting light and colour across one of the world's most celebrated monuments. After breakfast, depart for Jaipur (approx. 6 hours), stopping en route at Fatehpur Sikri, the exquisite red sandstone city built by Akbar the Great in 1569 and mysteriously abandoned shortly after. Arrive in Jaipur and enjoy the rest of the day at leisure.", overnight: "Jaipur", image: "https://ik.imagekit.io/libertyindia/itineraries/classical-golden-triangle/day-4.png" },
      { day: 5, title: "Exploring Jaipur", description: "Begin with a guided excursion to the magnificent Amber Fort, the ancient capital of the Kachawaha clan. Ascend through five defensive gates to discover ornate halls, temples, and sweeping views. Nearby, visit the intriguing Panna Meena Step Well, an eight-storey 16th-century marvel with criss-crossing staircases. In the afternoon, tour the City Palace, the Jantar Mantar stone observatory, and stop for photographs at the iconic Hawa Mahal, the Palace of Winds. End the day wandering through Jaipur's colourful traditional markets.", overnight: "Jaipur", image: "https://ik.imagekit.io/libertyindia/itineraries/classical-golden-triangle/day-5.png" },
      { day: 6, title: "Depart Jaipur → Delhi", description: "After a leisurely morning, transfer from Jaipur to Delhi International Airport (approx. 5 hours) to connect with your onward flight. End of tour.", overnight: "—", image: "https://ik.imagekit.io/libertyindia/itineraries/classical-golden-triangle/day-6.png" },
    ],
    inclusions: [
      "Accommodation in single/twin rooms at selected hotel category or similar",
      "Daily breakfast",
      "AC vehicle transfers and sightseeing (Toyota Crysta for 2–3 Pax / Tempo Traveller for 4–6 Pax)",
      "Cycle rickshaw ride in Old Delhi",
      "GST (Goods & Services Tax) as applicable",
    ],
    exclusions: [
      "Domestic or international airfare",
      "Monument entrance fees and guide services",
      "Personal expenses (tips, laundry, beverages, spa, telephone calls)",
      "Expenses caused by factors beyond control (flight cancellations, roadblocks, vehicle malfunction, natural calamities)",
      "Medical or evacuation insurance",
      "Travel insurance",
      "Items not explicitly mentioned in the programme",
    ],
    datesPrices: [
      "Classical Golden Triangle",
      "Price Validity OCT 2025 – MAR 2026",
      "Starting from €390 per person (Standard Hotels, 4–6 Pax, Twin Sharing)",
    ],
    notes: [
      "Blackout Period: Dec 20 – Jan 10 (prices above not valid)",
      "Festival Premium: Extra charges may apply during major festivals",
      "Weather Clause: Customer bears costs for natural disruptions",
      "Force Majeure: Company not liable for conditions beyond control",
      "Red Fort is closed on Mondays; Taj Mahal is closed on Fridays",
    ],
    signatureExperiences: [
      { category: "Culture & History", title: "Cycle rickshaw ride through Old Delhi's Chandni Chowk" },
      { category: "Culture & History", title: "Sunrise visit to the Taj Mahal" },
      { category: "Culture & History", title: "Explore the abandoned city of Fatehpur Sikri" },
      { category: "Adventure Tour", title: "Ascend Amber Fort and discover Panna Meena Step Well" },
      { category: "Culture & History", title: "Wander through Jaipur's vibrant traditional markets" },
      { category: "Culture & History", title: "Visit Humayun's Tomb and the ancient Qutub Minar complex" },
    ],
    heroImage: "https://ik.imagekit.io/libertyindia/itineraries/classical-golden-triangle/main-bg.png",
    overviewImage: "https://ik.imagekit.io/libertyindia/itineraries/classical-golden-triangle/overview.png",
    mapImage: "https://ik.imagekit.io/libertyindia/itineraries/north-east/map.svg",
    coordinates: ITINERARY_MAP_ROUTES["classical-golden-triangle"],
  },

  // ==========================================================================
  // 4. COLOURFUL RAJASTHAN
  // ==========================================================================
  

  // ==========================================================================
  // 7. GOLDEN TRIANGLE WITH RANTHAMBHOREprice
  // ==========================================================================
  {
    slug: "taj-and-tigers",
    title: "Taj & Tigers",
    subtitle: "Experience the iconic wonders of India's Golden Triangle combined with thrilling wildlife safaris. Visit the Taj Mahal at sunrise, explore Delhi's historic sites, discover the pink city of Jaipur, and track tigers in Ranthambhore National Park.",
    categories: ["Heritage", "Culture", "Wildlife", "Adventure"],
    duration: "8 Days",
    durationDays: 8,
    startingPrice: "€1,406",
    startingPriceNote: "per person (2 Pax)",
    route: "Delhi → Agra → Jaipur → Ranthambhore → Delhi",
    bestTime: "October – March",
    overview: [
      "From the bustling lanes of Old Delhi and the grandeur of Mughal monuments to the ethereal beauty of the Taj Mahal, the vibrant royal heritage of Jaipur, and the wild landscapes of Ranthambhore, this journey combines India's most celebrated cultural circuit with one of its finest wildlife experiences.",
      "Ride cycle rickshaws through centuries-old bazaars, witness the Taj Mahal bathed in sunrise light, explore magnificent forts and palaces, wander through colourful markets, and embark on jeep safaris in search of the elusive Bengal tiger. This is India's Golden Triangle—elevated with a touch of the wild.",
    ],
    summary: [
      "Cycle rickshaw ride through the narrow, winding lanes of Old Delhi and Chandni Chowk",
      "Sunrise visit to the Taj Mahal, one of the Seven Wonders of the World",
      "Explore Agra Fort and the exquisite Itmad-ud-Daula Tomb, known as the Baby Taj",
      "Drive through the abandoned Mughal city of Fatehpur Sikri en route to Jaipur",
    ],
    summaryRight: [
      "Ascend the magnificent Amber Fort and discover the mystery of Panna Meena Step Well",
      "Visit the City Palace, Jantar Mantar observatory, and the iconic Hawa Mahal in Jaipur",
      "Explore Humayun's Tomb and the ancient Qutub Minar complex in Delhi",
      "Morning and afternoon private jeep safaris in Ranthambhore National Park, tracking Bengal tigers",
    ],
    days: [
      { day: 1, title: "Arrive in Delhi", description: "Arrive at Delhi International Airport, where you'll be met by our representative and transferred to your hotel. Settle in and enjoy the rest of the day at leisure, taking in the energy of India's capital city.", overnight: "Delhi", image: "https://ik.imagekit.io/libertyindia/itineraries/taj-and-tigers/day-01.webp" },
      { day: 2, title: "Exploring Delhi", description: "Begin with a tour of Old Delhi. Drive past the Red Fort and Jama Masjid, then enjoy a cycle rickshaw ride through the narrow, bustling lanes of Chandni Chowk. Visit the Digambar Jain Temple along the way. In the afternoon, explore New Delhi's grand landmarks. Drive past Rashtrapati Bhawan, Rajpath, and India Gate, then visit Humayun's Tomb, a masterpiece of Mughal architecture, and Qutub Minar with its ancient Iron Pillar dating to the 4th century AD.", overnight: "Delhi", image: "https://ik.imagekit.io/libertyindia/itineraries/taj-and-tigers/day-02.png" },
      { day: 3, title: "Delhi → Agra", description: "After breakfast, depart for Agra (approx. 4 hours). On arrival, visit Agra Fort, a magnificent 16th-century fortress blending military strength with refined Mughal interiors, where Emperor Shah Jahan was famously imprisoned by his own son. Later, explore the Itmad-ud-Daula Tomb, often called the Baby Taj Mahal. This delicate marble mausoleum, commissioned by Empress Nur Jahan, is the first tomb in India built entirely of marble, commissioned by Empress Nur Jahan for her father.", overnight: "Agra", image: "https://ik.imagekit.io/libertyindia/itineraries/taj-and-tigers/day-03.png" },
      { day: 4, title: "Agra → Fatehpur Sikri → Jaipur", description: "Rise early to witness the Taj Mahal at sunrise—a sublime experience of shifting light and colour across one of the world's most celebrated monuments. After breakfast, depart for Jaipur (approx. 6 hours), stopping en route at Fatehpur Sikri, the exquisite red sandstone city built by Akbar the Great in 1569 and mysteriously abandoned shortly after. Arrive in Jaipur and enjoy the rest of the day at leisure.", overnight: "Jaipur", image: "https://ik.imagekit.io/libertyindia/itineraries/taj-and-tigers/day-04.png" },
      { day: 5, title: "Exploring Jaipur", description: "Begin with a guided excursion to the magnificent Amber Fort, the ancient capital of the Kachawaha clan. Ascend through five defensive gates to discover ornate halls, temples, and sweeping views. Nearby, visit the intriguing Panna Meena Step Well, an eight-storey 16th-century marvel with criss-crossing staircases. In the afternoon, tour the City Palace, the Jantar Mantar stone observatory, and stop for photographs at the iconic Hawa Mahal, the Palace of Winds. End the day wandering through Jaipur's colourful traditional markets.", overnight: "Jaipur", image: "https://ik.imagekit.io/libertyindia/itineraries/taj-and-tigers/day-05.png" },
      { day: 6, title: "Jaipur → Ranthambhore", description: "After breakfast, depart for Ranthambhore National Park (approx. 3.5 hours), one of the biggest and most renowned national parks in Northern India, and a former hunting ground of the Maharajas of Jaipur. Check in at your hotel and enjoy the rest of the day at leisure, preparing for the next day's wildlife adventures.", overnight: "Ranthambhore", image: "https://ik.imagekit.io/libertyindia/itineraries/taj-and-tigers/day-06.png" },
      { day: 7, title: "Ranthambhore Safari", description: "Embark on an early morning jeep safari with an English-speaking naturalist, tracking Bengal tigers, leopards, sloth bears, and diverse birdlife through the park's dramatic landscape of dry deciduous forests and ancient ruins. In the afternoon, set out on a second safari, offering another chance to encounter Ranthambhore's extraordinary wildlife in the golden light of the late day.", overnight: "Ranthambhore", image: "https://ik.imagekit.io/libertyindia/itineraries/taj-and-tigers/day-07.png" },
      { day: 8, title: "Ranthambhore → Delhi", description: "After breakfast, depart for Delhi (approx. 6 hours). On arrival, transfer to Delhi International Airport for your onward flight. End of tour.", overnight: "—", image: "https://ik.imagekit.io/libertyindia/itineraries/taj-and-tigers/day-08.png" },
    ],
    inclusions: [
      "Accommodation in single/twin rooms at selected hotel category or similar",
      "Daily breakfast; full board at Ranthambhore",
      "AC vehicle transfers and sightseeing (Toyota Crysta for 2–3 Pax / Tempo Traveller for 4–6 Pax)",
      "Cycle rickshaw ride in Old Delhi",
      "Two shared jeep safaris in Ranthambhore National Park",
      "GST (Goods & Services Tax) as applicable",
    ],
    exclusions: [
      "Domestic or international airfare",
      "Monument entrance fees and guide services",
      "Personal expenses (tips, laundry, beverages, spa, telephone calls)",
      "Expenses caused by factors beyond control (flight cancellations, roadblocks, vehicle malfunction, natural calamities)",
      "Travel insurance",
      "Items not explicitly mentioned in the programme",
    ],
    datesPrices: [
      "Golden Triangle with Ranthambhore",
      "Price Validity OCT 2025 – MAR 2026",
      "Starting from €690 per person (Standard Hotels, 4–6 Pax, Twin Sharing)",
    ],
    notes: [
      "Blackout Period: Dec 20 – Jan 10 (prices above not valid)",
      "Festival Premium: Extra charges may apply during major festivals",
      "Weather Clause: Customer bears costs for natural disruptions",
      "Force Majeure: Company not liable for conditions beyond control",
      "Red Fort (Delhi) is closed on Mondays; Taj Mahal (Agra) is closed on Fridays",
      "Ranthambhore National Park is closed during monsoon season (July–September); safari zones are allocated by the park authority",
    ],
    signatureExperiences: [
      { category: "Culture & History", title: "Cycle rickshaw ride through Old Delhi's Chandni Chowk" },
      { category: "Culture & History", title: "Sunrise visit to the Taj Mahal" },
      { category: "Culture & History", title: "Explore the abandoned city of Fatehpur Sikri" },
      { category: "Adventure Tour", title: "Ascend Amber Fort and discover Panna Meena Step Well" },
      { category: "Culture & History", title: "Wander through Jaipur's vibrant traditional markets" },
      { category: "Adventure Tour", title: "Jeep safaris tracking Bengal tigers in Ranthambhore" },
    ],
    heroImage: "https://ik.imagekit.io/libertyindia/itineraries/taj-and-tigers/main-bg.webp",
    overviewImage: "https://ik.imagekit.io/libertyindia/itineraries/taj-and-tigers/overview.png",
    mapImage: "https://ik.imagekit.io/libertyindia/itineraries/north-east/map.svg",
    coordinates: ITINERARY_MAP_ROUTES["taj-and-tigers"],
  },

  // ==========================================================================
  // 8. HIGHLIGHTS OF KERALA
  // ==========================================================================
  
  // ==========================================================================
  // 12. UNVEILING THE ENCHANTING SOUTH — TAMIL NADU
  // ==========================================================================
  {
    slug: "unveiling-the-enchanting-south-tamil-nadu",
    title: "Unveiling the Enchanting South — Tamil Nadu",
    subtitle: "Discover the magnificent temple architecture, French colonial heritage, and living craft traditions of Tamil Nadu. From ancient rock-cut monuments to towering gopurams and forgotten merchant palaces.",
    categories: ["Heritage", "Culture", "Architecture"],
    duration: "10 Days",
    durationDays: 10,
    startingPrice: "€880",
    startingPriceNote: "per person (2 Pax)",
    route: "Chennai → Mahabalipuram → Pondicherry → Tanjore → Chettinad → Madurai → Chennai",
    bestTime: "October – March",
    overview: [
      "From the rock-cut temples of Mahabalipuram and the tree-lined French boulevards of Pondicherry to the magnificent Chola temples of Tanjore, the extraordinary merchant mansions of Chettinad, and the towering gopurams of Madurai, this journey reveals the architectural grandeur and living traditions of Tamil Nadu—India's most temple-rich state.",
      "Explore UNESCO World Heritage monuments carved from solid granite, walk through colonial-era quarters, discover villages where centuries-old crafts are still practised daily, and attend ancient evening ceremonies at one of India's most spectacular temples. This is Tamil Nadu—monumental, deeply cultural, and endlessly rewarding.",
    ],
    summary: [
      "Explore the UNESCO World Heritage rock-cut monuments of Mahabalipuram—the Five Rathas and Shore Temple",
      "Walk through the French Quarter of Pondicherry and visit the experimental township of Auroville",
      "Visit the sacred Nataraja Temple at Chidambaram, where Shiva is worshipped as the cosmic dancer",
      "Discover the magnificent Brihadeeshwara Temple in Tanjore, a UNESCO World Heritage Chola masterpiece",
    ],
    summaryRight: [
      "Explore the extraordinary merchant mansions and artisan villages of Chettinad",
      "Visit the Thirumala Nayak Palace and its remarkable unsupported dome in Madurai",
      "Attend the evening ceremony at the Meenakshi Temple, a masterpiece of Dravidian architecture",
    ],
    days: [
      { day: 1, title: "Arrive Chennai → Mahabalipuram", description: "Arrive at Chennai Airport, where you'll be met by our representative and transferred to Mahabalipuram (approx. 1 hour), an ancient Pallava seaport set along the Bay of Bengal. Check in at your hotel and enjoy the rest of the day at leisure.", overnight: "Mahabalipuram", image: "https://ik.imagekit.io/libertyindia/itineraries/south-india-tamil-nadu/day-1.avif" },
      { day: 2, title: "Exploring Mahabalipuram", description: "Explore this UNESCO World Heritage town and its remarkable rock-cut monuments. Visit the great bas-relief of Arjuna's Penance, depicting the mythical descent of the Ganges with gods, animals, and fables carved into a massive granite face. Continue to the Five Rathas, five monolithic temples carved from a single rock formation. End at the Shore Temple, one of the oldest in South India, standing at the water's edge.", overnight: "Mahabalipuram", image: "https://ik.imagekit.io/libertyindia/itineraries/south-india-tamil-nadu/day-2.png" },
      { day: 3, title: "Mahabalipuram → Pondicherry", description: "After breakfast, drive to Pondicherry (approx. 2 hours), a former French colonial settlement that retains its European character in its tree-lined boulevards, pastel-coloured villas, and seaside promenade. Take a walk through the French Quarter and White Town, passing colonial-era buildings, the Alliance Française, and the Cluny Embroidery Centre.", overnight: "Pondicherry", image: "https://ik.imagekit.io/libertyindia/itineraries/south-india-tamil-nadu/day-3.jpg" },
      { day: 4, title: "Exploring Pondicherry", description: "After breakfast, visit Auroville, the experimental international township founded in 1968 where people of all nationalities live in progressive harmony. Explore the complex and learn about its unique philosophy and way of life. Later, stroll through the local markets and along the beachside promenade.", overnight: "Pondicherry", image: "https://ik.imagekit.io/libertyindia/itineraries/south-india-tamil-nadu/day-4.png" },
      { day: 5, title: "Pondicherry → Chidambaram → Darasuram → Tanjore", description: "Depart for Tanjore (approx. 5 hours), stopping en route at Chidambaram to visit the sacred Nataraja Temple, where Shiva is worshipped as the cosmic dancer. Continue to Darasuram, whose temple is a superb example of Chola architecture. Arrive in Tanjore and visit the magnificent Brihadeeshwara Temple, a UNESCO World Heritage masterpiece, and the Palace with its gallery of ancient bronzes.", overnight: "Tanjore", image: "https://ik.imagekit.io/libertyindia/itineraries/south-india-tamil-nadu/day-5.png" },
      { day: 6, title: "Tanjore → Chettinad", description: "After breakfast, drive to Chettinad (approx. 4 hours), a region of 74 villages once home to the fabulously wealthy Chettiar merchants who built extraordinary mansions in their own distinctive style. In the evening, explore the charming village of Karaikudi. Visit workshops for traditional woodwork, silversmithing, and textile weaving.", overnight: "Chettinad", image: "https://ik.imagekit.io/libertyindia/itineraries/south-india-tamil-nadu/day-6.png" },
      { day: 7, title: "Exploring Chettinad", description: "Spend the day exploring the local villages and meeting artisans who keep centuries-old craft traditions alive—from intricate wood carving and handloom weaving to the production of earthenware tiles renowned throughout India. Wander through forgotten hamlets, romantic palaces, and sacred groves with paths lined with wonderful terracotta horses.", overnight: "Chettinad", image: "https://ik.imagekit.io/libertyindia/itineraries/south-india-tamil-nadu/day-7.png" },
      { day: 8, title: "Chettinad → Madurai", description: "After a leisurely breakfast, drive to Madurai (approx. 3 hours), the ancient capital of the Pandyan Kings, set on the banks of the River Vaigai. In its heyday, Madurai traded with Greece and Rome and was a centre of Tamil poetry and literature. Check in at your hotel and spend the rest of the day exploring this vibrant temple city at your own pace.", overnight: "Madurai", image: "https://ik.imagekit.io/libertyindia/itineraries/south-india-tamil-nadu/day-8.jpg" },
      { day: 9, title: "Exploring Madurai", description: "Visit the Thirumala Nayak Palace, built in 1639 in a blend of Dravidian and Islamic styles, with its remarkable unsupported curved dome. Continue to the Meenakshi Temple, a masterpiece of Dravidian architecture with immense gopurams adorned with thousands of colourful stucco figures. In the evening, attend the nightly ceremony where the temple bronze of Lord Shiva is carried in procession to the boudoir of his consort Parvati, accompanied by devotional music.", overnight: "Madurai", image: "https://ik.imagekit.io/libertyindia/itineraries/south-india-tamil-nadu/day-9.png" },
      { day: 10, title: "Depart Madurai → Chennai", description: "Transfer to Madurai Airport for your flight to Chennai. On arrival, connect with your onward international flight. End of tour.", overnight: "—", image: "https://ik.imagekit.io/libertyindia/itineraries/south-india-tamil-nadu/main-bg.png" },
    ],
    inclusions: [
      "Accommodation in single/twin rooms at selected hotel category or similar",
      "Daily breakfast",
      "AC vehicle transfers and sightseeing (Toyota Crysta for 2–3 Pax / Tempo Traveller for 4–6 Pax)",
      "GST (Goods & Services Tax) as applicable",
    ],
    exclusions: [
      "Domestic or international airfare (Madurai–Chennai flight to be advised separately)",
      "Monument entrance fees and guide services",
      "Personal expenses (tips, laundry, beverages, spa, telephone calls)",
      "Expenses caused by factors beyond control (flight cancellations, roadblocks, vehicle malfunction, natural calamities)",
      "Medical or evacuation insurance",
      "Travel insurance",
      "Items not explicitly mentioned in the programme",
    ],
    datesPrices: [
      "Unveiling the Enchanting South — Tamil Nadu",
      "Price Validity OCT 2025 – MAR 2026",
      "Starting from €880 per person (Standard Hotels, 4–6 Pax, Twin Sharing)",
    ],
    notes: [
      "Blackout Period: Dec 20 – Jan 10 (prices above not valid)",
      "Festival Premium: Extra charges may apply during major festivals",
      "Weather Clause: Customer bears costs for natural disruptions",
      "Force Majeure: Company not liable for conditions beyond control",
      "Domestic airfare (Madurai–Chennai) to be advised separately",
    ],
    signatureExperiences: [
      { category: "Culture & History", title: "Explore the UNESCO World Heritage rock-cut monuments of Mahabalipuram" },
      { category: "Culture & History", title: "Walk through the French Quarter of Pondicherry" },
      { category: "Culture & History", title: "Visit the Nataraja Temple at Chidambaram and Brihadeeshwara Temple at Tanjore" },
      { category: "Culture & History", title: "Discover the merchant mansions and artisan villages of Chettinad" },
      { category: "Culture & History", title: "Attend the evening ceremony at the Meenakshi Temple in Madurai" },
    ],
    heroImage: "https://ik.imagekit.io/libertyindia/itineraries/south-india-tamil-nadu/main-bg.png",
    overviewImage: "https://ik.imagekit.io/libertyindia/itineraries/south-india-tamil-nadu/overview.png",
    mapImage: "https://ik.imagekit.io/libertyindia/itineraries/north-east/map.svg",
    coordinates: ITINERARY_MAP_ROUTES["unveiling-the-enchanting-south-tamil-nadu"],
  },

  // ==========================================================================
  // 13. GEMS OF SOUTH INDIA — 18 Days (NEW)
  // ==========================================================================
 

  // ==========================================================================
  // 14. NORTHEAST INDIA SOJOURN — 10 Days (NEW)
  // ==========================================================================
  // Replaced 2026-05-26 from itineraries/Colorful Rajasthan.docx — new doc has
  // 14 days (was 16), routes through Ranakpur, Chittorgarh, and Bundi (was via
  // Deogarh). Slug preserved (URL-stable, British spelling kept). Existing
  // image URLs preserved as placeholders for the new days too.
  {
    slug: "colourful-rajasthan",
    title: "Colorful Rajasthan",
    subtitle: "Experience the land of Kings, its majestic forts and opulent palaces as this immersive journey takes you through a bygone era of royal grandeur and architectural brilliance.",
    categories: ["Heritage", "Culture", "Architecture"],
    duration: "14 Days",
    durationDays: 14,
    startingPrice: "Price on request",
    startingPriceNote: "Contact for quote",
    route: "Delhi → Mandawa → Bikaner → Jaisalmer → Jodhpur → Ranakpur → Udaipur → Chittorgarh → Bundi → Jaipur → Agra → Delhi",
    bestTime: "October – April",
    overview: [
      "The tour starts and ends in Delhi. The first stop in Mandawa is famous for its beautiful havelis, followed by Bikaner and Jaisalmer — known for their deserted lands, camel and cattle farms, and golden sandstone buildings. Jodhpur, the Blue City, welcomes you with the grand Mehrangarh Fort.",
      "See the peaceful Jain temples at Ranakpur on the way to Udaipur, the City of Lakes. Continue through Chittorgarh's historic stories of bravery and Bundi's princely charm. The last part of the tour takes you through Jaipur, the Pink City, followed by a visit to the iconic Taj Mahal in Agra.",
    ],
    summary: [
      "Cycle Rickshaw ride in the narrow-crowded lanes of Old Delhi",
      "Painted havelis and frescoed mansions of Mandawa in the Shekhawati region",
      "Junagadh Fort in Bikaner and the golden Jaisalmer Fort — the world's largest living fort",
      "Camel Desert Safari followed by dinner in the dunes, Jaisalmer",
    ],
    summaryRight: [
      "500-year-old Ranakpur Jain Temples with their 1,444 uniquely carved pillars",
      "Private boat ride on Lake Pichola, Udaipur",
      "Chittorgarh Fort and the princely town of Bundi",
      "Jeep ride to Amber Fort, Jaipur and sunrise photoshoot at the Taj Mahal",
    ],
    days: [
      { day: 1,  title: "Arrive in Delhi",                 description: "Meet our representative on arrival at Delhi International Airport and transfer to your hotel.", overnight: "Delhi", image: "https://ik.imagekit.io/libertyindia/itineraries/colorful-rajasthan/day-1.png?updatedAt=1773538850824" },
      { day: 2,  title: "Delhi",                           description: "Old Delhi tour: Red Fort (drive-past), Jama Masjid, cycle rickshaw ride through Chandni Chowk, and Digambar Jain Temple. Afternoon New Delhi: Rashtrapati Bhawan, Rajpath, India Gate, Humayun's Tomb, and Qutub Minar with the 4th-century Iron Pillar.", overnight: "Delhi", image: "https://ik.imagekit.io/libertyindia/itineraries/colorful-rajasthan/day-2.png?updatedAt=1773539739934" },
      { day: 3,  title: "Delhi → Mandawa",                 description: "Drive to Mandawa in the Shekhawati region — Rajasthan's open-air art gallery. Check in at your heritage hotel adorned with frescoes.", overnight: "Mandawa", image: "https://ik.imagekit.io/libertyindia/itineraries/colorful-rajasthan/day-3.png?updatedAt=1773539765039" },
      { day: 4,  title: "Mandawa → Bikaner",               description: "Drive to Bikaner. Afternoon visit to Junagadh Fort — a 1593 complex of palaces, temples, and ornate galleries with the Karan, Anup, Chandra, and Phool Mahals.", overnight: "Bikaner", image: "https://ik.imagekit.io/libertyindia/itineraries/colorful-rajasthan/day-4.png?updatedAt=1773539161291" },
      { day: 5,  title: "Bikaner → Jaisalmer",             description: "Drive across the Thar Desert to Jaisalmer, the Golden City. Rest of the day at leisure.", overnight: "Jaisalmer", image: "https://ik.imagekit.io/libertyindia/itineraries/colorful-rajasthan/day-5.png?updatedAt=1773539176393" },
      { day: 6,  title: "Jaisalmer",                       description: "Visit Patwon Ji ki Haveli and Nathmal Ji ki Haveli — exquisite carved sandstone mansions — and Jaisalmer Fort, said to be the world's largest living fort. Evening camel safari followed by dinner in the dunes.", overnight: "Jaisalmer", image: "https://ik.imagekit.io/libertyindia/itineraries/colorful-rajasthan/day-6.png?updatedAt=1773539216072" },
      { day: 7,  title: "Jaisalmer → Jodhpur",             description: "Drive to Jodhpur, the Blue City. Visit Mehrangarh Fort, Jaswant Thada (white marble cenotaph of Maharaja Jaswant Singh II), and the bustling Clock Tower market.", overnight: "Jodhpur", image: "https://ik.imagekit.io/libertyindia/itineraries/colorful-rajasthan/day-7.png?updatedAt=1773539284444" },
      { day: 8,  title: "Jodhpur → Ranakpur → Udaipur",    description: "Drive to Udaipur via the 500-year-old Ranakpur Jain Temples — the central Chaumukha Temple has 29 halls and 1,444 uniquely carved pillars, no two alike.", overnight: "Udaipur", image: "https://ik.imagekit.io/libertyindia/itineraries/colorful-rajasthan/day-9.png?updatedAt=1773539337661" },
      { day: 9,  title: "Udaipur",                         description: "Morning visit to the City Palace, Crystal Gallery, Jagdish Temple, and Saheliyon-ki-Bari. Late afternoon private boat ride on Lake Pichola with views of the Lake Palace and the ghats.", overnight: "Udaipur", image: "https://ik.imagekit.io/libertyindia/itineraries/colorful-rajasthan/day-10.png?updatedAt=1773539469997" },
      { day: 10, title: "Udaipur → Chittorgarh → Bundi",   description: "Drive to Bundi via Chittorgarh Fort — the Rajput bastion attacked thrice in its history (1303 by Ala-ud-din Khilji, 1533 by Bahadur Shah, 1568 by Akbar) and finally returned to the Rajputs under Jahangir in 1616.", overnight: "Bundi", image: "https://ik.imagekit.io/libertyindia/itineraries/colorful-rajasthan/day-11.png?updatedAt=1773539507149" },
      { day: 11, title: "Bundi → Jaipur",                  description: "Visit the 12th-century Menal temples and the Shiva temples at Bijolia. Explore Bundi's Taragarh Fort (14th c.) and the Rajput Chattar Mahal palace with its 18th-century paintings. Drive to Jaipur.", overnight: "Jaipur", image: "https://ik.imagekit.io/libertyindia/itineraries/colorful-rajasthan/day-12.png" },
      { day: 12, title: "Jaipur",                          description: "Guided excursion to Amber Fort and Panna Meena Step Well, then City Palace, Jantar Mantar, and a photo stop at Hawa Mahal.", overnight: "Jaipur", image: "https://ik.imagekit.io/libertyindia/itineraries/colorful-rajasthan/day-13.png?updatedAt=1773539532705" },
      { day: 13, title: "Jaipur → Fatehpur Sikri → Agra",  description: "Drive to Agra via Fatehpur Sikri, Akbar's red sandstone capital (1569). On arrival visit Agra Fort, where Shah Jahan was imprisoned by his son.", overnight: "Agra", image: "https://ik.imagekit.io/libertyindia/itineraries/colorful-rajasthan/day-14.png?updatedAt=1773539550428" },
      { day: 14, title: "Agra → Delhi / Depart",           description: "Sunrise visit to the Taj Mahal. After breakfast, drive back to Delhi and transfer to international airport for outbound flight. End of tour.", overnight: "—", image: "https://ik.imagekit.io/libertyindia/itineraries/colorful-rajasthan/day-15.png?updatedAt=1773539560731" },
    ],
    inclusions: [
      "Accommodation in 01 Double Room or similar",
      "Meals as mentioned",
      "All transfers and sightseeing by AC Toyota Crysta",
      "Prevailing monument entrance fees",
      "Local English / French speaking guides on sightseeing tours (different guides per city)",
      "Cycle Rickshaw ride in Old Delhi",
      "Private boat ride on Lake Pichola in Udaipur",
      "Jeep ride at Amber Fort in Jaipur",
      "Wi-fi access in the vehicle and unlimited bottled water during travel",
      "GST as applicable",
    ],
    exclusions: [
      "Any domestic / international airfare",
      "Personal expenses (tips, laundry, beverages, telephone calls)",
      "Expenses caused by factors beyond control (flight cancellation, roadblocks, vehicle malfunction)",
      "Medical or evacuation insurance",
      "Travel insurance",
    ],
    datesPrices: [
      "Colorful Rajasthan",
      "Price Validity OCT 2026 – MAR 2027",
      "Price on request — contact our travel desk for a tailored quote",
    ],
    notes: [
      "Blackout Period: Dec 20 – Jan 10 (prices above not valid)",
      "Festival Premium: Extra charges may apply during major festivals",
      "Weather Clause: Customer bears costs for natural disruptions",
      "Force Majeure: Company not liable for conditions beyond control",
      "Red Fort (Delhi) is closed on Mondays; Taj Mahal (Agra) is closed on Fridays",
    ],
    signatureExperiences: [
      { category: "Culture & History", title: "Cycle rickshaw ride through Old Delhi's Chandni Chowk" },
      { category: "Culture & History", title: "Explore the painted havelis of Mandawa and Jaisalmer" },
      { category: "Culture & History", title: "Discover the 1,444-pillar Ranakpur Jain Temples" },
      { category: "Adventure Tour", title: "Shared boat ride on Lake Pichola at sunset" },
      { category: "Culture & History", title: "Ascend Amber Fort and explore Panna Meena Step Well" },
      { category: "Culture & History", title: "Sunrise visit to the Taj Mahal" },
    ],
    heroImage: "https://ik.imagekit.io/libertyindia/itineraries/colorful-rajasthan/main-bg.png?updatedAt=1780099200000",
    overviewImage: "https://ik.imagekit.io/libertyindia/itineraries/colorful-rajasthan/overview.png",
    mapImage: "https://ik.imagekit.io/libertyindia/itineraries/colorful-rajasthan/map.png",
    coordinates: ITINERARY_MAP_ROUTES["colourful-rajasthan"],
  },
  {
    slug: "northeast-india-sojourn",
    title: "Northeast India Sojourn",
    subtitle: "A compact 10-day voyage from Kolkata through Darjeeling's tea gardens, Sikkim's sacred monasteries, and Kalimpong's orchid-filled hills.",
    categories: ["Nature", "Culture", "Spiritual", "Adventure"] as ItineraryCategory[],
    duration: "10 Days",
    durationDays: 10,
    startingPrice: "€1,310",
    startingPriceNote: "per person (30 Pax)",
    route: "Kolkata → Darjeeling → Pelling → Gangtok → Kalimpong → Kolkata",
    bestTime: "October – March",
    overview: [
      "From Kolkata to Darjeeling's tea estates, the ancient monasteries of Pelling and Gangtok, and Kalimpong's flower nurseries, this 10-day journey offers an intimate encounter with the Himalayan heart of Northeast India.",
      "Cruise the Hooghly, ride the toy train, explore monasteries, visit the Chenrezig Statue, and enjoy high tea with Silk Route stories. Compact, deeply rewarding, and unforgettable.",
    ],
    summary: [
      "Hooghly River cruise and Dakshineswar Kali Temple in Kolkata",
      "Victoria Memorial, Indian Museum, Kumartuli, and Nahoum's Bakery",
      "Heritage Darjeeling toy train and Ghoom Monastery",
      "Japanese Temple and Peace Pagoda in Darjeeling",
    ],
    summaryRight: [
      "Pemayangtse and Sangachoeling monasteries in Pelling",
      "135-foot Chenrezig Statue and sacred Khecheopalri Lake",
      "Rumtek Monastery en route to Kalimpong",
      "High tea with Lee and tales of the ancient Silk Route",
    ],
    days: [
      { day: 1, title: "Arrive in Kolkata", description: "Arrive in Kolkata. Evening visit to Dakshineswar Kali Temple and Hooghly River cruise.", overnight: "Kolkata", image: "https://ik.imagekit.io/libertyindia/itineraries/northeast-india-sojourn/day-1.png" },
      { day: 2, title: "Exploring Kolkata", description: "Visit Victoria Memorial, St. Paul's Cathedral, Indian Museum, Belur Math, Kumartuli, and Nahoum's bakery.", overnight: "Kolkata", image: "https://ik.imagekit.io/libertyindia/itineraries/northeast-india-sojourn/day-2.png" },
      { day: 3, title: "Kolkata → Darjeeling", description: "Fly to Bagdogra, drive to Darjeeling. Evening gala dinner with Everest summiteer Tenzin (groups only).", overnight: "Darjeeling", image: "https://ik.imagekit.io/libertyindia/itineraries/northeast-india-sojourn/day-3.png" },
      { day: 4, title: "Exploring Darjeeling", description: "Ride the heritage toy train to Ghoom. Visit Ghoom Monastery, Tibetan Refugee Centre, Japanese Temple, and Peace Pagoda.", overnight: "Darjeeling", image: "https://ik.imagekit.io/libertyindia/itineraries/northeast-india-sojourn/day-4.png" },
      { day: 5, title: "Darjeeling → Pelling", description: "Drive to Pelling with stunning Kanchenjunga views. Visit Pemayangtse Monastery, one of the oldest in Sikkim.", overnight: "Pelling", image: "https://ik.imagekit.io/libertyindia/itineraries/northeast-india-sojourn/day-5.png" },
      { day: 6, title: "Exploring Pelling", description: "Walk to Sangachoeling Monastery. Visit the 135-foot Chenrezig Statue and sacred Khecheopalri Lake.", overnight: "Pelling", image: "https://ik.imagekit.io/libertyindia/itineraries/northeast-india-sojourn/day-6.png" },
      { day: 7, title: "Pelling → Gangtok", description: "Drive to Gangtok. Visit Do Drul Chorten and the Buddha and Guru Padmasambhava statues.", overnight: "Gangtok", image: "https://ik.imagekit.io/libertyindia/itineraries/northeast-india-sojourn/day-7.png" },
      { day: 8, title: "Gangtok → Kalimpong", description: "Drive to Kalimpong via Rumtek Monastery. Evening high tea with Lee and tales of the ancient Silk Route.", overnight: "Kalimpong", image: "https://ik.imagekit.io/libertyindia/itineraries/northeast-india-sojourn/day-8.png" },
      { day: 9, title: "Exploring Kalimpong", description: "Visit cactus nurseries, Tharpa Choling and Thongsa Gumpa monasteries. Buddha Pada cultural afternoon with music and community lunch.", overnight: "Kalimpong", image: "https://ik.imagekit.io/libertyindia/itineraries/northeast-india-sojourn/day-9.png" },
      { day: 10, title: "Depart Kalimpong", description: "Drive to Bagdogra Airport for flight to Kolkata and onward departure. End of tour.", overnight: "—", image: "https://ik.imagekit.io/libertyindia/itineraries/northeast-india-sojourn/day-10.png" },
    ],
    inclusions: ["Accommodation in Twin/Double rooms", "Daily breakfast and dinner (all meals at Pelling & Gangtok)", "AC vehicle transfers", "English-speaking guides", "Entrance fees and GST", "Hooghly River boat ride", "Toy train tickets", "High tea in Kalimpong", "Buddha Pada cultural show"],
    exclusions: ["Personal expenses", "Items not mentioned", "Expenses beyond control", "Medical expenses", "Christmas/New Year surcharge"],
    datesPrices: ["Northeast India Sojourn", "Price Validity OCT 2025 – MAR 2026", "Airfare: EUR 246 (additional)"],
    notes: ["Blackout: Dec 23 – Jan 5", "Festival Premium applies", "Weather Clause: customer bears costs", "Force Majeure: company not liable", "Gala dinner with Everest summiteer for groups only"],
    signatureExperiences: [
      { category: "Adventure Tour", title: "Gondola Ride in Darjeeling" },
      { category: "Adventure Tour", title: "Tsomgo Lake visit with Yak Ride in Gangtok" },
      { category: "Culture & History", title: "Walk around Botanical Garden in Kalimpong" },
      { category: "Culture & History", title: "Buddha Pada cultural show in Kalimpong" },
    ],
    heroImage: "https://ik.imagekit.io/libertyindia/itineraries/northeast-india-sojourn/main-bg.png",
    overviewImage: "https://ik.imagekit.io/libertyindia/itineraries/northeast-india-sojourn/overview.png",
    mapImage: "https://ik.imagekit.io/libertyindia/itineraries/north-east/map.svg",
    coordinates: ITINERARY_MAP_ROUTES["northeast-india-sojourn"],
  },

  // ==========================================================================
  // 8. VIBRANT GUJARAT WITH CENTRAL INDIA
  // Replaced 2026-05-26 from itineraries/Vibrant Gujrat With Central India.docx
  // New doc: 20 days (was 18), routes Delhi → Bhuj → Surendra Nagar → Kevadia
  // → Maheshwar → Mandu → Ujjain → Bhopal → Lucknow → Prayagraj → Ayodhya →
  // Mumbai (was Ahmedabad → Gondal → Sasan Gir → Diu → Bhopal → Sanchi →
  // Khajuraho → Bandhavgarh → Jabalpur). NOTE doc hero says 21 Days but
  // Summary Strip + day-by-day are 20 days — using 20.
  // IMAGES (2026-05-29): Days 1–7 now use real photos from the ImageKit folder
  // itineraries/vibrant-gujarat-central-india/day-N.png. NOTE day 5 ↔ day 6 are
  // intentionally cross-wired: uploaded day-5.png is a pond/sanctuary and
  // day-6.png is the heritage palace, which match the OPPOSITE days' text, so
  // Day 5 references day-6.png and Day 6 references day-5.png (per user request).
  // Days 8–20 use free-licensed Wikimedia Commons photos stored LOCALLY at
  // /public/images/itineraries/vibrant-gujarat-central-india/day-N.jpg (client had
  // not uploaded these to ImageKit; see that folder's SOURCES.md for per-image
  // license + attribution). Swap to ImageKit URLs when the client uploads
  // day-8..day-20. hero/overview/map still colorful-rajasthan placeholders below.
  // ==========================================================================
  {
    slug: "vibrant-gujarat-central-india",
    title: "Vibrant Gujrat With Central India",
    subtitle: "Embark on a culturally rich journey across India's spiritual and historical treasures, exploring vibrant Gujarat, majestic Madhya Pradesh, and the holy cities of Prayagraj and Ayodhya with unforgettable experiences throughout.",
    categories: ["Heritage", "Culture", "Spiritual", "Architecture"],
    duration: "20 Days",
    durationDays: 20,
    startingPrice: "Price on request",
    startingPriceNote: "Contact for quote",
    route: "Delhi → Bhuj → Surendra Nagar → Kevadia → Maheshwar → Omkareshwar → Mandu → Ujjain → Bhopal → Lucknow → Prayagraj → Ayodhya → Mumbai",
    bestTime: "October – March",
    overview: [
      "Travel across the heart of India, where bustling cities, desert landscapes, sacred rivers, and centuries-old heritage come together — from Delhi and Bhuj to Mandu, Bhopal, Prayagraj, and the holy city of Ayodhya.",
      "Discover vibrant local culture, admire stunning architecture, visit revered temples and spiritual landmarks, and soak in unforgettable experiences as you journey through Gujarat, Madhya Pradesh, and Uttar Pradesh at a relaxed and immersive pace.",
    ],
    summary: [
      "White salt desert of the Rann of Kutch with traditional artisan villages and colourful handicrafts",
      "Statue of Unity at Kevadia with scenic views of the Narmada River",
      "Riverside ghats and royal heritage of Maheshwar, famous for handloom traditions",
      "Romantic ruins, palaces, and Afghan architecture of Mandu",
    ],
    summaryRight: [
      "Cultural heritage of Lucknow — Nawabi architecture, bazaars, and renowned cuisine",
      "Holy Sangam in Prayagraj — confluence of the Ganga, Yamuna, and Saraswati rivers",
      "Ayodhya — birthplace of Lord Rama, with revered temples, ghats, and the new Ram Mandir",
      "Sanchi Stupa (UNESCO), Bhimbetka rock shelters, and Udayagiri Caves near Bhopal",
    ],
    days: [
      { day: 1,  title: "Arrive Delhi",                            description: "Upon arrival in Delhi, meet at the airport and transfer to the hotel for an overnight stay.", overnight: "Delhi", image: "https://ik.imagekit.io/libertyindia/itineraries/vibrant-gujarat-central-india/day-1.png" },
      { day: 2,  title: "Delhi → Bhuj",                            description: "After breakfast, Fly to Bhuj and transfer to your hotel. Overnight in Bhuj.", overnight: "Bhuj", image: "https://ik.imagekit.io/libertyindia/itineraries/vibrant-gujarat-central-india/day-2.png" },
      { day: 3,  title: "Rann of Kutch",                           description: "After breakfast, take an excursion to Rann of Kutch and explore nearby artisan villages known for traditional crafts, embroidery, and local artistry. Overnight in Bhuj.", overnight: "Bhuj", image: "https://ik.imagekit.io/libertyindia/itineraries/vibrant-gujarat-central-india/day-3.png" },
      { day: 4,  title: "Bhuj",                                    description: "After breakfast, enjoy a guided cultural tour of Kutch villages around Bhuj, rich in heritage and craftsmanship. Overnight in Bhuj.", overnight: "Bhuj", image: "https://ik.imagekit.io/libertyindia/itineraries/vibrant-gujarat-central-india/day-4.png" },
      { day: 5,  title: "Bhuj → Surendra Nagar",                   description: "After breakfast, travel to the stately Ambika Niwas Palace and enjoy a peaceful evening at the heritage property. Overnight in Surendra Nagar.", overnight: "Surendra Nagar", image: "https://ik.imagekit.io/libertyindia/itineraries/vibrant-gujarat-central-india/day-6.png" }, // img cross-wired: day-6.png (heritage palace) matches the Ambika Niwas Palace visit
      { day: 6,  title: "Surendra Nagar → Kevadia",                description: "Morning after breakfast, visit a nearby wildlife sanctuary (Optional). Later start your onward journey to Kevadia. Upon arrival check-in and freshen up. Evening is free for leisure. Overnight in Kevadia.", overnight: "Kevadia", image: "https://ik.imagekit.io/libertyindia/itineraries/vibrant-gujarat-central-india/day-5.png" }, // img cross-wired: day-5.png (garden/pond) matches the wildlife-sanctuary stop
      { day: 7,  title: "Kevadia → Maheshwar",                     description: "After breakfast, visit to the Statue of Unity. Later, start your onwards journey to Maheshwar. Upon arrival check-in and freshen up. Evening is free for leisure. Overnight stay in Maheshwar.", overnight: "Maheshwar", image: "https://ik.imagekit.io/libertyindia/itineraries/vibrant-gujarat-central-india/day-7.png" },
      { day: 8,  title: "Maheshwar",                               description: "Start the day with a visit to Omkareshwar, a sacred Jyotirlinga site on an island shaped like 'Om'. Return to Maheshwar to explore its riverside fort, ghats, and witness Maheshwari sari weaving. End the day with a peaceful evening boat ride on the Narmada. Overnight stay in Maheshwar.", overnight: "Maheshwar", image: "/images/itineraries/vibrant-gujarat-central-india/day-8.jpg" },
      { day: 9,  title: "Maheshwar → Mandu",                       description: "Depart for Mandu, a romantic hilltop citadel rich in Afghan architecture and haunting tales. Reach by late afternoon and enjoy the sunset at Baz Bahadur's Palace or by the Rewa Kund, where stories of love and longing echo through its still waters. Overnight stay in Mandu.", overnight: "Mandu", image: "/images/itineraries/vibrant-gujarat-central-india/day-9.jpg" },
      { day: 10, title: "Mandu",                                   description: "Spend the day exploring Mandu's timeless charm. Visit the floating Jahaz Mahal, the tilted walls of Hindola Mahal, the grand Jami Masjid, and Hoshang Shah's marble tomb—believed to have inspired the Taj Mahal. End at Roopmati's Pavilion for scenic views and romantic tales. Overnight stay in Mandu.", overnight: "Mandu", image: "/images/itineraries/vibrant-gujarat-central-india/day-10.jpg" },
      { day: 11, title: "Mandu → Ujjain",                          description: "Drive from Mandu to Ujjain, one of India's most sacred cities. On the way, visit the revered Mahakaleshwar Temple, home to one of the twelve Jyotirlingas. If time allows, you can also visit the 18th-century Jantar Mantar, a historic astronomical observatory. Overnight stay in Ujjain.", overnight: "Ujjain", image: "/images/itineraries/vibrant-gujarat-central-india/day-11.jpg" },
      { day: 12, title: "Ujjain → Bhopal",                         description: "Start the day exploring Ujjain's key sites, including Kal Bhairav Temple, Harsiddhi Temple, and the historic Ved Shala observatory. After lunch, head to Bhopal, a city rich in culture and dotted with scenic lakes. Overnight stay in Bhopal.", overnight: "Bhopal", image: "/images/itineraries/vibrant-gujarat-central-india/day-12.jpg" },
      { day: 13, title: "Bhopal",                                  description: "Spend the day visiting Sanchi Stupa, a UNESCO site from Ashoka's era, followed by the historic town of Vidisha and the ancient rock-cut sculptures of Udayagiri Caves. Return to Bhopal by evening. Overnight stay in Bhopal.", overnight: "Bhopal", image: "/images/itineraries/vibrant-gujarat-central-india/day-13.jpg" },
      { day: 14, title: "Bhopal",                                  description: "Begin with a morning trip to the Bhimbetka Rock Shelters to see ancient cave art, then visit Bhojpur Temple, known for its giant Shiva lingam. Return to Bhopal to explore the State Tribal Museum, the grand Taj-ul-Masjid, and browse the old city bazaars. Overnight stay in Bhopal.", overnight: "Bhopal", image: "/images/itineraries/vibrant-gujarat-central-india/day-14.jpg" },
      { day: 15, title: "Bhopal → Lucknow",                        description: "After breakfast departure transfer to airport to board the flight to Lucknow, the cultural capital of Uttar Pradesh, known for its Nawabi elegance. Upon arrival meeting at the Airport and transfer to hotel. Evening free for leisure. Overnight in Lucknow.", overnight: "Lucknow", image: "/images/itineraries/vibrant-gujarat-central-india/day-15.jpg" },
      { day: 16, title: "Lucknow",                                 description: "After breakfast, begin the new year with heritage walks exploring Bara Imambara, Chota Imambara, and indulge in Lucknowi cuisine. Overnight in Lucknow.", overnight: "Lucknow", image: "/images/itineraries/vibrant-gujarat-central-india/day-16.jpg" },
      { day: 17, title: "Lucknow",                                 description: "After breakfast, Continue exploring the city's colonial landmarks, local bazaars, and museums. Evening free for leisure. Overnight in Lucknow.", overnight: "Lucknow", image: "/images/itineraries/vibrant-gujarat-central-india/day-17.jpg" },
      { day: 18, title: "Lucknow → Prayagraj",                     description: "After breakfast, drive to Prayagraj (formerly Allahabad), the sacred confluence city of the Ganga, Yamuna, and Saraswati rivers. Overnight in Prayagraj.", overnight: "Prayagraj", image: "/images/itineraries/vibrant-gujarat-central-india/day-18.jpg" },
      { day: 19, title: "Prayagraj → Ayodhya",                     description: "After breakfast, proceed to the revered town of Ayodhya, believed to be the birthplace of Lord Rama. Evening enjoy the Aarti ceremony at Saryu river. Overnight in Ayodhya.", overnight: "Ayodhya", image: "/images/itineraries/vibrant-gujarat-central-india/day-19.jpg" },
      { day: 20, title: "Ayodhya → Mumbai",                        description: "After breakfast, visit the grand Ram Mandir and the nearby temples of Hanumangarhi. Conclude your enriching journey with a transfer or flight to Mumbai.", overnight: "—", image: "/images/itineraries/vibrant-gujarat-central-india/day-20.jpg" },
    ],
    inclusions: [
      "Accommodation on Twin/Double sharing room or similar",
      "Daily breakfast at mentioned hotels; all meals at Rann of Kutch",
      "All transfers and sightseeing by AC vehicle",
      "01 boat ride at Prayagraj",
      "01 rickshaw ride at Ayodhya",
      "English Speaking local Guides for visits as per the program",
      "Entrance fees to the monuments as per the program",
      "GST as applicable",
    ],
    exclusions: [
      "Domestic and international airfare",
      "Personal expenses (room heater, laundry, etc.)",
      "Medical expenses",
      "Expenses caused by factors beyond control (road blockage, accidents, landslides)",
      "Christmas / New Year season surcharge (23 Dec – 5 Jan)",
      "Anything not explicitly mentioned in inclusions",
    ],
    datesPrices: [
      "Vibrant Gujrat With Central India",
      "Price Validity OCT 2025 – MAR 2026",
      "Price on request — contact our travel desk for a tailored quote",
    ],
    notes: [
      "Blackout Period: Dec 23 – Jan 5 (not available)",
      "Festival Premium: Extra charges during major festivals",
      "Weather Clause: Customer bears costs for natural disruptions",
      "Force Majeure: Company not liable for conditions beyond control",
    ],
    signatureExperiences: [
      // Images web-sourced from Wikimedia Commons (free licenses), stored locally
      // under /signature/. See SOURCES.md in the image folder for attribution.
      { category: "Culture & History", title: "Heritage Trail Tour in Bhuj",                       image: "/images/itineraries/vibrant-gujarat-central-india/signature/bhuj-heritage.jpg" },
      { category: "Culture & History", title: "Appreciate the Dance Form of Kathak in Lucknow",    image: "/images/itineraries/vibrant-gujarat-central-india/signature/kathak.jpg" },
      { category: "Culture & History", title: "Maheshwari Saree Weaving Tour",                     image: "/images/itineraries/vibrant-gujarat-central-india/signature/maheshwari-weaving.jpg" },
      { category: "Culture & History", title: "Threads of Lucknow Workshop",                       image: "/images/itineraries/vibrant-gujarat-central-india/signature/chikankari.jpg" },
      { category: "Culture & History", title: "Cooking Workshop in Lucknow",                       image: "/images/itineraries/vibrant-gujarat-central-india/signature/awadhi-cooking.jpg" },
      { category: "Culture & History", title: "Shopping with a Concierge in Lucknow",              image: "/images/itineraries/vibrant-gujarat-central-india/signature/lucknow-bazaar.jpg" },
    ],
    // hero/overview web-sourced (Wikimedia Commons), stored locally. mapImage is unused by the template.
    heroImage: "/images/itineraries/vibrant-gujarat-central-india/main-bg.jpg",
    overviewImage: "/images/itineraries/vibrant-gujarat-central-india/overview.jpg",
    mapImage: "https://ik.imagekit.io/libertyindia/itineraries/colorful-rajasthan/map.svg",
    coordinates: ITINERARY_MAP_ROUTES["vibrant-gujarat-central-india"],
    // Hotel images are REPRESENTATIVE web-sourced stand-ins (free-licensed photos of the exact
    // named properties weren't available) — see SOURCES.md. Swap for official hotel photos.
    suggestedHotels: [
      { name: "Kutch Safari Resort",   city: "Bhuj",           image: "/images/itineraries/vibrant-gujarat-central-india/hotels/kutch-safari.jpg" },
      { name: "Ambika Niwas Palace",   city: "Surendra Nagar", image: "/images/itineraries/vibrant-gujarat-central-india/hotels/ambika-niwas.jpg" },
      { name: "Jehan Numa Palace",     city: "Bhopal",         image: "/images/itineraries/vibrant-gujarat-central-india/hotels/jehan-numa.jpg" },
      { name: "Renaissance Lucknow",   city: "Lucknow",        image: "/images/itineraries/vibrant-gujarat-central-india/hotels/renaissance-lucknow.jpg" },
    ],
  },

  // ==========================================================================
  // 9. GEMS OF SOUTH INDIA
  // Images are reused from the Tamil Nadu itinerary as visual placeholders —
  // swap when Karnataka / Hampi / Goa photography is sourced.
  // ==========================================================================
  {
    slug: "gems-of-south-india",
    title: "Gems of South India",
    subtitle: "From Mysuru's royal palaces to Hampi's boulder-strewn ruins and Chikmagalur's coffee hills, this 12-day Karnataka journey ends with two relaxed days on Goa's beaches.",
    categories: ["Heritage", "Culture", "Architecture", "Nature"],
    duration: "12 Days",
    durationDays: 12,
    startingPrice: "€1,420",
    startingPriceNote: "per person (2 Pax)",
    route: "Bengaluru → Mysuru → Hassan → Chikmagalur → Hampi → Badami → Goa",
    bestTime: "October – March",
    overview: [
      "Karnataka's southern circuit is India's most underrated cultural belt — Hoysala temples carved like jewellery, the granite surreality of Hampi (a UNESCO site that once rivalled Rome), the coffee-scented hills of Chikmagalur, and palatial Mysuru — closing on Goa's Portuguese-Indian coast.",
      "Less crowded than the Golden Triangle, less wellness-focused than Kerala, this itinerary is for travellers who want India's depth without its density.",
    ],
    summary: [
      "Tipu Sultan's summer palace and Lalbagh gardens in Bengaluru",
      "Mysuru Palace illuminated at night — 100,000 bulbs",
      "Hoysala marvels at Belur, Halebidu, and Somnathpur",
      "Coffee estate stay and plantation walk in Chikmagalur",
    ],
    summaryRight: [
      "Sunrise coracle ride through Hampi's Tungabhadra ruins",
      "Vittala Temple and the musical stone pillars",
      "Cave temples of Badami — early Chalukyan rock-cut architecture",
      "Portuguese churches of Old Goa and two days on Palolem beach",
    ],
    days: [
      { day: 1,  title: "Arrive in Bengaluru",          description: "Arrive at Kempegowda International. Transfer to your hotel. Evening at leisure on MG Road or in Indiranagar.", overnight: "Bengaluru", image: "/images/itineraries/gems-of-south-india/day-1.jpg" },
      { day: 2,  title: "Bengaluru → Mysuru",           description: "Morning visit to Tipu Sultan's Summer Palace and Lalbagh Botanical Gardens, then drive to Mysuru. Evening Mysuru Palace illumination (Sundays).", overnight: "Mysuru", image: "/images/itineraries/gems-of-south-india/day-2.jpg" },
      { day: 3,  title: "Exploring Mysuru",             description: "Mysuru Palace, Chamundi Hill, Devaraja Market, and the silk-weaving cooperative. Evening at the music fountain.", overnight: "Mysuru", image: "/images/itineraries/gems-of-south-india/day-3.jpg" },
      { day: 4,  title: "Mysuru → Hassan",              description: "En route stop at Srirangapatna's Tipu Sultan landmarks. Continue to Hassan, your base for the Hoysala temples.", overnight: "Hassan", image: "/images/itineraries/gems-of-south-india/day-4.jpg" },
      { day: 5,  title: "Belur, Halebidu & Shravanabelagola", description: "Full-day temple circuit — Chennakeshava at Belur, Hoysaleswara at Halebidu, and the 17m monolithic Bahubali statue at Shravanabelagola.", overnight: "Hassan", image: "/images/itineraries/gems-of-south-india/day-5.jpg" },
      { day: 6,  title: "Hassan → Chikmagalur",         description: "Drive into the Western Ghats to Chikmagalur, the birthplace of Indian coffee. Check in at a heritage plantation stay.", overnight: "Chikmagalur", image: "/images/itineraries/gems-of-south-india/day-6.jpg" },
      { day: 7,  title: "Coffee Estates & Mullayanagiri", description: "Plantation walk with a barista-led tasting. Afternoon drive to Mullayanagiri, Karnataka's highest peak, for sunset.", overnight: "Chikmagalur", image: "/images/itineraries/gems-of-south-india/day-7.jpg" },
      { day: 8,  title: "Chikmagalur → Hampi",          description: "Long drive to Hampi (or overnight train from Bengaluru variant). Evening orientation walk through the bazaar ruins.", overnight: "Hampi", image: "/images/itineraries/gems-of-south-india/day-8.jpg" },
      { day: 9,  title: "Hampi by Coracle & Foot",       description: "Sunrise coracle ride on the Tungabhadra. Explore the Vittala Temple complex, Royal Enclosure, Queen's Bath, and Lotus Mahal.", overnight: "Hampi", image: "/images/itineraries/gems-of-south-india/day-9.jpg" },
      { day: 10, title: "Hampi → Badami → Goa",         description: "En route visit to Badami's Chalukyan cave temples and Aihole's early Hindu architecture. Continue to Goa by evening flight or overnight transfer.", overnight: "Goa", image: "/images/itineraries/gems-of-south-india/day-10.jpg" },
      { day: 11, title: "Old Goa & Beach Day",          description: "Morning tour of Old Goa's Portuguese churches and Fontainhas Latin Quarter. Afternoon at Palolem or Agonda beach.", overnight: "Goa", image: "/images/itineraries/gems-of-south-india/day-11.jpg" },
      { day: 12, title: "Depart Goa",                   description: "Morning at leisure. Transfer to Dabolim or Mopa airport for onward departure. End of tour.", overnight: "—", image: "/images/itineraries/gems-of-south-india/day-12.jpg" },
    ],
    inclusions: [
      "Twin/Double room accommodation",
      "Daily breakfast",
      "AC vehicle transfers and sightseeing",
      "English-speaking local guides",
      "Entrance fees and GST",
      "Coffee estate experience in Chikmagalur",
      "Coracle ride in Hampi",
    ],
    exclusions: [
      "International and domestic airfare",
      "Lunch and dinner (unless specified)",
      "Personal expenses",
      "Items not explicitly mentioned",
      "Christmas / New Year surcharge",
    ],
    datesPrices: [
      "Gems of South India",
      "Price Validity OCT 2025 – MAR 2026",
      "Airfare: EUR 180 (additional)",
    ],
    notes: [
      "Blackout Period: Dec 23 – Jan 5 (not available)",
      "Hampi gets very hot March–May; best in Nov–Feb",
      "Weather Clause: Customer bears costs for natural disruptions",
      "Force Majeure: Company not liable for conditions beyond control",
    ],
    signatureExperiences: [],
    // Images: local Pexels + Wikimedia Commons (premium, free-license) — see SOURCES.md in the image folder
    heroImage: "/images/itineraries/gems-of-south-india/main-bg.jpg",
    overviewImage: "/images/itineraries/gems-of-south-india/overview.jpg",
    mapImage: "https://ik.imagekit.io/libertyindia/itineraries/south-india-tamil-nadu/map.svg",
    coordinates: ITINERARY_MAP_ROUTES["gems-of-south-india"],
  },

  // ==========================================================================
  // 10. SAFARI & HERITAGE TRAIL — 12 Days
  // Imported from itineraries/Safari & Heritage Trail.docx. No price provided
  // in source; using "Price on request". IMAGES: all containers (days, hero,
  // overview, signature, hotels) web-sourced from Pexels, stored locally — see
  // SOURCES.md in the image folder.
  // ==========================================================================
  {
    slug: "safari-and-heritage-trail",
    title: "Safari & Heritage Trail",
    subtitle: "Experience a perfect blend of culture, history, and adventure with visits to Delhi and Agra's timeless monuments and thrilling jungle safaris across Bandhavgarh, Kanha, and Pench.",
    categories: ["Wildlife", "Heritage", "Culture", "Adventure"],
    duration: "12 Days",
    durationDays: 12,
    startingPrice: "Price on request",
    startingPriceNote: "Contact for quote",
    route: "Delhi → Bandhavgarh → Kanha → Pench → Agra",
    bestTime: "October – March",
    overview: [
      "From the timeless streets of Delhi and the majestic beauty of the Taj Mahal in Agra to the deep forests of Bandhavgarh, Kanha, and Pench, this journey brings together India's history, culture, and wild heart.",
      "Walk through grand monuments, feel the thrill of tiger safaris in lush national parks, and soak in the peaceful rhythm of nature and heritage blending together. It's a journey full of stories, sights, and unforgettable moments.",
    ],
    summary: [
      "Visit Delhi's historic landmarks including India Gate, Qutub Minar, and Humayun's Tomb, showcasing centuries of rich heritage",
      "Witness the sunrise view of the Taj Mahal in Agra, a timeless symbol of love and Mughal architecture",
      "Embark on thrilling tiger safaris in Bandhavgarh National Park, known for one of the highest tiger densities in India",
    ],
    summaryRight: [
      "Explore the pristine forests of Kanha National Park, the inspiration behind Rudyard Kipling's The Jungle Book",
      "Experience Pench National Park's rich biodiversity, home to leopards, wild dogs, and diverse birdlife",
      "Immerse in scenic drives through Central India's countryside, connecting cultural landmarks with untouched wilderness",
    ],
    days: [
      { day: 1,  title: "Arrive Delhi",            description: "Upon arrival in Delhi, meet Liberty representative at the airport and transfer the hotel for an overnight stay.", overnight: "Delhi", image: "/images/itineraries/safari-and-heritage-trail/day-1.jpg" },
      { day: 2,  title: "Delhi",                   description: "Start the day with a morning visit to Old Delhi, including a bicycle rickshaw ride through the bustling streets and a visit to the famous spice market. In the afternoon, take a panoramic drive through Lutyens' Delhi, admiring colonial-era architecture. Dinner and overnight stay at the hotel.", overnight: "Delhi", image: "/images/itineraries/safari-and-heritage-trail/day-2.jpg" },
      { day: 3,  title: "Delhi",                   description: "Visit Humayun's Tomb, the serene Sunder Nursery, and the iconic Qutub Minar. Enjoy an optional visit to Nizamuddin Dargah or go shopping. The rest of the day is free for leisure. Dinner and overnight stay in Delhi.", overnight: "Delhi", image: "/images/itineraries/safari-and-heritage-trail/day-3.jpg" },
      { day: 4,  title: "Delhi → Bandhavgarh",     description: "After an early breakfast, fly to Jabalpur and from there drive to Bandhavgarh. Enjoy a relaxing evening at the hotel, followed by dinner and an overnight stay.", overnight: "Bandhavgarh", image: "/images/itineraries/safari-and-heritage-trail/day-4.jpg" },
      { day: 5,  title: "Bandhavgarh",             description: "Early morning and afternoon exclusive Jeep Safaris in Bandhavgarh. Relax, enjoy lunch & dinner and an overnight stay included.", overnight: "Bandhavgarh", image: "/images/itineraries/safari-and-heritage-trail/day-5.jpg" },
      { day: 6,  title: "Bandhavgarh → Kanha",     description: "Early Jeep safari in Bandhavgarh National Park, followed by breakfast at the hotel. Drive to Kanha with a packed lunch. Check-in at the hotel, enjoy dinner, and stay overnight.", overnight: "Kanha", image: "/images/itineraries/safari-and-heritage-trail/day-6.jpg" },
      { day: 7,  title: "Kanha",                   description: "Enjoy an early morning Jeep Safari in Kanha National Park, then return for breakfast and relax before lunch. Later, head out for an evening Jeep Safari, followed by dinner and an overnight stay at the hotel.", overnight: "Kanha", image: "/images/itineraries/safari-and-heritage-trail/day-7.jpg" },
      { day: 8,  title: "Kanha → Pench",           description: "Early morning Jeep Safari in Kanha, followed by transfer to Pench. Dinner & overnight stay.", overnight: "Pench", image: "/images/itineraries/safari-and-heritage-trail/day-8.jpg" },
      { day: 9,  title: "Pench",                   description: "Morning Jeep Safari in Pench National Park, return for breakfast, relax and enjoy lunch. Later, head out for an afternoon Jeep Safari in Pench. Dinner and overnight stay at Pench.", overnight: "Pench", image: "/images/itineraries/safari-and-heritage-trail/day-9.jpg" },
      { day: 10, title: "Pench → Delhi → Agra",    description: "After an early morning breakfast, transfer to Nagpur for flight to Delhi. Upon arrival in Delhi, transfer to Agra for the night. Overnight stay at the hotel.", overnight: "Agra", image: "/images/itineraries/safari-and-heritage-trail/day-10.jpg" },
      { day: 11, title: "Agra",                    description: "Begin with an early sunrise visit to the Taj Mahal. Return for breakfast. A morning visit to Itmad-UL Daulah's Tomb and Agra Fort. Overnight stay at the hotel.", overnight: "Agra", image: "/images/itineraries/safari-and-heritage-trail/day-11.jpg" },
      { day: 12, title: "Agra → Delhi",            description: "After breakfast, depart Agra and proceed to Delhi. Upon arrival, transfer to Delhi airport for your flight back home.", overnight: "—", image: "/images/itineraries/safari-and-heritage-trail/day-12.jpg" },
    ],
    inclusions: [
      "Accommodation on Twin/Double sharing room at the above-mentioned hotels or similar",
      "Daily breakfast at mentioned hotels. Bandhavgarh, Kanha and Pench include all meals",
      "01 Lunch at Dharampura Haveli at Delhi",
      "02 dinners at the hotel in Delhi",
      "01 Bicycle Rickshaw ride during Old Delhi tour",
      "03 Exclusive Jeep Safari at Bandhavgarh National Park",
      "03 Exclusive Jeep Safari at Kanha National Park",
      "02 Exclusive Jeep Safari at Pench National Park",
      "All transfers and sightseeing by AC Vehicle as per the program",
      "English Speaking local Guides for visits as per the program",
      "Entrance fees to the monuments as per the program",
      "GST (Goods & Services Tax) as applicable",
    ],
    exclusions: [
      "Domestic and international airfare",
      "Personal expenses (room heater, laundry, etc.)",
      "Medical expenses",
      "Expenses caused by factors beyond control (road blockage, accidents, landslides)",
      "Christmas / New Year season surcharge (23 Dec – 5 Jan)",
      "Anything not explicitly mentioned in inclusions",
    ],
    datesPrices: [
      "Safari & Heritage Trail",
      "Price Validity OCT 2026 – MAR 2027",
      "Price on request — contact our travel desk for a tailored quote",
    ],
    notes: [
      "Blackout Period: Dec 23 – Jan 5 (not available)",
      "Festival Premium: Extra charges during major festivals",
      "Weather Clause: Customer bears costs for natural disruptions",
      "Force Majeure: Company not liable for conditions beyond control",
      "Jeep safaris booked first-come-first-served; bookings open 120 days in advance",
      "National parks are closed for visitors in the afternoon every Wednesday",
    ],
    signatureExperiences: [
      // Images web-sourced from Pexels (premium stock), stored locally under /signature/. See SOURCES.md.
      { category: "Culture & History", title: "Art Walk in Delhi",                       image: "/images/itineraries/safari-and-heritage-trail/signature/art-walk.jpg" },
      { category: "Culture & History", title: "Walking tour of Moonlit Square by Night",  image: "/images/itineraries/safari-and-heritage-trail/signature/moonlit-square.jpg" },
      { category: "Culture & History", title: "Yoga at Sivananda Vedanta Centres",        image: "/images/itineraries/safari-and-heritage-trail/signature/yoga-sivananda.jpg" },
      { category: "Culture & History", title: "Cooking Workshop",                         image: "/images/itineraries/safari-and-heritage-trail/signature/cooking-workshop.jpg" },
      { category: "Culture & History", title: "Village walks",                            image: "/images/itineraries/safari-and-heritage-trail/signature/village-walks.jpg" },
      { category: "Culture & History", title: "Yoga by Taj",                              image: "/images/itineraries/safari-and-heritage-trail/signature/yoga-by-taj.jpg" },
    ],
    // IMAGES (2026-05-29): hero/overview + hotels web-sourced from Pexels (premium stock),
    // stored LOCALLY under /images/itineraries/safari-and-heritage-trail/. See SOURCES.md.
    // mapImage unused by the template. Swap to ImageKit + official hotel photos later.
    heroImage: "/images/itineraries/safari-and-heritage-trail/main-bg.jpg",
    overviewImage: "/images/itineraries/safari-and-heritage-trail/overview.jpg",
    mapImage: "https://ik.imagekit.io/libertyindia/itineraries/north-east/map.svg",
    coordinates: ITINERARY_MAP_ROUTES["safari-and-heritage-trail"],
    // Hotel images are REPRESENTATIVE premium stand-ins (exact properties not free-licensed) — see SOURCES.md.
    suggestedHotels: [
      { name: "The Claridges",            city: "Delhi",       image: "/images/itineraries/safari-and-heritage-trail/hotels/claridges-delhi.jpg" },
      { name: "Brij Sone Bagh",           city: "Bandhavgarh", image: "/images/itineraries/safari-and-heritage-trail/hotels/brij-bandhavgarh.jpg" },
      { name: "Outpost 12",               city: "Kanha",       image: "/images/itineraries/safari-and-heritage-trail/hotels/outpost-kanha.jpg" },
      { name: "ITC Mughal",               city: "Agra",        image: "/images/itineraries/safari-and-heritage-trail/hotels/itc-mughal-agra.jpg" },
    ],
  },

  // ==========================================================================
  // 11. INCREDIBLE NORTH EAST INDIA — 14 Days
  // NOTE: doc hero lists Bagdogra & Ravangla in route; Summary Strip omits them.
  // Using Summary Strip values for `route` field; days include all stops.
  // IMAGES: all sections web-sourced (Pexels; day-5 toy train from Commons), stored
  // locally under /images/itineraries/incredible-north-east-india/ — see SOURCES.md.
  // ==========================================================================
  {
    slug: "incredible-north-east-india",
    title: "Incredible North East India",
    subtitle: "Explore the charm of North East India as you travel through Kolkata, Darjeeling, Pelling, Ravangla, Gangtok, and Kalimpong surrounded by mountains, monasteries, and scenic beauty.",
    categories: ["Nature", "Culture", "Spiritual", "Adventure"],
    duration: "14 Days",
    durationDays: 14,
    startingPrice: "Price on request",
    startingPriceNote: "Contact for quote",
    route: "Kolkata → Bagdogra → Darjeeling → Pelling → Ravangla → Gangtok → Kalimpong → Bagdogra → Delhi",
    bestTime: "October – May",
    overview: [
      "Start your journey in Kolkata and travel through the scenic hills of Darjeeling, Pelling, Ravangla, Gangtok, and Kalimpong, enjoying fresh mountain air and beautiful Himalayan views.",
      "Discover peaceful monasteries, rolling tea gardens, and charming hill towns while experiencing the rich culture and natural beauty that make North East India truly special.",
    ],
    summary: [
      "Discover Kolkata's heritage charm with its colonial buildings, bustling streets, and cultural landmarks",
      "Enjoy the scenic toy train ride in Darjeeling through tea gardens and misty hills",
      "Watch the magical sunrise over Kanchenjunga from Tiger Hill",
      "Visit peaceful monasteries and enjoy the calm vibe of Gangtok and Ravangla",
    ],
    summaryRight: [
      "Take in stunning valley views and a relaxed atmosphere in Kalimpong",
      "Explore Pelling for close views of snow-capped Himalayan peaks and ancient monasteries",
      "Walk through lush green tea estates and meet warm local communities",
      "Travel through winding mountain roads surrounded by breathtaking Himalayan scenery",
    ],
    days: [
      { day: 1,  title: "Arrive in Kolkata",                  description: "On arrival in Kolkata, transfer to the hotel. (standard check-in time: 1400 hrs). Overnight in Kolkata.", overnight: "Kolkata", image: "/images/itineraries/incredible-north-east-india/day-1.jpg" },
      { day: 2,  title: "Exploring Kolkata",                  description: "After breakfast, sightseeing of Kolkata. Dalhousie Square (covers Raj Bhawan, St. Johns Church, Town Hall, Writer's Building, GPO & other colonial buildings) — the area around the Dalhousie Square provides one of the most interesting walks through eighteenth and nineteenth century history and architecture of Kolkata. It was here that the British first built a mud fort around 1700 and started their trading warehouses. Later, when the East India Company took over the administration of the region after 1757, their courts of justice and seat of governance and the churches for Sunday service were set up here. Flower Market — it can also be termed as Heritage Market. Beneath the east end of Howrah Bridge, Mullick Ghat Kolkata Flower Market is eastern India's largest flower market with hundreds of stalls and people sitting on the ground. Around 2,000 flower growers from the surrounding areas come to sell their flowers and garlands and during the wedding and festive season probably double that number. One can spend hours watching the hustle and the beautiful colours from the bridge. Kumartulli — this unique artisan village dates back 400 years, making it perhaps the oldest of its kind in the world. It is the lifeblood of Bengal's biggest festival and keeps the Puja fervor alive among Bengali communities in other countries. Howrah Bridge — popularly known as Rabindra Setu, Howrah Bridge in Kolkata spans over river Hooghly and is a marvellous engineering work by the British. The Howrah Bridge is enumerated amongst the busiest cantilever bridges in the world. It took nearly about 7 long years to construct; the cantilever bridge of Howrah was completed in 1943 and opened to traffic and public in the same year. College Street Book Market (Closed on Sunday & National Holidays) — Kolkata's are well-known for their passion for books and this area is a treasure for the book lovers of the city. You can find people every day spending hours browsing through the loads of new books or bargaining for buying a second-hand one. Some of Kolkata's most renowned academic institutions like Kolkata University, Presidency College, Kolkata Medical College and Sanskrit College are also located in this street. Indian Coffee House (Closed on Sunday & National Holidays) — also known as 'Albert Hall', this is the most favourite gathering place for the writers, intellectuals, artists and students for many decades. Casual chatting for hours about any issue is the most favourite social activity of any Bengali, and here in this large historical and legendary café, the entire day you can find hundreds of Kolkatans busy discussing their favourite issue over a cup of coffee. In the evening, enjoy Hooghly River Cruise. Overnight in Kolkata.", overnight: "Kolkata", image: "/images/itineraries/incredible-north-east-india/day-2.jpg" },
      { day: 3,  title: "Kolkata",                            description: "After breakfast, sightseeing of Kolkata. Dakshineswar Kali Temple — famous for its association with Ramakrishna who achieved spiritual vision here. Rani Rashmoni built this temple in 1847. The 12-spired temple with its enormous courtyard is surrounded by 12 other temples dedicated to Lord Shiva. It is a world-famous place for pilgrimage. It was here the famous religious thinker Rama Krishna Paramhansa achieved his spiritual vision and preached the unity of all religions. Victoria Memorial (closed on Mondays and National Holidays) — one of India's most beautiful monuments built between 1906 and 1921 on the lines of white marble. The memorial was the inspiration of Lord Curzon, who in 1901 felt that his lately departed Queen Empress required a suitable monument to her memory. It houses paintings, manuscripts, and other objects of historic value in its Museum and Art Gallery. St. Paul's Cathedral — measures 71m in length, 24m in width, the spire rising 60m high. The interior has exquisite scriptural scenes. Above these are the two Florentine frescos. In the centre of the eastern sector is the magnificent altar piece. The massive gold-gilt plate presented by Queen Victoria to Bishop Wilson, and the western windows, are of special interest. Indian Museum (Closed on Monday & National Holidays) — one of the oldest museums in Asia, the Indian Museum was founded in 1814. One needs an entire day, or more, to fully enjoy the fossils, coins, stones, Gandhara art, meteors and much more that go to make up this museum. There is a 4,000-year-old mummy here as well. Also on display is an urn said to contain the Buddha's ashes. Mother Teresa House (Closed on Thursdays & National Holidays) — founded the Missionaries of Charity, a Roman Catholic religious congregation, which in 2012 consisted of over 4,500 sisters and is active in 133 countries. They run hospices and homes for people with HIV/AIDS, leprosy and tuberculosis; soup kitchens; children's and family counselling programs; orphanages; and schools. Overnight in Kolkata.", overnight: "Kolkata", image: "/images/itineraries/incredible-north-east-india/day-3.jpg" },
      { day: 4,  title: "Kolkata → Bagdogra → Darjeeling",    description: "After breakfast, transfer to airport for flight to Bagdogra. On arrival in Bagdogra, drive to Darjeeling (03 hrs drive). Darjeeling, standing high in the Himalayas at an altitude of 2134m, 'Dorje Ling' or place of the Thunderbolt, offers breath-taking views of snow-capped mountain peaks, with the Kanchendzonga rising higher than all the others. Often referred to as the 'Queen of the Hills', it remains just as alluring with its tiny waterfalls, little villages and a narrow-gauge railway track. Surrounded by world-famous tea gardens and snow-capped mountains, Darjeeling remains one of the most exotic destinations. Graeme Westlake in his book 'An Introduction to Hill Stations of India' refers to Darjeeling as having 'A view scarcely unrivalled on Earth'. Overnight in Darjeeling.", overnight: "Darjeeling", image: "/images/itineraries/incredible-north-east-india/day-4.jpg" },
      { day: 5,  title: "Darjeeling",                         description: "Early morning visit Tiger Hill for sunrise and back. Tiger Hill, located 13 kms from Darjeeling, is where one can see beautiful sunrise and the Himalayan Range including Kanchandzonga, Mount Everest etc. One can see the horizon changing colours just before sunrise and then the entire Himalayan range turn golden. It is truly a majestic sight. Breakfast at the hotel and enjoy toy train ride up to Ghoom, then visit Ghoom Monastery. Toy Train — the spectacular landscape unfolds as the 2-foot gauge Darjeeling Himalayan Railway, opened in 1881, labours at about 10 mph criss-crossing the road. It has tiny 4-wheel locomotives (some over 100 years old) like living legends. One can experience the sound, smell and romance of a bygone era. DHR is a work of genius and technological achievement of 1881. It has social and cultural importance. It is beautiful and has outstanding universal appeal. Based on its unique features, it is of lasting significance to mankind. Ghoom Monastery — the oldest monastery in the area, built in 1875, where one can see the image of Mythey Buddha 15 ft. in height on the way back from Tiger Hill. Tibetan Self-Help Centre or Refugee Centre (Closed on Sundays) — this institute is run by Tibetan Refugees to preserve their handicrafts, and one can see the making of Tibetan Carpets, Leather work, Paintings and Wooden work etc. Overnight in Darjeeling.", overnight: "Darjeeling", image: "/images/itineraries/incredible-north-east-india/day-5.jpg" },
      { day: 6,  title: "Darjeeling",                         description: "After breakfast, proceed for city tour. Himalayan Mountaineering Institute / Padmaja Naidu Himalayan Zoological Park (Closed on Thursdays) — the Himalayan Mountaineering Institute was started in Darjeeling when Tenzing Norgay climbed Everest, to give training to learn mountaineering and other adventure sports related to mountaineering. In that Institute one can see equipment used by Mr. Tenzing Norgay and the Everest Museum having complete details on Everest attached to the institute. One can visit Himalayan Zoological Park where one can see Himalayan animals like Snow Leopard, Tibetan Wolf, Tibetan Yak, Himalayan Black Bear and several varieties of birds. Japanese Temple & Peace Pagoda — also known as Nipponzan Myohoji Buddhist Temple, the shrine was built in 1972 and is located 10 minutes away from the Darjeeling town centre, on the hill of Jalapahar. Showcasing classic Japanese style of architecture, this resplendent white building offers visitors a serene and quiet sanctum where they can meditate and seek inner peace. Evening is free to explore Mall Road. Overnight in Darjeeling.", overnight: "Darjeeling", image: "/images/itineraries/incredible-north-east-india/day-6.jpg" },
      { day: 7,  title: "Darjeeling → Pelling",               description: "Breakfast at the hotel and drive to Pelling by shorter route. Pelling is a small town situated in the state of Sikkim in the West Sikkim region. The town is a laid-back place, and it attracts travellers from different parts of the country. Pelling is located near the foothills of Kanchenjunga and one can witness an outstanding view of the mountain from here. There are numerous scenic spots that one can visit in the area. The main attractions in the place are the monasteries that dot the countryside. Afternoon walk up to Pemayangtse Monastery — from Pelling and standing at 2085m, 'The Perfect Sublime Lotus', perched on a wooded hilltop, commands the most sublime view of the Kanchendzonga. Built during the late 17th century, it is one of the oldest and most important monasteries of the Nyingmapa order of Buddhism in Sikkim. To the present day, it is only the monks of this monastery who enjoy the title of 'Tasang' or pure monks. The importance of this monastery grew with time and reached its peak when only monks from this monastery could anoint the reigning sovereign of the land with holy water. Pemayangtse monastery follows the Mindroling tradition besides holding the lineage of Lhatsun Chenpo. Mindroling monastery was founded by Minling Terchen Gyurme Dorje whose famous daughter Jetsun Migyur Paldon lived near Pemayangtse and taught there during her exile. Her stone throne is still to be seen in this monastery, which has 108 monks. The main attraction of the monastery is the wooden replica of Zangdog Palri — the celestial abode of Guru Padmasambhava built by Serdup Lhundrup Dorje Rinpoche in 1971. The annual chaam (monk dance) is held here on the 28th and 29th day of the 12th month of the Tibetan lunar calendar. Overnight in Pelling.", overnight: "Pelling", image: "/images/itineraries/incredible-north-east-india/day-7.jpg" },
      { day: 8,  title: "Pelling",                            description: "After breakfast, walk up to Sangachoeling Monastery — located at the top of a ridge in the town of Pelling, Sikkim. Sangachoeling Monastery was established in the 17th century by Lama Gyalwa Lhatsun Chempo. The literal meaning of the word Sanga Choeling is 'Idea of Guhya Mantra Teachings' that relates to the faith of Buddhism. Also spelt as Sange Choeling Monastery, this is one of the oldest monasteries in Northeastern Sikkim. To reach this place, one must walk for at least 40 minutes through the forest on a steep hill slope, but the result is worth it. Stepping inside the Sangachoeling Monastery, you notice various ancient wall paintings, statues, unique clay structures and scriptures that date back to the 17th century. They are extremely beautiful and well-preserved. From Sangachoeling Monastery one also gets an opportunity to witness a spectacular view of the snow-clad mountains and lush greenery around it, providing a feeling of calmness. The fact that the building was restored to its former beauty after catching fire has become the major highlight of the monastery. Due to this reason, people come from nook and corner of the world to visit the prestigious Sangachoeling Monastery building to have a close look at the ancient artefacts. Later, visit Chenrezig Statue and Khecheopalri Lake. The Chenrezig Statue is one of the world's tallest statues of Buddha which is a manifestation of Buddha's compassion. It is located about 1.7 km away from Pelling skywalk and stands at a height of a whopping 135 feet. The statue is a major tourist hub and one of great cultural significance amongst Buddhists, who visit the site seeking Buddha's blessings. It was consecrated by the Dalai Lama himself and recently unveiled by Pawan Kumar Chamling, the chief minister of Sikkim. The statue can be reached via stairs and once atop, one can feast their eyes on the scenic views of the valley. The meditative chants of the monks, the bustling skywalk and the serene weather makes for a blissful experience. Khecheopalri Lake is a holy lake for Buddhists in West Sikkim. Khecheopalri is also considered a wish-fulfilling lake and has thousands of non-Buddhist believers who pray here. The real name of the lake is Sho Dzo Sho, meaning 'Oh Lady, Sit Here', but is commonly known as Khachoedpaldri Lake because it sits on the lap of Khachoedpaldri, a very sacred hill. The origin of the lake as narrated in the sacred scriptures of Sikkimese Buddhism starts after the Nepali invasion of the medieval kingdom in the 1780s. Overnight in Pelling.", overnight: "Pelling", image: "/images/itineraries/incredible-north-east-india/day-8.jpg" },
      { day: 9,  title: "Pelling → Ravangla → Gangtok",       description: "After breakfast, drive to Gangtok via Buddha Park at Ravangla. The Buddha Park of Ravangla, also known as Tathagata Tsal, is situated near Rabong (Ravangla) in South Sikkim district, Sikkim, India. It was constructed between 2006 and 2013 and features a 130-foot-high statue of the Buddha as its centerpiece. The site was chosen within the larger religious complex of the Rabong Gompa (Monastery), itself a centuries-old place of pilgrimage. Also nearby is Ralang Monastery, a key monastery in Tibetan Buddhism. The statue was consecrated on 25 March 2013 by the 14th Dalai Lama and became a stop on the 'Himalayan Buddhist Circuit'. The statue of the Buddha marks the occasion of the 2550th birth anniversary of Gautama Buddha. This statue was built and installed in the place through the joint efforts of the Sikkim government and its people. The Buddhist circuit of this park was built here under a state government project, for boosting pilgrimage and tourism in the region. Gangtok, at an altitude of 1750m, became the state capital in the mid-19th century and has undergone rapid development since then. The downtown area is dominated by huge government buildings decorated with traditional Buddhist symbols. Gangtok is also a testing ground for people traveling to North Sikkim. Surrounded by monasteries and orchids, Gangtok is truly a traveller's delight. The rest of the day is at leisure. Overnight in Gangtok.", overnight: "Gangtok", image: "/images/itineraries/incredible-north-east-india/day-9.jpg" },
      { day: 10, title: "Gangtok",                            description: "After breakfast, sightseeing in Gangtok. Rumtek Monastery — the awe-inspiring Rumtek Monastery, the world Dharma Chakra Centre and the seat of His Holiness, the Gyalwa Karmapa, who is the head of the Kagyupa order of Tibetan Buddhism. Behind the main monastery is the lavishly decorated Karmae Nalanda Institute of Buddhist Studies, which attracts students from the world over. Opposite the entrance to the Institute is a small hall featuring a beautiful jewel-studded Chorten, the Golden Stupa, which contains the ashes and remains of His Holiness the XVI Gyalwa Karmapa. According to legend, it is believed that after years of meditation, the first Karmapa was said to have been visited by ten thousand fairies who came to congratulate him, each of whom offered a strand of her hair as a gift. These were said to have been woven into a black hat, which was passed down and is still at the Rumtek Monastery today. It is said that unless held on to by the wearer (who of course, cannot be anyone else but the Karmapa) or kept in a box, the hat would fly away. Do Drul Chorten — built to commemorate the victory of good over evil, and the Jhang Chub Chorten, built in memory of Thrushlike Rinpoche, an ardent devotee, a great spiritualist and interpreter of Buddhism. Near the Chorten are housed two giant statues of Lord Buddha and Guru Padmasambhava, also known as Guru Rimpoche, the patron saint of Sikkim. Namgyal Institute of Tibetology — amidst a serene surrounding of oak, birch and ash lies this unique organization established in 1958. Built in traditional style, the Namgyal Institute of Tibetology promotes research in Mahayana Buddhism and the language and tradition of Tibet. It has one of the world's largest collections of rare books and manuscripts on Mahayana Buddhism. The Institute also has a retail outlet where related books and commercially produced religious art and craft of Tibet can be bought. The Enchey Monastery — perched on a ridge above Gangtok, nestled within lush woods with a spectacular view of Gangtok town. Built in 1910 on the site of the hermitage of the great tantric saint Lama Drutob Karpo, who was renowned for his powers of levitation, this monastery houses the monks of the Nyingmapa Order of Tibetan Buddhism. Directorate of Handloom and Handicrafts — set up to promote traditional Sikkimese art and handicrafts. Exquisitely carved wooden friezes, intricate bamboo work, along with beautiful hand-woven carpets and handlooms are on exhibit here. Visitors can not only purchase these items here but also see the artisans at work. Among others, a favourite item here is the choktse, a wooden table with carved panels that can be folded into a portable pack. Overnight in Gangtok.", overnight: "Gangtok", image: "/images/itineraries/incredible-north-east-india/day-10.jpg" },
      { day: 11, title: "Gangtok → Kalimpong",                description: "After breakfast at the hotel, we will drive forward to Kalimpong, located at an altitude of 1250m. Kalimpong's location is ideal for a pleasant, relaxed getaway. Its clement weather has made Kalimpong's orchids and gladiole well-renowned. Up to the early 1700s, the Kalimpong area was part of the Sikkim raja's domain. In the early 18th century, the Bhutan king also took it over. In 1865, after the Anglo-Bhutan War, it was annexed to Darjeeling. Scottish Missionaries came here in the late 1800s. The town thrived as a wool trading centre with Tibet till the 1950s. Today it's a quiet hill resort and a haven for retired people. Afternoon visit: Zang Dog Palri Fo-Brang Monastery — a new monastery located in Durpin Dara; from here one can get an exclusive panoramic view of the town and surroundings. The prayer room inside the monastery is adorned with wall paintings and there is a rare three-dimensional mandala upstairs. Flower Nurseries — the climate of Kalimpong is ideal for the cultivation of flowers and plants. Kalimpong is famous for its nurseries which export exotic flowers like Amaryllis lilies, Anthuriums, Roses, Gerberas, Dahlias, Gladiolias as well as Orchids and Cacti. Tharpa Choling Monastery — at Tirpai hill on route to Dr. Graham's Home, belongs to the Yellow Hat sect of Lamas to which the present Dalai Lama belongs. Thongsa Gumpa — this monastery is of Bhutanese origin and built around 1692. It is the oldest in Kalimpong. The original structure was destroyed in the inter-clan wars before the British arrived. Overnight in Kalimpong.", overnight: "Kalimpong", image: "/images/itineraries/incredible-north-east-india/day-11.jpg" },
      { day: 12, title: "Kalimpong → Bagdogra → Delhi",       description: "In time, transfer from Kalimpong to Bagdogra airport for flight to Delhi. On arrival in Delhi, transfer to your hotel. Overnight in Delhi.", overnight: "Delhi", image: "/images/itineraries/incredible-north-east-india/day-12.jpg" },
      { day: 13, title: "Delhi",                              description: "Post breakfast, proceed for our unique yet fascinating experience of Old Delhi. Drive past Red Fort (Closed on Mondays) — Shah Jehan's elegant citadel in red sandstone, the Jama Masjid — India's largest mosque. Enjoy Cycle Rickshaw Ride in the narrow crowded lanes of Old Delhi. The thrill of being driven through the narrow winding lanes is a memorable experience. Explore Chandni Chowk and visit Digambar Jain Temple. Later, proceed to the new capital designed by Sir Edward Lutyens. Drive past the Presidential Palace, the Rashtrapati Bhawan and the secretariat buildings — the center of all government activity — and down the main avenue, the impressive Rajpath, to the World War I memorial arch, the India Gate, the High Court Building, and the Old Fort. Continue to visit Humayun's Tomb — this magnificent garden tomb is the first substantial example of Mughal architecture in India. It was built in 1565 A.D., nine years after the death of Humayun, by his senior widow Bega Begam. Visit Qutab Minar, 72 meters high, and the ruins of Quwat-ul-Eslam (Light of Islam) Mosque. See Delhi's most curious antique, the un-corroded Iron Pillar, which dates to the 4th century AD. Overnight in Delhi.", overnight: "Delhi", image: "/images/itineraries/incredible-north-east-india/day-13.jpg" },
      { day: 14, title: "Delhi Departure",                    description: "In time transfer to international airport for onward flight and tour terminates.", overnight: "—", image: "/images/itineraries/incredible-north-east-india/day-14.jpg" },
    ],
    inclusions: [
      "Accommodation in 01 Double Room at the above-mentioned hotels or similar",
      "Meals as mentioned above",
      "All transfers and sightseeing by AC Toyota Crysta Car as per the program",
      "Prevailing Monument Entrance Fees",
      "Services of Accompanying English-Speaking Guide from Bagdogra to Bagdogra + Local Guides in Kolkata & Delhi",
      "Private Hooghly River Cruise in Kolkata",
      "Toy Train Ride in Darjeeling",
      "Cycle Rickshaw Ride in Old Delhi",
      "Wi-fi access in the vehicle during traveling",
      "Unlimited drinking bottled water in the vehicle during traveling",
      "GST (Goods & Services Tax) as applicable",
    ],
    exclusions: [
      "Any domestic / international airfare",
      "Personal expenses (tips, laundry, beverages, telephone calls)",
      "Expenses caused by factors beyond control (flight cancellation, roadblocks, vehicle malfunction)",
      "Medical or evacuation insurance",
      "Travel insurance",
    ],
    datesPrices: [
      "Incredible North East India",
      "Price Validity OCT 2026 – MAY 2027",
      "Price on request — contact our travel desk for a tailored quote",
    ],
    notes: [
      "Blackout Period: Dec 23 – Jan 5 (not available)",
      "Festival Premium: Extra charges during major festivals",
      "Weather Clause: Customer bears costs for natural disruptions",
      "Force Majeure: Company not liable for conditions beyond control",
    ],
    signatureExperiences: [
      { category: "Culture & History", title: "Yoga Session at Sivananda Yoga Centre, Delhi", image: "/images/itineraries/incredible-north-east-india/signature/yoga.jpg" },
      { category: "Culture & History", title: "Old Delhi Food & Heritage Walk",               image: "/images/itineraries/incredible-north-east-india/signature/old-delhi-food.jpg" },
      { category: "Culture & History", title: "Street Art Tour in Delhi Art District",        image: "/images/itineraries/incredible-north-east-india/signature/street-art.jpg" },
    ],
    // IMAGES (2026-05-29): hero/overview + hotels web-sourced from Pexels (premium stock),
    // stored LOCALLY under /images/itineraries/incredible-north-east-india/. See SOURCES.md.
    // mapImage unused by the template. Swap to ImageKit + official hotel photos later.
    heroImage: "/images/itineraries/incredible-north-east-india/main-bg.jpg",
    overviewImage: "/images/itineraries/incredible-north-east-india/overview.jpg",
    mapImage: "https://ik.imagekit.io/libertyindia/itineraries/north-east/map.svg",
    coordinates: ITINERARY_MAP_ROUTES["incredible-north-east-india"],
    // Hotel images are REPRESENTATIVE premium stand-ins (exact properties not free-licensed) — see SOURCES.md.
    suggestedHotels: [
      { name: "Taj Raaj Kutir",        city: "Kolkata",    image: "/images/itineraries/incredible-north-east-india/hotels/taj-raaj-kutir.jpg" },
      { name: "The Elgin Darjeeling",  city: "Darjeeling", image: "/images/itineraries/incredible-north-east-india/hotels/elgin-darjeeling.jpg" },
      { name: "Elgin Nor-khill",       city: "Gangtok",    image: "/images/itineraries/incredible-north-east-india/hotels/elgin-norkhill.jpg" },
      { name: "The Claridges",         city: "Delhi",      image: "/images/itineraries/incredible-north-east-india/hotels/claridges-delhi.jpg" },
    ],
  },

  // ==========================================================================
  // 12. GOLDEN TRIANGLE WITH RANTHAMBORE — 8 Days
  // Distinct from existing `taj-and-tigers` — same circuit, different source
  // doc. IMAGES: all sections web-sourced (Pexels), stored locally — see SOURCES.md.
  // ==========================================================================
  {
    slug: "golden-triangle-with-ranthambore",
    title: "Golden Triangle With Ranthambore",
    subtitle: "Experience India's Golden Triangle with wildlife adventure: explore Delhi's heritage, Agra's Taj Mahal, Jaipur's royal charm and Ranthambore's thrilling tiger safaris and natural beauty.",
    categories: ["Heritage", "Culture", "Architecture", "Wildlife"],
    duration: "8 Days",
    durationDays: 8,
    startingPrice: "Price on request",
    startingPriceNote: "Contact for quote",
    route: "Delhi → Agra → Jaipur → Ranthambore → Delhi",
    bestTime: "October – March",
    overview: [
      "This journey offers a perfect mix of India's rich history, colourful culture, stunning architecture, and exciting wildlife adventures — creating memories that last a lifetime.",
      "Stroll through the historic lanes of Delhi, admire the breathtaking beauty of the Taj Mahal in Agra, experience the royal charm of Jaipur, and head into the wild forests of Ranthambore for an unforgettable tiger safari.",
    ],
    summary: [
      "Be part of a Heritage walk through Old Delhi, visiting bustling bazaars, Jama Masjid, and Raj Ghat",
      "Explore New Delhi's iconic landmarks including India Gate, Humayun's Tomb, and Qutub Minar",
      "Sunrise visit to the Taj Mahal and tour of the magnificent Agra Fort",
      "Scenic drive through Rajasthan's countryside en-route to the Pink City of Jaipur",
    ],
    summaryRight: [
      "Guided tour of Amber Fort, City Palace, Hawa Mahal, and Jantar Mantar in Jaipur",
      "Experience Jaipur's vibrant bazaars, traditional crafts, and authentic Rajasthani cuisine",
      "Morning & evening jeep safaris in Ranthambore National Park, home to majestic Bengal tigers",
      "Witness the perfect blend of Mughal grandeur, Rajput royalty, and India's rich wildlife heritage",
    ],
    days: [
      { day: 1, title: "Arrive Delhi",                   description: "On arrival at Delhi International Airport, you'll meet our representative who will assist you and further accompany you to your hotel. Overnight in Delhi.", overnight: "Delhi", image: "/images/itineraries/golden-triangle-with-ranthambore/day-1.jpg" },
      { day: 2, title: "Exploring Delhi",                description: "Post breakfast, proceed for our unique yet fascinating experience of Old Delhi. Drive past Red Fort (Closed on Mondays) — Shah Jehan's elegant citadel in red sandstone, the Jama Masjid — India's largest mosque. Enjoy Cycle Rickshaw Ride in the narrow crowded lanes of Old Delhi. The thrill of being driven through the narrow, winding lanes is a memorable experience. Explore Chandni Chowk and visit Digambar Jain Temple. Later, proceed to the new capital designed by Sir Edward Lutyens. Drive past the Presidential Palace, the Rashtrapati Bhawan and the secretariat buildings — the center of all government activity — and down the main avenue, the impressive Rajpath, to the World War I memorial arch, the India Gate, the High Court Building, and the Old Fort. Continue to visit Humayun's Tomb, this magnificent garden tomb is the first substantial example of Mughal architecture in India. It was built in 1565 A.D., nine years after the death of Humayun, by his senior widow Bega Begam. Visit Qutab Minar, 72 meters high, and the ruins of Quwat-ul-Eslam (Light of Islam) Mosque. See Delhi's most curious antique, the un-corroded Iron Pillar, which dates to the 4th century AD. Overnight in Delhi.", overnight: "Delhi", image: "/images/itineraries/golden-triangle-with-ranthambore/day-2.jpg" },
      { day: 3, title: "Delhi → Agra",                   description: "After breakfast, depart for Agra by surface and transfer to the hotel. Afterwards, visit the Agra Fort — built 16th century AD, and added upon by 3 generations of Mughal emperors, it is a synthesis of military fortifications with delicate interior details. The Mughal Emperor Shah Jahan was imprisoned by his son here. Later, visit Itmad-ud-Daulla Tomb, often referred to as the 'Baby Taj Mahal' — the tomb of Itimad-ud-daulah is a Mughal mausoleum and often regarded as a copy of the Taj Mahal. This is the first tomb in India made entirely of marble. The tomb was commissioned by Nur Jahan, the wife of Jahangir, for her father Mir Gheyas Beg (later known as Itimad-ud-daulah), who was a minister in the court of Shah Jahan. Overnight in Agra.", overnight: "Agra", image: "/images/itineraries/golden-triangle-with-ranthambore/day-3.jpg" },
      { day: 4, title: "Agra → Fatehpur Sikri → Jaipur", description: "Early morning, visit the incomparable Taj Mahal at Sunrise (Closed on Fridays). Experience the sublimity of the Taj Mahal — a varying kaleidoscope of solitude, colour and mood. A tribute from a great emperor to the memory of his beloved wife, it was 22 years in the making and is a cerebral experience that defies description. Widely regarded as the earthly replica of paradise, Taj Mahal is likened to 'a vision, a dream, a poem and a wonder'. Breakfast at the hotel. Post breakfast, depart for Jaipur enroute visiting Fatehpur Sikri — an exquisite city built by Akbar the Great in 1569, in red sandstone, with its forts, palaces and mosques, and abandoned after its creation due to political reasons. Continue to Jaipur and check-in at the hotel. Rest of the day is at leisure. Overnight in Jaipur.", overnight: "Jaipur", image: "/images/itineraries/golden-triangle-with-ranthambore/day-4.jpg" },
      { day: 5, title: "Jaipur",                         description: "After breakfast, proceed on a guided excursion to Amber Fort — originally the ancient capital of the Kachawahas clan from 1037. The ancient town of Amber, 12km from Jaipur, is dotted with ancient temples, Havelis, and step wells. High above the town and surrounded with defensive fortification walls sits the impressive Amber Palace. Built by Raja Man Singh in the early 17th century, it houses mighty gates, temples, huge ornate halls, palaces, pavilions, and gardens. Amber Palace is a perfect blend of Hindu and Muslim architecture and once at the top the Palace affords excellent views of the surrounding countryside and town below. The 10-minute walk through a series of five defensive gates will bring you to the Suraj Pol (Sun Gate), the main entry to the Palace. Later, visit Panna Meena Step Well — the eight-storey Step well was built in the 16th century as a sort of community gathering area, a place where people could come for water, a swim, a chat with a neighbour or relax. The criss-cross of stairs, the octagonal gazebos, and the recessed doorways — this baoli is fun to walk around and photograph. According to the residents of the place, it is impossible for a person to use the same stairs to get down and go upstairs. It is a big mystery about the place and all the tourists visiting here try to do this. In the afternoon, return to the town to do a tour of the city. Visit the City Palace — the former royal residence — and the Jantar Mantar, a stone astrological and astronomical observatory built by Maharaja Jai Singh in the 18th century. Photo stop at the Hawa Mahal, known popularly as the Palace of Winds. Take the opportunity also to wander through the traditional markets. Overnight in Jaipur.", overnight: "Jaipur", image: "/images/itineraries/golden-triangle-with-ranthambore/day-5.jpg" },
      { day: 6, title: "Jaipur → Ranthambore",           description: "After breakfast, depart to Ranthambhore by surface and check-in at the hotel. Ranthambhore National Park is one of the biggest and most renowned national parks in Northern India. Being considered as one of the famous and former hunting grounds of the Maharajas of Jaipur, today the Ranthambhore National Park terrain is a major wildlife tourist attraction spot that has pulled the attention of many wildlife photographers and lovers. Overnight in Ranthambore.", overnight: "Ranthambore", image: "/images/itineraries/golden-triangle-with-ranthambore/day-6.jpg" },
      { day: 7, title: "Ranthambore",                    description: "Early Morning & Afternoon Private Jeep Safari with English Speaking Naturalist at Ranthambhore National Park. Overnight in Ranthambore.", overnight: "Ranthambore", image: "/images/itineraries/golden-triangle-with-ranthambore/day-7.jpg" },
      { day: 8, title: "Ranthambore → Delhi",            description: "After breakfast, depart for Jaipur by surface. Reach Delhi and transfer to international airport for an onward flight and tour terminates.", overnight: "—", image: "/images/itineraries/golden-triangle-with-ranthambore/day-8.jpg" },
    ],
    inclusions: [
      "Accommodation in 01 Double Room at the above-mentioned hotels or similar",
      "Meals as mentioned above",
      "All transfers and sightseeing by AC Toyota Crysta Car as per the program",
      "Prevailing Monument Entrance Fees",
      "Services of Local English / French Speaking Guide on sightseeing tours (different guides in each city)",
      "Cycle Rickshaw Ride in Old Delhi",
      "Jeep Ride at Amber Fort in Jaipur",
      "02 Private Jeep Safaris at Ranthambhore National Park",
      "Wi-fi access in the vehicle during traveling",
      "Unlimited drinking bottled water in the vehicle during traveling",
      "GST (Goods & Services Tax) as applicable",
    ],
    exclusions: [
      "Any domestic / international airfare",
      "Personal expenses (tips, laundry, beverages, telephone calls)",
      "Expenses caused by factors beyond control (flight cancellation, roadblocks, vehicle malfunction)",
      "Medical or evacuation insurance",
      "Travel insurance",
    ],
    datesPrices: [
      "Golden Triangle With Ranthambore",
      "Price Validity OCT 2025 – MAR 2026",
      "Price on request — contact our travel desk for a tailored quote",
    ],
    notes: [
      "Blackout Period: Dec 23 – Jan 5 (not available)",
      "Festival Premium: Extra charges during major festivals",
      "Weather Clause: Customer bears costs for natural disruptions",
      "Force Majeure: Company not liable for conditions beyond control",
      "Ranthambore Jeep Safari bookings open 120 days in advance, first-come-first-served",
    ],
    signatureExperiences: [
      { category: "Culture & History", title: "Yoga Session at Sivananda Yoga Centre, Delhi", image: "/images/itineraries/golden-triangle-with-ranthambore/signature/yoga.jpg" },
      { category: "Culture & History", title: "Old Delhi Food & Heritage Walk", image: "/images/itineraries/golden-triangle-with-ranthambore/signature/old-delhi-food.jpg" },
      { category: "Culture & History", title: "Street Art Tour in Delhi Art District", image: "/images/itineraries/golden-triangle-with-ranthambore/signature/street-art.jpg" },
      { category: "Culture & History", title: "Food Walk in Agra", image: "/images/itineraries/golden-triangle-with-ranthambore/signature/agra-food.jpg" },
      { category: "Culture & History", title: "Heritage Walk in Agra", image: "/images/itineraries/golden-triangle-with-ranthambore/signature/agra-heritage.jpg" },
      { category: "Culture & History", title: "Agra Handicraft Walk", image: "/images/itineraries/golden-triangle-with-ranthambore/signature/agra-handicraft.jpg" },
      { category: "Culture & History", title: "Cooking Demonstration followed by lunch/dinner in Jaipur", image: "/images/itineraries/golden-triangle-with-ranthambore/signature/jaipur-cooking.jpg" },
      { category: "Adventure",         title: "Rhythm with Elephants at Dera Amer in Jaipur", image: "/images/itineraries/golden-triangle-with-ranthambore/signature/elephants.jpg" },
      { category: "Adventure",         title: "Pedal to Heritage (morning cycling tour) in Jaipur", image: "/images/itineraries/golden-triangle-with-ranthambore/signature/cycling.jpg" },
    ],
    // IMAGES (2026-05-29): all sections web-sourced from Pexels (premium stock), stored locally
    // under /images/itineraries/golden-triangle-with-ranthambore/. See SOURCES.md. mapImage unused.
    heroImage: "/images/itineraries/golden-triangle-with-ranthambore/main-bg.jpg",
    overviewImage: "/images/itineraries/golden-triangle-with-ranthambore/overview.jpg",
    mapImage: "https://ik.imagekit.io/libertyindia/itineraries/north-east/map.svg",
    coordinates: ITINERARY_MAP_ROUTES["golden-triangle-with-ranthambore"],
    // Hotel images are REPRESENTATIVE premium stand-ins (exact properties not free-licensed) — see SOURCES.md.
    suggestedHotels: [
      { name: "The Claridges",     city: "Delhi",       image: "/images/itineraries/golden-triangle-with-ranthambore/hotels/claridges-delhi.jpg" },
      { name: "ITC Mughal",        city: "Agra",        image: "/images/itineraries/golden-triangle-with-ranthambore/hotels/itc-mughal-agra.jpg" },
      { name: "Samode Haveli",     city: "Jaipur",      image: "/images/itineraries/golden-triangle-with-ranthambore/hotels/samode-haveli.jpg" },
      { name: "TUTC Sawai Shivir", city: "Ranthambore", image: "/images/itineraries/golden-triangle-with-ranthambore/hotels/tutc-sawai-shivir.jpg" },
    ],
  },

  // ==========================================================================
  // 13. ENCHANTING CENTRAL INDIA — 12 Days
  // NOTE: doc Summary Strip route omits Mandu but day-by-day includes a Mandu
  // excursion from Maheshwar on Day 8. Faithful to day-by-day.
  // Hero/overview placeholders from existing vibrant-gujarat-central-india.
  // ==========================================================================
  {
    slug: "enchanting-central-india",
    title: "Enchanting Central India",
    subtitle: "Experience the diverse charm of India as you journey from Mumbai to Aurangabad's ancient caves, Burhanpur's forgotten Mughal heritage, the peaceful ghats of Maheshwar, the romantic ruins of Mandu, the spiritual aura of Ujjain, and the cultural heart of Bhopal.",
    categories: ["Heritage", "Culture", "Spiritual", "Architecture"],
    duration: "12 Days",
    durationDays: 12,
    startingPrice: "Price on request",
    startingPriceNote: "Contact for quote",
    route: "Mumbai → Aurangabad → Burhanpur → Maheshwar → Ujjain → Bhopal → Mumbai",
    bestTime: "October – March",
    overview: [
      "From Mumbai's vibrant city life to Aurangabad's ancient caves and Burhanpur's forgotten Mughal heritage, this journey reveals India's fascinating blend of history, culture, architecture, and timeless traditions.",
      "Explore the riverside beauty of Maheshwar, the romantic ruins of Mandu, the spiritual energy of Ujjain, and the cultural charm of Bhopal on a memorable journey through Central India.",
    ],
    summary: [
      "Soak in the energy of Mumbai as you explore its lively streets, colonial landmarks, and seaside charm",
      "Step back in time at the magnificent Ajanta & Ellora Caves, famous for their ancient rock-cut art and architecture",
      "Uncover the lesser-known Mughal history of Burhanpur through its forts, mosques, and royal monuments",
      "Enjoy peaceful moments by the Narmada River while exploring the beautiful ghats and temples of Maheshwar",
    ],
    summaryRight: [
      "Wander through the romantic ruins and grand palaces of Mandu, surrounded by stunning landscapes",
      "Experience the spiritual heartbeat of Ujjain with visits to sacred temples and riverside ceremonies",
      "Discover the cultural soul of Bhopal through its lakes, museums, vibrant bazaars, and historic old city charm",
    ],
    days: [
      { day: 1,  title: "Arrive Mumbai",                          description: "On arrival in Mumbai, you will meet our representative, who will assist you during the check-in at the hotel (standard check-in time is 1400 hrs onwards).", overnight: "Mumbai", image: "/images/itineraries/enchanting-central-india/day-1.jpg" },
      { day: 2,  title: "Exploring Mumbai",                       description: "Post breakfast, visit Elephanta Caves (Closed on Mondays), which takes you on a boat ride from Mumbai to Elephanta Island, exploring ancient rock-cut temples, intricate sculptures, and the stunning 20-foot Shiva statue, offering a glimpse into India's rich heritage. Later visit Gateway of India, a monument built to commemorate the visit of King George V, built in that whimsical style termed as Indo Saracenic. Drive to the green gardens of Mumbai. Mumbai, as a major metropolis, is now a concrete jungle with just a few parks. Located up on the Malabar Hill are the Kamala Nehru Park and the Hanging Gardens — welcome splashes of green with splendid views of the city. As we drive to the Hanging Gardens, we drive past the Rajabhai Clock Tower, which is situated in the compound of Mumbai University. Also visit Dhobi Ghat, India's largest open-air laundry located in the heart of south Mumbai. Witness Dhobi (person who does laundry) doing their routine job.", overnight: "Mumbai", image: "/images/itineraries/enchanting-central-india/day-2.jpg" },
      { day: 3,  title: "Mumbai → Aurangabad",                    description: "Early morning, transfer to airport for flight to Aurangabad. On arrival in Aurangabad, check-in at the hotel (check-in time: 1400 hrs). Later, visit Bibi ka Maqbara, a tomb located in Aurangabad, Maharashtra, India. It was commissioned in 1660 by the Mughal emperor Aurangzeb's son Prince Azim Shah in the memory of his loving mother Dilras Banu Begum. It bears a striking resemblance to the Taj Mahal, the mausoleum of Aurangzeb's mother, Mumtaz Mahal. Overnight in Aurangabad.", overnight: "Aurangabad", image: "/images/itineraries/enchanting-central-india/day-3.jpg" },
      { day: 4,  title: "A day in Aurangabad",                    description: "After breakfast, visit Ellora Caves (Closed on Tuesdays) — the finest examples of cave temples, these 34 caves have intricate interiors and ornamental facades. Carved during the 350 AD and 700 AD, the rock temples and monasteries represent three faiths — Hinduism, Buddhism and Jainism. The Vishvakarma cave of the Buddhists, the Kailasa Hindu temple and the Jain Indrasabha present a captivating sight. These were carved out of a solid rock to provide sanctuaries to Buddhist monks. The Kailasa Temple in cave 16 is a masterpiece. Vishvakarma cave is both a Chaitya and a Vihara with a seated Buddha in the stupa. Its double-storied structure has dwarfs, dancing and playing musical instruments. The Rameswara cave has figurines of river goddesses adorning its entrance. The Dumar Lena cave resembles the great cave shrine at Elephanta and is dedicated to Lord Shiva. Thereafter, visit Daulatabad Fort — this fortress with an amazing history started as an old Hindu stronghold that was captured and plundered in the 13th century. Made the second capital of the Delhi Sultanate a hundred years later, Daulatabad was held as a fine fortress by successive dynasties in the Deccan. Dominated by a great conical hill, Daulatabad commanded a natural pass; artificial scraping made it impregnable. The Chand Minar, a 30 m high minaret with three circular galleries, looked down over the approach from the north and east and had a defensive as well as religious role in this fortress. Evening is free to explore local markets.", overnight: "Aurangabad", image: "/images/itineraries/enchanting-central-india/day-4.jpg" },
      { day: 5,  title: "Aurangabad → Ajanta → Burhanpur",        description: "Post breakfast, depart for Burhanpur by surface enroute visiting Ajanta Caves (Closed on Mondays) — it was as late as the 19th century that a party of British officers discovered the Ajanta caves that, for long, lay buried in the debris of time. The caves survived hundreds of years in the Sahyadri hills to tell the story of a rich and glorious past from 200 BC to 650 AD. These 30 caves were built to offer seclusion to the Buddhist monks who lived, taught, and performed rituals in the Chaityas and Viharas which were the seats of learning and cultural movement. Inspired by faith and devotion, each figure has been carved by the monks using just hammer and chisel. Ajanta offers a rich tapestry of images that speak of places, royalty, culture, and tales of everyday life of ancient India. Many of the Ajanta caves hold panels that illustrate stories from the Jatakas — a large repertoire of tales of incarnations of the Buddha to nymphs and princesses and various other characters. Ajanta engravings are an unmatched visual treat. To name a few — the flying apsara in cave 17, the preaching Buddha in cave 16 or the sculpted Nagaraja in a sitting posture with his consort and a female attendant. Continue to Burhanpur and check-in at the hotel.", overnight: "Burhanpur", image: "/images/itineraries/enchanting-central-india/day-5.jpg" },
      { day: 6,  title: "Burhanpur → Omkareshwar → Maheshwar",    description: "After breakfast, depart for Maheshwar by surface enroute visiting Omkareshwar — also known as Shivapuri or Mahismati, Omkareshwar is a riverine island in Madhya Pradesh and is one of India's 12 revered Jyotirlinga shrines of Lord Shiva. Visit Mamleshwar Jyotirlinga — it is the fourth Jyotirlinga out of twelve. Both Omkareshwar and Mamaleshwar are in the form of the same Jyotirlinga. Mamaleshwar Jyotirlinga is on the south bank of the Narmada, and Omkareshwar Jyotirlinga sits on the Omkar Parvat (mountain) towards the north bank of the Narmada. Kedareshwar Temple — built in the 11th century, Kedareshwar Temple is dedicated to Lord Kedar, another manifestation of Lord Shiva. It boasts of intricate architecture. The religious significance of the place attracts devotees and tourists from all over the world. The temple is located on the path of Parikarma and offers a majestic view of the surroundings. Siddhanath Temple — dedicated to Lord Shiva, the Siddhanath Temple is a 13th-century temple built in Brahminic and Indo-Nagara architecture style. Situated on a plateau on the Mandhata island, the temple is architecturally one of the most visually stunning monuments in the whole of Omkareshwar and is a protected monument. The temple is the perfect example of ancient Indian ingenuity and architectural prowess. Continue to Maheshwar and check-in at the hotel.", overnight: "Maheshwar", image: "/images/itineraries/enchanting-central-india/day-6.jpg" },
      { day: 7,  title: "Maheshwar",                              description: "Arise to a healthy breakfast and then get ready to embark on a full-day sightseeing tour of the town. Home to the finest handloom fabric tradition and centre of handloom textile since the 5th Century, Maheshwar is recognized for its huge production of Maheshwari Sarees, and this makes this popular tourist destination a perfect paradise for shopaholics. You can also buy unique and delicate cotton and silk-blend handloom saris. The city has spiritual importance as it is mentioned in Hindu epics Mahabharata and Ramayana. There are several Shiva Temples in the city and forts as well. Visit the temples and fort during the sightseeing tour. Holkar Fort is a renowned fortress, which is named after Rani Ahilyabai Holkar. Enjoy the scenic view of the city from the top of the fort. Some popular temples of the city are Pandrinath Temple and Jaleshwar Temple where you can visit on the day.", overnight: "Maheshwar", image: "/images/itineraries/enchanting-central-india/day-7.jpg" },
      { day: 8,  title: "Maheshwar → Mandu → Maheshwar",          description: "After breakfast, enjoy a full-day excursion to Mandu — a celebration in stone, of life and joy, and the love of poet-prince Baz Bahadur for his beautiful consort, Rani Roopmati. Perched along the Vindhya ranges at an altitude of 2,000 feet, Mandu has eclectic creations combining the charming assertion of the Afghan mode with the great cultural heritage of the Turkish people. Each of Mandu's structures is an architectural gem, like the massive Jami Masjid and Hoshang Shah's Tomb, which is believed to be the inspiration for the master builders of the Taj Mahal. Roopmati's Pavilion was originally built as an army observation post. From its hilltop perch, this graceful structure with its two pavilions was a retreat of the lovely queen, from where she could see Baz Bahadur's palace and the Narmada flowing through the Nimar plains far below. Jahaz Mahal — this 120-metre-long 'Jahaz Mahal' built between two artificial lakes, Munj Talao and Kapur Talao, is an elegant two-storeyed palace. With its open pavilions, balconies overhanging the water and open terrace, Jahaz Mahal is an imaginative recreation in stones of a royal pleasure craft. Hindola Mahal, an audience hall, derives the name of 'swinging palace' from its sloping sidewalls. Superb and innovative techniques are also evident in its ornamental facade, delicate trellis work in sandstone, and beautifully moulded columns. Baz Bahadur Palace, built by Baz Bahadur in the early 16th century — the palace's unique features are its spacious courtyard surrounded by halls and high terraces with a breathtaking view of the surrounding countryside. Hoshang Shah's Tomb is India's first marble edifice and is adorned with a magnificently proportioned dome, marble lattice work, porticoed courts, and towers to mark the four corners of the rectangle. Jami Masjid, inspired by the great mosque of Damascus, the Jami Masjid was conceived on a grand scale, with a high plinth and a huge domed porch. One is struck by the enormousness of the building's proportions, and the mosque is enclosed on all sides by huge arcades with a rich and pleasing variety in arrangements of arches, pillars, number of bays, and rows of the dome above.", overnight: "Maheshwar", image: "/images/itineraries/enchanting-central-india/day-8.jpg" },
      { day: 9,  title: "Maheshwar → Ujjain",                     description: "After breakfast, depart for Ujjain by surface. Reach Ujjain and check-in at the hotel. Ujjain is an ancient city beside the Kshipra River in the central Indian state of Madhya Pradesh. An important Hindu pilgrimage destination, it's known for the centuries-old Mahakaleshwar Temple, a towering structure with a distinctively ornate roof. Mahakaleshwar Jyotirlinga — a Hindu temple dedicated to Shiva and one of the twelve Jyotirlingas, shrines which are said to be the most sacred abodes of Shiva. It is in the ancient city of Ujjain in the state of Madhya Pradesh, India. The temple is situated on the side of the holy river Shipra. The presiding deity, Shiva in the lingam form, is believed to be Swayambhu, deriving currents of power (Shakti) from within itself as against the other images and lingams that are ritually established and invested with mantra-shakti. Jantar Mantar — visit this auditorium built in a place called Jaisinghpur on the right side of Kshipra in the south of Ujjain city, known as 'Jantar Mahal'. Maharaja Jai Singh of Jaipur built it in 1733 AD. In those days he was appointed as the administrator of Malwa. As the astronomers and geographers of India have believed that the longitude line passes through Ujjain, the auditorium here has also been of special importance. In the evening, witness Arti at Ram Ghat.", overnight: "Ujjain", image: "/images/itineraries/enchanting-central-india/day-9.jpg" },
      { day: 10, title: "Ujjain → Bhopal",                        description: "After breakfast, depart for Bhopal by surface. Enroute visit Bhimbetka (a UNESCO world heritage site) and Bhojpur Temple. Bhimbetka Caves are known for their prehistoric paintings. The caves surrounded by the northern fringe of the Vindhya Mountain range are believed to have provided shelter to primitive man. The caves or the rock shelters belonging to the Neolithic age number more than 600. Inside most of these caves are paintings that depict, in vivid panoramic detail, the life of the prehistoric cave dwellers. The Bhimbetka exhibit the earliest traces of human life in India. The oldest paintings here are believed to be up to 12,000 years old. These caves lying in the rocky terrain of dense forests and craggy cliffs have become an invaluable chronicle in the history of man. The Bhojeshwar Temple is an incomplete Hindu temple in Bhojpur village of Madhya Pradesh, India. Dedicated to Shiva, it houses a 7.5-foot (2.3 m) high lingam in its sanctum. Reach Bhopal and check-in at the hotel. The city of Bhopal undulates on the banks of a vast lake which gives it a magnetic, mesmerizing quality difficult to resist. The tranquillity of the lake is perhaps largely responsible for an air of almost deliberate indolence and complacency. It affects one unawares and stubbornly clings to the old fabric of a Bhopal that was a small, sleepy picturesque town, a town with lush forests and leisurely days of shikars, picnics and quiet fishing trips. Even today, despite becoming the capital of Madhya Pradesh and the consequent influx of people due to industrialization and growth, Bhopal retains an almost eternal quaintness and charm. Begin your visit at Taj-ul-Masjid — this towering edifice is said to be the largest mosque in the country. The building of this tower was begun by Shah Jehan Begum (1868–1901) but was incomplete even at the time of her death, and construction was resumed only in 1971. The most striking features of the mosque are the impressive main hall with its inter-arched roof, broad facade, spacious courtyard and smooth marble floors. Continue to Tribal Habitat Museum, an open-air exhibition of tribal houses and a presentation of actual-size dwellings typical of contemporary tribal cultures in various states of India. The exhibition highlights architectural features and has elaborately displayed interiors. The surroundings have been reconstructed to match some of the interesting environmental features of tribal villages. Drive past the VIP road which will offer the view of upper lake.", overnight: "Bhopal", image: "/images/itineraries/enchanting-central-india/day-10.jpg" },
      { day: 11, title: "Explore Bhopal",                         description: "After breakfast, enjoy an excursion to Sanchi (a UNESCO world heritage site) covering 40 kms in approx. 1 hour. The site of Sanchi comprises a group of Buddhist monuments (monolithic pillars, palaces, temples and monasteries) all in different states of conservation, most of which date back to the 2nd and 1st century BC. It is the oldest Buddhist sanctuary in existence and was a major Buddhist centre in India until the 12th century AD. Of all the stupas, the great Stupa No. 1 is almost 16 m high, with a huge hemispherical dome, still retaining its old grandeur. The toranas or gateways that surround this Stupa are the earliest and finest known specimens of Buddhist art. Here, the Buddha is portrayed in symbols: the lotus representing his birth, the tree his enlightenment, the wheel derived from the title of his first sermon, the footmarks and throne representing his presence. The great Ashoka Pillar, lying close to the Southern Gateway of the Great Stupa, is one of the finest examples of the pillars erected by Emperor Ashoka. It is known for its incredible structural balance and artistic design apart from the vital message that it carries. You will also visit the Museum below Sanchi hill maintained by the Archaeological Survey of India. Noteworthy antiquities on display are the lion capital of the Ashokan Pillar, metal objects used by the monks and other ancient stone sculptures dating back to 3rd century BC. Afternoon continue drive to Udayagiri Caves. Located 13 km from Sanchi, it is a group of 20 rock-cut Gupta cave shrines, carved into a sandstone hill that stand, sentinel-like, on the horizon. An inscription on one of these caves states that they were produced during the reign of Chandragupta II (382–401 AD), thus dating these caves to 4–5th century AD. The caves have been numbered probably according to the sequence in which they were excavated. Taken as a whole, this is a rich representation of the strength of Gupta Art and architecture.", overnight: "Bhopal", image: "/images/itineraries/enchanting-central-india/day-11.jpg" },
      { day: 12, title: "Bhopal → Mumbai",                        description: "Post breakfast, transfer to airport for flight to Mumbai. On arrival in Mumbai, transfer to international airport for onward flight and tour terminates.", overnight: "—", image: "/images/itineraries/enchanting-central-india/day-12.jpg" },
    ],
    inclusions: [
      "Accommodation in 01 Double Room at the above-mentioned hotels or similar",
      "Meals as mentioned above",
      "All transfers and sightseeing by AC Toyota Crysta Car as per the program",
      "Prevailing Monument Entrance Fees",
      "Services of Local English / French Speaking Guide on sightseeing tours (different guides in each city)",
      "Return Shared Ferry for Elephanta Caves",
      "Wi-fi access in the vehicle during traveling",
      "Unlimited drinking bottled water in the vehicle during traveling",
      "GST (Goods & Services Tax) as applicable",
    ],
    exclusions: [
      "Any domestic / international airfare",
      "Personal expenses (tips, laundry, beverages, telephone calls)",
      "Expenses caused by factors beyond control (flight cancellation, roadblocks, vehicle malfunction)",
      "Medical or evacuation insurance",
      "Travel insurance",
    ],
    datesPrices: [
      "Enchanting Central India",
      "Price Validity OCT 2025 – MAR 2026",
      "Price on request — contact our travel desk for a tailored quote",
    ],
    notes: [
      "Blackout Period: Dec 23 – Jan 5 (not available)",
      "Festival Premium: Extra charges during major festivals",
      "Weather Clause: Customer bears costs for natural disruptions",
      "Force Majeure: Company not liable for conditions beyond control",
      "Ajanta Caves closed Mondays; Ellora Caves closed Tuesdays",
    ],
    signatureExperiences: [
      { category: "Culture & History", title: "Bollywood Studio Tour in Mumbai", image: "/images/itineraries/enchanting-central-india/signature/bollywood.jpg" },
      { category: "Culture & History", title: "Art Deco Tour in Mumbai", image: "/images/itineraries/enchanting-central-india/signature/art-deco.jpg" },
      { category: "Culture & History", title: "Mumbai By Dawn Tour", image: "/images/itineraries/enchanting-central-india/signature/mumbai-dawn.jpg" },
    ],
    // Images: local Pexels + Wikimedia Commons (premium, free-license) — see SOURCES.md in the image folder
    heroImage: "/images/itineraries/enchanting-central-india/main-bg.jpg",
    overviewImage: "/images/itineraries/enchanting-central-india/overview.jpg",
    mapImage: "https://ik.imagekit.io/libertyindia/itineraries/colorful-rajasthan/map.svg",
    coordinates: ITINERARY_MAP_ROUTES["enchanting-central-india"],
    // Hotel images are representative luxury/heritage stand-ins — see SOURCES.md
    suggestedHotels: [
      { name: "Trident Nariman Point", city: "Mumbai",     image: "/images/itineraries/enchanting-central-india/hotels/trident-mumbai.jpg" },
      { name: "Gateway Aurangabad",    city: "Aurangabad", image: "/images/itineraries/enchanting-central-india/hotels/gateway-aurangabad.jpg" },
      { name: "Ahilya Fort",           city: "Maheshwar",  image: "/images/itineraries/enchanting-central-india/hotels/ahilya-fort.jpg" },
      { name: "Jehan Numa Palace",     city: "Bhopal",     image: "/images/itineraries/enchanting-central-india/hotels/jehan-numa-bhopal.jpg" },
    ],
  },

  // ==========================================================================
  // 14. ENCHANTING SOUTH INDIA — TAMIL NADU & KERALA — 16 Days
  // Distinct from existing `unveiling-the-enchanting-south-tamil-nadu` (which
  // is Tamil Nadu only). This one adds Kerala (Periyar, Alleppey houseboat,
  // Mararikulam, Kochi). Hero/overview placeholders from existing TN entry.
  // ==========================================================================
  {
    slug: "enchanting-south-india-tamilnadu-kerala",
    title: "Enchanting South India — Tamil Nadu & Kerala",
    subtitle: "This South India tour blends culture, architecture, spirituality, nature, and relaxation into one unforgettable experience.",
    categories: ["Culture", "Heritage", "Architecture", "Spiritual", "Nature", "Wellness"],
    duration: "16 Days",
    durationDays: 16,
    startingPrice: "Price on request",
    startingPriceNote: "Contact for quote",
    route: "Chennai → Mahabalipuram → Pondicherry → Tanjore → Chettinad → Madurai → Periyar → Alleppey → Mararikulam → Kochi",
    bestTime: "October – March",
    overview: [
      "Discover the timeless charm of South India on a captivating journey through vibrant cities and cultural treasures — from the heritage streets of Chennai and the ancient shore temples of Mahabalipuram to the French elegance of Pondicherry and the majestic temples of Tanjore and Chidambaram.",
      "Experience the rich heritage of Chettinad, the spiritual aura of Madurai, the lush wildlife of Periyar, and unwind amidst the serene backwaters of Alleppey and Mararikulam before concluding in the charming coastal city of Kochi.",
    ],
    summary: [
      "Heritage walk of the French town & White town, Pondicherry",
      "Artisans village tour in Chettinad",
      "Night ceremony at the Meenakshi Temple",
      "Spice Plantation Tour, Periyar",
    ],
    summaryRight: [
      "Boat cruise on Lake Periyar in the national park, Periyar",
      "Overnight Houseboat experience in the backwaters, Alleppey",
      "Kathakali Dance Performance at a local theatre, Kochi",
    ],
    days: [
      { day: 1,  title: "Arrive Chennai",                         description: "Upon arrival in Chennai, you'll meet our representative who will assist you at the airport. Later, you will transfer to and check-in at the hotel. Remainder of the day is at leisure.", overnight: "Chennai", image: "/images/itineraries/enchanting-south-india-tamilnadu-kerala/day-1.jpg" },
      { day: 2,  title: "Chennai → Mahabalipuram",                description: "After breakfast, check-out of the hotel and drive to Mahabalipuram. Upon arrival check-in at the hotel. Mahabalipuram is a historical retreat set amidst natural beauty. Lying 58 kms South of Chennai, this ancient seaport of the Pallava dynasty invites connoisseurs of art. Its monuments hewn out of solid rock, though ravaged by the sea and wind, still bear testimony to the magnificent heritage of Dravidian architecture. The sculpture here is particularly interesting because it shows scenes of everyday life — women milking buffaloes, pompous city dignitaries and artful-looking young girls. Start the guided city tour with a visit to the great Bas-relief of Arjuna's Penance — a panel depicting the mythical story of the river Ganges issuing from its source high in the Himalayas and showing animals, deities and other semi-divine creatures, fables from the Panchatantra and Arjuna doing a penance to obtain a boon from Shiva. Next, see The Five Rathas — a UNESCO Heritage and an excellent example of monolithic Indian rock-cut architecture, carved out of a single granite rock formation, each named after the heroes of the Mahabharata epic. Proceed to the glorious Shore Temple — a UNESCO Heritage and one of the oldest in South India, standing on the seashore with its paved forecourts. It represents the final phase of Pallava art built in the late 7th century. The weathered perimeter walls support long lines of bulls and mythical deities that guard the entrances.", overnight: "Mahabalipuram", image: "/images/itineraries/enchanting-south-india-tamilnadu-kerala/day-2.jpg" },
      { day: 3,  title: "Mahabalipuram → Pondicherry",            description: "After breakfast, check-out of the hotel and drive to Pondicherry. Upon arrival check-in at the hotel. Pondicherry, a French colonial settlement in India until 1954, is now a Union Territory town bounded by the southeastern Tamil Nadu state. Its French legacy is preserved in its French Quarter, with tree-lined streets, mustard-coloured colonial villas and chic boutiques. A seaside promenade runs along the Bay of Bengal and passes several statues, including a 4m-high Gandhi Memorial. Take a walk around the French town and the White town, seeing the legacy left behind by the French rulers of the city. Start from Baker Street and move towards Alliance Française. Along the streets are colonial-era villas decorated in pastel and ochre shades, with boulevards lined with stunning green trees. On one such street, named Dumas, is Cluny Embroidery Centre — again an old colonial building but with local women who work there now, producing exquisite French-colonial hand-embroidered home furnishings. Pick up a souvenir or two from here. End your walk through this beautiful area at Alliance Française. Located inside a pristine white villa, it stares out at the French Quarter on one side and the sea on the other.", overnight: "Pondicherry", image: "/images/itineraries/enchanting-south-india-tamilnadu-kerala/day-3.jpg" },
      { day: 4,  title: "Pondicherry",                            description: "After breakfast, visit Auroville, founded in 1968 — an experimental township where people of all nationalities live in peace and progressive harmony. Roam around the complex, understand the culture and way of life here. Later, walk through the local markets / beach side.", overnight: "Pondicherry", image: "/images/itineraries/enchanting-south-india-tamilnadu-kerala/day-4.jpg" },
      { day: 5,  title: "Pondicherry → Chidambaram → Darasuram → Tanjore", description: "Post breakfast, depart for Tanjore enroute visiting Chidambaram, where we will visit a remarkable sacred complex characteristic of Dravidian India: the Nataraja Temple where Shiva is worshipped in the form of the dancing god. Visit Darasuram, a small town whose temple is a superb example of Chola architecture with its columns decorated with miniature sculptures. Reach Tanjore and check-in at the hotel. Later, visit the Brihadeeshwara Temple and the Palace, which has a very interesting gallery of ancient bronzes.", overnight: "Tanjore", image: "/images/itineraries/enchanting-south-india-tamilnadu-kerala/day-5.jpg" },
      { day: 6,  title: "Tanjore → Chettinad",                    description: "After breakfast, check-out of the hotel and drive to Chettinad. Upon arrival check-in at the hotel. Chettinad region was inhabited by a community of very rich merchants, the Chattiars, who built extraordinary homes in their own style. The craft tradition is still very much alive in the 74 villages that make up this region. Discover this exceptional and unique heritage in India, between forgotten hamlets, little-known sanctuaries, romantic palaces, sacred woods with paths lined with wonderful terracotta horses, village markets and workshops of artisan-artists (wood carving, weaving, or a factory of earthenware tiles renowned throughout India). Evening, explore the charming village of Karaikudi and you can visit workshops for wood works, silver, textiles etc. Also, visit the palace and the museum.", overnight: "Chettinad", image: "/images/itineraries/enchanting-south-india-tamilnadu-kerala/day-6.jpg" },
      { day: 7,  title: "Chettinad",                              description: "After breakfast, the day is at leisure to explore local villages and artisans.", overnight: "Chettinad", image: "/images/itineraries/enchanting-south-india-tamilnadu-kerala/day-7.jpg" },
      { day: 8,  title: "Chettinad → Madurai",                    description: "After leisurely breakfast, drive to Madurai and check-in at the hotel. The rest of the day is at leisure to explore this marvel town. Madurai, situated on the banks of River Vaigai, this ancient capital of the Pandyan Kings, is a sacred place. In its ancient heyday, Madurai traded with Greece and Rome and was the centre for Tamil poetry and literature. Today, it is symbolized by the iconic Meenakshi temple, visited on morning and evening tours, along with its surrounding bazaars. Other attractions are the noteworthy Tirumala Nayak Palace, and the Temple Tank, which is usually the centre for Madurai's many festivals.", overnight: "Madurai", image: "/images/itineraries/enchanting-south-india-tamilnadu-kerala/day-8.jpg" },
      { day: 9,  title: "Madurai",                                description: "After breakfast, visit the Thirumala Nayak Palace constructed in a blend of Dravidian and Islamic styles in 1639 AD. The curved dome, standing without the support of a girder or rafter, is an architectural feat. Pass by the Mariamman Teppakulam — the tank with a mandapam or raised dais in the centre. Visit the Meenakshi temple — a superb example of Dravidian architecture and sculpture, the focal point around which the city has developed. Even though the temple has two main sanctums, one dedicated to Shiva and the other to Meenakshi, Goddess Meenakshi is considered the main deity. This could be based on the matrilineal traditions of south India. The splendidly carved temple complex, with its immense gopurams or towering gateways adorned with colourful stucco images of gods, goddesses and animals and tales from Hindu mythology, and its many sculpted and pillared halls, dominates the city skyline. In the evening, attend the night ceremony at the Meenakshi Temple. This is a ceremony that takes place every evening at 9:00 PM, when the temple bronze of Lord Shiva is carried to the boudoir of his consort, Parvati. The procession is accompanied by religious prayer and temple music.", overnight: "Madurai", image: "/images/itineraries/enchanting-south-india-tamilnadu-kerala/day-9.jpg" },
      { day: 10, title: "Madurai → Periyar",                      description: "After breakfast, drive to Periyar (also known as Thekkady) — one of the world's most fascinating wildlife reserves. The Periyar wildlife sanctuary in Thekkady is spread across 777 sq km of which 360 sq km is thick evergreen forest. Noted for its geomorphology, diversity of wildlife and scenic beauty, the sanctuary was declared a Tiger Reserve in 1978. Enjoy a guided Spice Plantation Tour to the nearby garden where various species of spices and other aromatic plants are cultivated.", overnight: "Periyar", image: "/images/itineraries/enchanting-south-india-tamilnadu-kerala/day-10.jpg" },
      { day: 11, title: "Periyar",                                description: "After breakfast, enjoy a boat cruise on Lake Periyar in the national park, known for its herds of wild elephants, bison, deer, and spectacular birds. The afternoon is free.", overnight: "Periyar", image: "/images/itineraries/enchanting-south-india-tamilnadu-kerala/day-11.jpg" },
      { day: 12, title: "Periyar → Alleppey",                     description: "Post breakfast, you travel to the backwaters at Alleppey, 'Starting point', from where you embark on a houseboat — your floating hotel for the next 24 hours. Lunch on the houseboat. Once on your houseboat, enjoy the lazy countryside. Watch the life that lives along the canals — the heartbeat of existence of the local peoples. The network is used to transport cargo from the interiors and ferry locals between villages; school children run patrols. Stream past slow boats with single sails made of old sacks stitched together, laden with green mounds of coconuts or piles of shells. It is a languid, effortlessly unwinding cruise. Each boat comes with a crew of 4 staff who are your guide, cooks & boatmen. Each houseboat has 2/4 bedrooms, and the houseboats will travel in convoy past the various canals.", overnight: "Houseboat / Alleppey", image: "/images/itineraries/enchanting-south-india-tamilnadu-kerala/day-12.jpg" },
      { day: 13, title: "Alleppey → Mararikulam",                 description: "After breakfast, drive to Mararikulam and check-in at the hotel. Relax at the hotel / beach.", overnight: "Mararikulam", image: "/images/itineraries/enchanting-south-india-tamilnadu-kerala/day-13.jpg" },
      { day: 14, title: "Mararikulam",                            description: "After breakfast, the day is at leisure to relax at the hotel / beach.", overnight: "Mararikulam", image: "/images/itineraries/enchanting-south-india-tamilnadu-kerala/day-14.jpg" },
      { day: 15, title: "Mararikulam → Kochi",                    description: "Morning drive to Kochi. Visit Mattancherry Dutch Palace (closed on Fridays) which was built by the Portuguese in 1555 and renovated by the Dutch in 1663. In the ancient rooms are 17th-century murals that relate in vibrant colour the story of the epic Ramayana. Visit a Jewish Synagogue (closed on Fridays, Saturdays and Jewish holidays) in Jew Town and Fort Cochin Area — legend dates Jewish trade with Kerala from the times of King Solomon. Visit St. Francis Church, the oldest European Church in India. In the evening, visit Fort Cochin area. See the Chinese Fishing Nets, along the tip of Fort Cochin unique to this part of Kerala and living symbols of a centuries-old Chinese influence on this coast. Afterwards, enjoy a Kathakali Dance Performance at a local theatre — a strenuous dance form once only the bastion of men for the high energy required to perform. It tells stories from the Mahabharata & Ramayana where Gods are made larger than life; the colours clearly differentiate the good from the bad and the size of costume differentiates the Gods from the mere mortals. Facial and hand gestures tell innumerable stories, so it is a good idea to watch the artists put on their make up for a show — an elaborate process as the colours are made from natural mineral & stone, no chemicals for them.", overnight: "Kochi", image: "/images/itineraries/enchanting-south-india-tamilnadu-kerala/day-15.jpg" },
      { day: 16, title: "Depart Kochi",                           description: "After breakfast, transfer to airport for onward flight. End of Tour.", overnight: "—", image: "/images/itineraries/enchanting-south-india-tamilnadu-kerala/day-16.jpg" },
    ],
    inclusions: [
      "Accommodation in 01 Double Room at the above-mentioned hotels or similar",
      "Meals as mentioned above",
      "All transfers and sightseeing by AC Toyota Crysta Car as per the program",
      "Prevailing Monument Entrance Fees",
      "Services of Local English / French Speaking Guide on sightseeing tours (different guides in each city)",
      "Evening Sunset Ceremony at Meenakshi Temple in Madurai",
      "Spice Plantation Tour in Periyar",
      "Common Boat Cruise on Lake Periyar",
      "Kathakali Dance Performance at a local theater in Kochi",
      "Wi-fi access in the vehicle during traveling",
      "Unlimited drinking bottled water in the vehicle during traveling",
      "GST (Goods & Services Tax) as applicable",
    ],
    exclusions: [
      "Any domestic / international airfare",
      "Personal expenses (tips, laundry, beverages, telephone calls)",
      "Expenses caused by factors beyond control (flight cancellation, roadblocks, vehicle malfunction)",
      "Medical or evacuation insurance",
      "Travel insurance",
    ],
    datesPrices: [
      "Enchanting South India — Tamil Nadu & Kerala",
      "Price Validity OCT 2025 – MAR 2026",
      "Price on request — contact our travel desk for a tailored quote",
    ],
    notes: [
      "Blackout Period: Dec 20 – Jan 10 (not available)",
      "Festival Premium: Extra charges during major festivals",
      "Weather Clause: Customer bears costs for natural disruptions",
      "Force Majeure: Company not liable for conditions beyond control",
      "Mattancherry Palace, Jewish Synagogue closed on Fridays, Saturdays, and Jewish holidays",
    ],
    // NOTE: source doc's Signature Experience block was a template-copy of NE
    // India content (Botanical Garden, Tram Ride, etc) — not relevant to this
    // South-India itinerary. Left empty pending real entries from the user.
    signatureExperiences: [],
    // Images: local Pexels + Wikimedia Commons (premium, free-license) — see SOURCES.md in the image folder
    heroImage: "/images/itineraries/enchanting-south-india-tamilnadu-kerala/main-bg.jpg",
    overviewImage: "/images/itineraries/enchanting-south-india-tamilnadu-kerala/overview.jpg",
    mapImage: "https://ik.imagekit.io/libertyindia/itineraries/north-east/map.svg",
    coordinates: ITINERARY_MAP_ROUTES["enchanting-south-india-tamilnadu-kerala"],
    // Hotel images are representative luxury/heritage stand-ins — see SOURCES.md
    suggestedHotels: [
      { name: "Radisson Temple Bay", city: "Mahabalipuram", image: "/images/itineraries/enchanting-south-india-tamilnadu-kerala/hotels/radisson-temple-bay.jpg" },
      { name: "Villa Shanti",        city: "Pondicherry",   image: "/images/itineraries/enchanting-south-india-tamilnadu-kerala/hotels/villa-shanti-pondicherry.jpg" },
      { name: "Cardamom County",     city: "Periyar",       image: "/images/itineraries/enchanting-south-india-tamilnadu-kerala/hotels/cardamom-county-periyar.jpg" },
      { name: "Brunton Boatyard",    city: "Kochi",         image: "/images/itineraries/enchanting-south-india-tamilnadu-kerala/hotels/brunton-boatyard-kochi.jpg" },
    ],
  },

  // ==========================================================================
  // 15. INDIA'S NATURAL & HISTORICAL TREASURES — 15 Days
  // Combines Central India wildlife (Tadoba, Pench) with Golden Triangle +
  // Ranthambore. Hero/overview placeholders from taj-and-tigers.
  // ==========================================================================
  {
    slug: "indias-natural-and-historical-treasures",
    title: "India's Natural & Historical Treasures",
    subtitle: "Experience the magic of India through exciting jungle safaris, colorful royal cities, historic forts, and the timeless beauty of the Taj Mahal.",
    categories: ["Wildlife", "Heritage", "Culture", "Adventure"],
    duration: "15 Days",
    durationDays: 15,
    startingPrice: "Price on request",
    startingPriceNote: "Contact for quote",
    route: "Delhi → Tadoba → Pench → Delhi → Jaipur → Ranthambore → Agra → Delhi",
    bestTime: "October – March",
    overview: [
      "Travel through the vibrant heart of India, where ancient cities, royal palaces, and tiger-filled jungles come together to create a journey rich in culture, history, and unforgettable wildlife encounters.",
      "From sunrise safaris in Tadoba and Pench to exploring Jaipur's regal heritage and Agra's iconic wonders, every moment offers a deeper connection to India's wild and timeless spirit.",
    ],
    summary: [
      "In Delhi, explore India's vibrant capital, blending historic monuments with modern city life",
      "Jungle safaris in Tadoba Tiger Reserve, tracking tigers, leopards, and diverse wildlife in dense forests",
      "Game drives in Pench National Park, the inspiration behind 'The Jungle Book,' rich with scenic landscapes",
    ],
    summaryRight: [
      "Thrilling safaris in Ranthambore National Park, known for its royal Bengal tigers and ancient fort backdrop",
      "Discover Jaipur's royal heritage with visits to majestic forts, palaces, and colorful local bazaars",
      "Explore the timeless beauty of Agra, including the iconic Taj Mahal and Mughal-era monuments",
    ],
    days: [
      { day: 1,  title: "Arrive Delhi",                description: "Upon arrival in Delhi, meet Liberty representative at the airport and transfer to the hotel for an overnight stay. Overnight in Delhi.", overnight: "Delhi", image: "/images/itineraries/indias-natural-and-historical-treasures/day-1.jpg" },
      { day: 2,  title: "Delhi",                       description: "Start the day with a morning visit to Old Delhi, including a bicycle rickshaw ride through the bustling streets and a visit to the famous spice market. In the afternoon, take a panoramic drive through Lutyens' Delhi, admiring colonial-era architecture. In the afternoon, lunch at Haveli Dharampura. Dinner and overnight stay at the hotel.", overnight: "Delhi", image: "/images/itineraries/indias-natural-and-historical-treasures/day-2.jpg" },
      { day: 3,  title: "Delhi",                       description: "Visit Humayun's Tomb and the newly opened underground museum, serene Sunder Nursery, and the iconic Qutub Minar. Enjoy an optional visit to Nizamuddin Dargah or go shopping. The rest of the day is free for leisure. Dinner and overnight stay in Delhi.", overnight: "Delhi", image: "/images/itineraries/indias-natural-and-historical-treasures/day-3.jpg" },
      { day: 4,  title: "Delhi → Tadoba",              description: "Take an early morning flight to Nagpur. Drive to Tadoba. Check into the hotel, have lunch, and enjoy an afternoon Jeep Safari at Tadoba Tiger Reserve. Dinner and overnight stay at the hotel.", overnight: "Tadoba", image: "/images/itineraries/indias-natural-and-historical-treasures/day-4.jpg" },
      { day: 5,  title: "Tadoba",                      description: "Start with a morning Jeep Safari at Tadoba Tiger Reserve. After breakfast, relax at the hotel. Enjoy lunch and head for another Jeep Safari in the afternoon. Dinner and overnight stay at the hotel.", overnight: "Tadoba", image: "/images/itineraries/indias-natural-and-historical-treasures/day-5.jpg" },
      { day: 6,  title: "Tadoba → Pench",              description: "After breakfast, depart Tadoba for a scenic drive to Pench. Check into the hotel and have lunch. In the afternoon, embark on a Jeep Safari in Pench. Dinner and overnight stay at the hotel.", overnight: "Pench", image: "/images/itineraries/indias-natural-and-historical-treasures/day-6.jpg" },
      { day: 7,  title: "Pench",                       description: "Enjoy a morning Jeep Safari in Pench National Park, followed by breakfast, relaxation, lunch, and an afternoon Jeep Safari. End the day with dinner and an overnight stay.", overnight: "Pench", image: "/images/itineraries/indias-natural-and-historical-treasures/day-7.jpg" },
      { day: 8,  title: "Pench → Delhi",               description: "Begin the day with a morning Jeep Safari in Pench, then breakfast, check-out, lunch, and transfer to Nagpur for a flight to Delhi. Overnight stay at the hotel.", overnight: "Delhi", image: "/images/itineraries/indias-natural-and-historical-treasures/day-8.jpg" },
      { day: 9,  title: "Delhi → Jaipur",              description: "Following breakfast, depart for Jaipur. Check into the hotel, followed by afternoon visits to City Palace and Jantar Mantar. Overnight stay at the hotel.", overnight: "Jaipur", image: "/images/itineraries/indias-natural-and-historical-treasures/day-9.jpg" },
      { day: 10, title: "Jaipur",                      description: "Start the day with a morning safari at Jhalana, then visit Amer Fort and Hawa Mahal. Enjoy an afternoon Jeep Safari at Jhalana Leopard Safari Park. Overnight stay at the hotel.", overnight: "Jaipur", image: "/images/itineraries/indias-natural-and-historical-treasures/day-10.jpg" },
      { day: 11, title: "Jaipur → Ranthambore",        description: "After an early breakfast, drive to Ranthambore. After lunch, go on an afternoon Jeep Safari in Ranthambore National Park. Dinner and overnight stay at the hotel.", overnight: "Ranthambore", image: "/images/itineraries/indias-natural-and-historical-treasures/day-11.jpg" },
      { day: 12, title: "Ranthambore",                 description: "Start the day with a morning Jeep Safari in Ranthambore. Return for breakfast and relax at the hotel. After lunch, go for another Jeep Safari. Dinner and overnight stay at the hotel.", overnight: "Ranthambore", image: "/images/itineraries/indias-natural-and-historical-treasures/day-12.jpg" },
      { day: 13, title: "Ranthambore → Agra",          description: "After breakfast, take a train from Sawai Madhopur to Bharatpur. Drive to Agra, stopping at Fatehpur Sikri en route. On arrival, check into the hotel and visit Agra Fort. Overnight stay at the hotel.", overnight: "Agra", image: "/images/itineraries/indias-natural-and-historical-treasures/day-13.jpg" },
      { day: 14, title: "Agra → Delhi",                description: "Start the day with a sunrise visit to the Taj Mahal, return for breakfast, and later drive to Delhi. Dinner and overnight stay in Delhi.", overnight: "Delhi", image: "/images/itineraries/indias-natural-and-historical-treasures/day-14.jpg" },
      { day: 15, title: "Departure Delhi",             description: "Conclude your journey with a late-night transfer to the airport for your flight home, taking unforgettable memories with you.", overnight: "—", image: "/images/itineraries/indias-natural-and-historical-treasures/day-15.jpg" },
    ],
    inclusions: [
      "Accommodation on Twin/Double sharing room at the above-mentioned hotels or similar",
      "Daily breakfast at mentioned hotels. Tadoba, Pench and Ranthambhore include all meals",
      "01 dinner at the hotel in Delhi",
      "All transfers and sightseeing by AC Vehicle as per the program",
      "Ascend to Amer Fort by Jeep in Jaipur",
      "English Speaking local Guides for visits as per the program",
      "01 Lunch at Hotel Haveli Dharampura Delhi",
      "01 Bicycle Rickshaw ride during Old Delhi tour",
      "03 Exclusive Jeep Safari at Tadoba National Park",
      "04 Exclusive Jeep Safari at Pench National Park",
      "02 Exclusive Jeep Safari at Jhalana Leopard Safari Park",
      "03 Exclusive Jeep Safari at Ranthambhore National Park",
      "Entrance fees to the monuments as per the program",
      "GST (Goods & Services Tax) as applicable",
    ],
    exclusions: [
      "Domestic and international airfare",
      "Personal expenses (room heater, laundry, etc.)",
      "Medical expenses",
      "Expenses caused by factors beyond control",
      "Christmas / New Year season surcharge (23 Dec – 5 Jan)",
      "Anything not explicitly mentioned in inclusions",
    ],
    datesPrices: [
      "India's Natural & Historical Treasures",
      "Price Validity OCT 2026 – MAR 2027",
      "Price on request — contact our travel desk for a tailored quote",
    ],
    notes: [
      "Blackout Period: Dec 23 – Jan 5 (not available)",
      "Festival Premium: Extra charges during major festivals",
      "Weather Clause: Customer bears costs for natural disruptions",
      "Force Majeure: Company not liable for conditions beyond control",
      "National parks closed for visitors on Wednesday afternoons; mobile smartphones not allowed inside parks",
    ],
    signatureExperiences: [
      { category: "Culture & History", title: "Art Walk in Delhi", image: "/images/itineraries/indias-natural-and-historical-treasures/signature/art-walk.jpg" },
      { category: "Adventure",         title: "Cycling to Rukhad in Pench", image: "/images/itineraries/indias-natural-and-historical-treasures/signature/cycling-pench.jpg" },
      { category: "Culture & History", title: "Yoga by Taj in Agra", image: "/images/itineraries/indias-natural-and-historical-treasures/signature/yoga-taj.jpg" },
      { category: "Adventure",         title: "Boatride in Lrai Lake in Tadoba", image: "/images/itineraries/indias-natural-and-historical-treasures/signature/boat-tadoba.jpg" },
      { category: "Adventure",         title: "Hot Air Ballooning in Jaipur", image: "/images/itineraries/indias-natural-and-historical-treasures/signature/balloon-jaipur.jpg" },
      { category: "Culture & History", title: "Puppet Making in Jaipur", image: "/images/itineraries/indias-natural-and-historical-treasures/signature/puppets-jaipur.jpg" },
    ],
    // Images: local Pexels + Wikimedia Commons (premium, free-license) — see SOURCES.md in the image folder
    heroImage: "/images/itineraries/indias-natural-and-historical-treasures/main-bg.jpg",
    overviewImage: "/images/itineraries/indias-natural-and-historical-treasures/overview.jpg",
    mapImage: "https://ik.imagekit.io/libertyindia/itineraries/north-east/map.svg",
    coordinates: ITINERARY_MAP_ROUTES["indias-natural-and-historical-treasures"],
    // Hotel images are representative luxury/heritage stand-ins — see SOURCES.md
    suggestedHotels: [
      { name: "The Claridges",      city: "Delhi",       image: "/images/itineraries/indias-natural-and-historical-treasures/hotels/claridges-delhi.jpg" },
      { name: "Jamtara Wilderness", city: "Pench",       image: "/images/itineraries/indias-natural-and-historical-treasures/hotels/jamtara-pench.jpg" },
      { name: "Samode Haveli",      city: "Jaipur",      image: "/images/itineraries/indias-natural-and-historical-treasures/hotels/samode-haveli-jaipur.jpg" },
      { name: "ITC Mughal",         city: "Agra",        image: "/images/itineraries/indias-natural-and-historical-treasures/hotels/itc-mughal-agra.jpg" },
    ],
  },

  // ==========================================================================
  // 16. ENCOUNTER WITH THE ROYAL BENGAL TIGER — 11 Days
  // Hero/overview placeholders from taj-and-tigers.
  // ==========================================================================
  {
    slug: "encounter-with-the-royal-bengal-tiger",
    title: "Encounter With The Royal Bengal Tiger",
    subtitle: "A memorable wildlife adventure across India's top national parks, featuring exciting safaris, rich forests, and close encounters with the Royal Bengal Tiger.",
    categories: ["Wildlife", "Adventure", "Nature"],
    duration: "11 Days",
    durationDays: 11,
    startingPrice: "Price on request",
    startingPriceNote: "Contact for quote",
    route: "Delhi → Bandhavgarh → Kanha → Pench → Tadoba → Delhi",
    bestTime: "October – March",
    overview: [
      "Discover the beauty of India's wildlife as you explore Bandhavgarh, Kanha, Pench, and Tadoba, starting from Delhi and travelling through stunning forests and rich natural landscapes.",
      "This itinerary offers exciting safaris, close wildlife encounters, and memorable moments in the wild, making it perfect for nature lovers and adventure seekers alike.",
    ],
    summary: [
      "Journey through India's top tiger reserves starting from the vibrant city of Delhi",
      "Morning and evening jungle safaris in Bandhavgarh, Kanha, Pench, and Tadoba",
      "Close encounters with the majestic Royal Bengal Tiger in its natural habitat",
      "Experience the beauty of untouched forests, grasslands, and serene jungle landscapes",
    ],
    summaryRight: [
      "Opportunities to enjoy wildlife photography and birdwatching during safaris",
      "Relaxing stays at wildlife lodges located close to the national parks",
      "Enjoy scenic drives between destinations with changing natural landscapes throughout the journey",
      "An unforgettable wildlife adventure for nature lovers and safari enthusiasts",
    ],
    days: [
      { day: 1,  title: "Arrive Delhi",                                  description: "On arrival at Delhi International Airport, you'll meet our representative who will assist you and further accompany you to your hotel. Overnight in Delhi.", overnight: "Delhi", image: "/images/itineraries/encounter-with-the-royal-bengal-tiger/day-1.jpg" },
      { day: 2,  title: "Exploring Delhi",                               description: "Post breakfast, proceed for our unique yet fascinating experience of Old Delhi. Drive past Red Fort (Closed on Mondays) — Shah Jehan's elegant citadel in red sandstone, the Jama Masjid — India's largest mosque. Enjoy Cycle Rickshaw Ride in the narrow crowded lanes of Old Delhi. The thrill of being driven through the narrow, winding lanes is a memorable experience. Explore Chandni Chowk and visit Digambar Jain Temple. Later, proceed to the new capital designed by Sir Edward Lutyens. Drive past the Presidential Palace, the Rashtrapati Bhawan and the secretariat buildings — the center of all government activity — and down the main avenue, the impressive Rajpath, to the World War I memorial arch, the India Gate, the High Court Building, and the Old Fort. Continue to visit Humayun's Tomb — this magnificent garden tomb is the first substantial example of Mughal architecture in India. It was built in 1565 A.D., nine years after the death of Humayun, by his senior widow Bega Begam. Visit Qutab Minar, 72 meters high, and the ruins of Quwat-ul-Eslam (Light of Islam) Mosque. See Delhi's most curious antique, the un-corroded Iron Pillar, which dates to the 4th century AD. Overnight in Delhi.", overnight: "Delhi", image: "/images/itineraries/encounter-with-the-royal-bengal-tiger/day-2.jpg" },
      { day: 3,  title: "Delhi → Jabalpur (by flight) → Bandhavgarh",    description: "Post breakfast, transfer to airport for flight to Jabalpur. On arrival in Jabalpur, you'll be transferred to Bandhavgarh. Bandhavgarh National Park is spread at Vindhya hills in Madhya Pradesh. The park consists of a core area of 105 sq km and a buffer area of approximately 400 sq km. Its topography varies between steep ridges, undulating forest and open meadows. Bandhavgarh National Park is known for the Royal Bengal Tigers. The density of the tiger population at Bandhavgarh is the highest known in India. Overnight in Bandhavgarh.", overnight: "Bandhavgarh", image: "/images/itineraries/encounter-with-the-royal-bengal-tiger/day-3.jpg" },
      { day: 4,  title: "Bandhavgarh",                                   description: "Enjoy early morning & afternoon Private Jeep Safari with English Speaking Naturalist at Bandhavgarh National Park. Overnight in Bandhavgarh.", overnight: "Bandhavgarh", image: "/images/itineraries/encounter-with-the-royal-bengal-tiger/day-4.jpg" },
      { day: 5,  title: "Bandhavgarh → Kanha",                           description: "After breakfast, drive to Kanha and check-in at the hotel. The rest of the day is at leisure. Kanha National Park is nestled in the Maikal range of Satpuras in Madhya Pradesh, the heart of India that forms the central Indian highlands. The national park is being popularized as the Tiger reserve and interestingly is being declared as one of the finest wildlife areas in the world. Spreading across two revenue districts, the Mandala and the Kalaghat, Kanha National Park was declared a reserve forest in 1879 and revalued as a wildlife sanctuary in 1933. Its position was further upgraded to a national park in 1955. Overnight in Kanha.", overnight: "Kanha", image: "/images/itineraries/encounter-with-the-royal-bengal-tiger/day-5.jpg" },
      { day: 6,  title: "Kanha",                                         description: "Enjoy early morning & afternoon Private Jeep Safari with English Speaking Naturalist at Kanha National Park. Overnight in Kanha.", overnight: "Kanha", image: "/images/itineraries/encounter-with-the-royal-bengal-tiger/day-6.jpg" },
      { day: 7,  title: "Kanha → Pench",                                 description: "After breakfast, drive to Pench and check-in at the hotel. The rest of the day is at leisure. In the heart of India, Pench National Park, named after the pristine River Pench which flows through the park, is one of the most popular wildlife reserves in India. The park also has its mention in the famous story of 1894, 'The Jungle Book', penned down by the renowned English Author Rudyard Kipling. The story was worldwide applauded, and hence, the national park became one of the popular national parks in the world in the 1970s. Since then, every year oodles of wildlife buffs flock to this place just to spot the famous characters of the book — Akela (the Indian Wolf), Raksha (the female Wolf), Baloo (Sloth Bear), and the vicious Shere Khan (Royal Bengal Tiger). Overnight in Pench.", overnight: "Pench", image: "/images/itineraries/encounter-with-the-royal-bengal-tiger/day-7.jpg" },
      { day: 8,  title: "Pench",                                         description: "Enjoy early morning & afternoon Private Jeep Safari with English Speaking Naturalist at Pench National Park. Overnight in Pench.", overnight: "Pench", image: "/images/itineraries/encounter-with-the-royal-bengal-tiger/day-8.jpg" },
      { day: 9,  title: "Pench → Tadoba",                                description: "After breakfast, drive to Tadoba and check-in at the hotel. The rest of the day is at leisure. Notably Maharashtra's oldest and largest National Park, the 'Tadoba National Park', also known as the 'Tadoba Andhari Tiger Reserve' is one of India's 47 project tiger reserves. It lies in the Chandrapur district of Maharashtra state and is approximately 150 km from Nagpur city. The total area of the tiger reserve is 1,727 Sq.km, which includes the Tadoba National Park, created in the year 1955. The Andhari Wildlife Sanctuary was formed in the year 1986 and was amalgamated with the park in 1995 to establish the present Tadoba Andhari Tiger Reserve. The word 'Tadoba' is derived from the name of God 'Tadoba' or 'Taru', which is praised by local tribal people of this region, and 'Andhari' is derived from the name of the Andhari river that flows in this area. Overnight in Tadoba.", overnight: "Tadoba", image: "/images/itineraries/encounter-with-the-royal-bengal-tiger/day-9.jpg" },
      { day: 10, title: "Tadoba",                                        description: "Enjoy early morning & afternoon Private Jeep Safari with English Speaking Naturalist at Tadoba National Park. Overnight in Tadoba.", overnight: "Tadoba", image: "/images/itineraries/encounter-with-the-royal-bengal-tiger/day-10.jpg" },
      { day: 11, title: "Tadoba → Nagpur → Delhi",                       description: "In time transfer to Nagpur airport (2.5 hrs drive) for flight to Delhi. On arrival in Delhi, connect your flight back home and tour terminates.", overnight: "—", image: "/images/itineraries/encounter-with-the-royal-bengal-tiger/day-11.jpg" },
    ],
    inclusions: [
      "Accommodation in 01 Double Room at the above-mentioned hotels or similar",
      "Meals as mentioned above",
      "All transfers and sightseeing by AC Toyota Crysta Car as per the program",
      "Prevailing Monument Entrance Fees",
      "02 Private Jeep Safaris with English-Speaking Naturalist at Bandhavgarh National Park",
      "02 Private Jeep Safaris with English-Speaking Naturalist at Kanha National Park",
      "02 Private Jeep Safaris with English-Speaking Naturalist at Pench National Park",
      "02 Private Jeep Safaris with English-Speaking Naturalist at Tadoba National Park",
      "Services of Local English / French Speaking Guide on sightseeing tour in Delhi",
      "Cycle Rickshaw Ride in Old Delhi",
      "Wi-fi access in the vehicle during traveling",
      "Unlimited drinking bottled water in the vehicle during traveling",
      "GST (Goods & Services Tax) as applicable",
    ],
    exclusions: [
      "Any domestic / international airfare",
      "Personal expenses (tips, laundry, beverages, telephone calls)",
      "Expenses caused by factors beyond control",
      "Medical or evacuation insurance",
      "Travel insurance",
    ],
    datesPrices: [
      "Encounter With The Royal Bengal Tiger",
      "Price Validity OCT 2025 – MAR 2026",
      "Price on request — contact our travel desk for a tailored quote",
    ],
    notes: [
      "Blackout Period: Dec 23 – Jan 5 (not available)",
      "Festival Premium: Extra charges during major festivals",
      "Weather Clause: Customer bears costs for natural disruptions",
      "Force Majeure: Company not liable for conditions beyond control",
      "Jeep Safari bookings open 120 days in advance, first-come-first-served",
      "Parks closed for visitors on Wednesday afternoons; mobile smartphones not allowed inside parks",
    ],
    signatureExperiences: [
      { category: "Culture & History", title: "Yoga Session at Sivananda Yoga Centre, Delhi", image: "/images/itineraries/encounter-with-the-royal-bengal-tiger/signature/yoga.jpg" },
      { category: "Culture & History", title: "Old Delhi Food & Heritage Walk", image: "/images/itineraries/encounter-with-the-royal-bengal-tiger/signature/old-delhi-food.jpg" },
      { category: "Culture & History", title: "Street Art Tour in Delhi Art District", image: "/images/itineraries/encounter-with-the-royal-bengal-tiger/signature/street-art.jpg" },
    ],
    // Images: local Pexels (premium, free-license) — see SOURCES.md in the image folder
    heroImage: "/images/itineraries/encounter-with-the-royal-bengal-tiger/main-bg.jpg",
    overviewImage: "/images/itineraries/encounter-with-the-royal-bengal-tiger/overview.jpg",
    mapImage: "https://ik.imagekit.io/libertyindia/itineraries/north-east/map.svg",
    coordinates: ITINERARY_MAP_ROUTES["encounter-with-the-royal-bengal-tiger"],
    // Hotel images are representative luxury/lodge stand-ins — see SOURCES.md
    suggestedHotels: [
      { name: "The Claridges",      city: "Delhi",       image: "/images/itineraries/encounter-with-the-royal-bengal-tiger/hotels/claridges-delhi.jpg" },
      { name: "Brij Sone Bagh",     city: "Bandhavgarh", image: "/images/itineraries/encounter-with-the-royal-bengal-tiger/hotels/brij-bandhavgarh.jpg" },
      { name: "Outpost 12",         city: "Kanha",       image: "/images/itineraries/encounter-with-the-royal-bengal-tiger/hotels/outpost-kanha.jpg" },
      { name: "Waghoba Eco Retreat", city: "Tadoba",      image: "/images/itineraries/encounter-with-the-royal-bengal-tiger/hotels/waghoba-tadoba.jpg" },
    ],
  },

  // ==========================================================================
  // 17. SOUTHERN SPLENDOUR — 14 Days
  // Karnataka + Goa circuit. Distinct from `gems-of-south-india` (12 days,
  // covers similar territory but without Kabini/Coorg). All images web-sourced
  // (Wikimedia Commons), stored locally — see SOURCES.md in the image folder.
  // ==========================================================================
  {
    slug: "southern-splendour",
    title: "Southern Splendour",
    subtitle: "Discover the soul of South India through royal palaces, wildlife forests, coffee estates, ancient wonders, and relaxing beaches.",
    categories: ["Heritage", "Culture", "Nature", "Wildlife"],
    duration: "14 Days",
    durationDays: 14,
    startingPrice: "Price on request",
    startingPriceNote: "Contact for quote",
    route: "Bengaluru → Mysore → Kabini → Coorg → Hassan → Chikmagalur → Hampi → Aihole → Goa",
    bestTime: "October – March",
    overview: [
      "Experience the diverse beauty of South India. This journey covers vibrant cities, peaceful forests, historic temples, scenic hill stations, and stunning coastal escapes across Karnataka and Goa.",
      "From the misty hills of Coorg and Chikmagalur to the timeless ruins of Hampi and relaxing beaches of Goa, every destination offers its own unique charm and cultural richness.",
    ],
    summary: [
      "Admire the regal charm of Mysore with palace visits, vibrant markets, and cultural experiences",
      "Experience thrilling wildlife safaris in Kabini, surrounded by serene forests and rich natural beauty",
      "Spend time amidst the misty coffee estates and green hills of beautiful Coorg",
      "Explore Hassan's architectural treasures, known for their detailed craftsmanship and rich history",
    ],
    summaryRight: [
      "Relax in the cool climate and scenic surroundings of Chikmagalur's rolling hills and plantations",
      "Step back in time while exploring Hampi's majestic ruins, temples, and royal heritage sites",
      "Discover the ancient temple town of Aihole, often called the birthplace of temple architecture in India",
      "End the journey in Goa with relaxing beach days, charming cafes, and stunning coastal sunsets",
    ],
    days: [
      { day: 1,  title: "Arrive Bengaluru → Mysore",              description: "On arrival at Bengaluru International Airport, you'll meet our representative who will assist you and later drive to Mysore. Check-in & rest of the day at hotel. Overnight in Mysore.", overnight: "Mysore", image: "/images/itineraries/southern-splendour/day-1.jpg" },
      { day: 2,  title: "Mysore",                                 description: "After breakfast, visit Somnathpur, also known as Somnathpura, home to the famous Chennakeshava Temple built by the Hoysala commander, Somnath, in 1268 A.D. — a live example of the heritage and culture of the Hoysala Empire, constructed using soapstone. In the evening, visit Brindavan Gardens — undeniably one of the best terrace gardens in the world. A must sightseeing place of a Mysore tour, Brindavan Garden mesmerizes everyone. It is located about 12 km towards the northwest of the Mysore city. Brindavan Gardens, with illuminated fountains, botanical park, extensive varieties of plants and fulfilled boating, is a place for everyone. Especially famous for its symmetric design and illuminated terrace gardens, Brindavan Gardens was built by Sir Mirza Ismail, the then diwan of Mysore state. He was the brain behind its modelling and conceptualization. Overnight in Mysore.", overnight: "Mysore", image: "/images/itineraries/southern-splendour/day-2.jpg" },
      { day: 3,  title: "Mysore → Kabini",                        description: "Post breakfast, visit the Maharaja's Palace — a synthesis of Hindu and Muslim architectural styles. Gateways, domes, arches, turrets, colonnades, sculpture — all are here in great profusion. Visit Chamundi Hill, named after the Royal Family's patron goddess and the site of summer palaces, an ancient temple and the 16-foot Nandi (Siva's bull) carved out of a single huge boulder. The view from the hill offers a beautiful panorama of not only all Mysore, but also ranges of hills, lakes and the turrets of temples and churches. Later depart for Kabini reservoir by surface, which adjoins Nagarhole Park (5 hrs). Kabini Wildlife Sanctuary is one of the ideal choices among the best wildlife sanctuaries in South India that offers a great wildlife experience. This sanctuary is brim-full with a diverse range of flora and fauna and attracts wildlife enthusiasts from the corners of the world. You can spot a diverse variety of wildlife species as well as some endangered species of animals. Its dense forests, lakes, steep valleys, and streams have the potential to win your heart. Overnight in Kabini.", overnight: "Kabini", image: "/images/itineraries/southern-splendour/day-3.jpg" },
      { day: 4,  title: "Kabini",                                 description: "Early in the morning, enjoy Jeep Safari with a naturalist guide in the footsteps of the park's fauna: tigers, elephants, gaurs (Indian bison), leopards, fallow deer and a wide variety of birds. Boat trip on the calm waters of the Kabini River — the opportunity to observe wildlife, many birds, perhaps also large mammals coming to drink (elephants, bison, deer etc.). Overnight in Kabini.", overnight: "Kabini", image: "/images/itineraries/southern-splendour/day-4.jpg" },
      { day: 5,  title: "Kabini → Coorg",                         description: "After breakfast, depart for Coorg (approx. 03 hrs drive). Arrival in the town of Madikeri, perched at an altitude of 1,500 m, capital of the Coorg region and whose landscapes are among the most beautiful in South India. Afternoon of relaxation and walking in the middle of lush nature and coffee and pepper plantation. The rest of the day is at leisure. Overnight in Coorg.", overnight: "Coorg", image: "/images/itineraries/southern-splendour/day-5.jpg" },
      { day: 6,  title: "Coorg → Shravanabelagola → Hassan",      description: "After breakfast, drive to Hassan visiting Shravanabelagola, a major Jain pilgrimage site in Karnataka, and the colossal and monolithic statue of Bahubali, a saint of Jain mythology, dating from the tenth century. Overnight in Hassan.", overnight: "Hassan", image: "/images/itineraries/southern-splendour/day-6.jpg" },
      { day: 7,  title: "Hassan → Belur & Halebid → Chikmagalur", description: "After breakfast, drive to Chikmagalur enroute visiting Belur & Halebid. Belur was a flourishing city some 800 years ago under the Hoysala kings. The Belur Temple, also called the Chennakeswara Temple, has typical Hoysala architectural features. Its stone walls are covered with a profusion of intricate carvings, enough to take one's breath away. In fact, legend goes that conquerors once came to Belur to raze the Chennakesava temple but were left overawed by its magnificence! The friezes above the doorways and the star-shaped pedestal show wondrous detail. Halebid — a double-shrine, more impressive than the temple at Belur, constructed a decade after it. The temple here gives one the impression that it was created out of lace rather than of sandstone. Several mythological episodes and legends rendered imaginatively in relief can be traced. An open-air museum in the temple precinct displays treasured articles of sculpture. Reach Chikmagalur and check-in at the hotel. Overnight in Chikmagalur.", overnight: "Chikmagalur", image: "/images/itineraries/southern-splendour/day-7.jpg" },
      { day: 8,  title: "Chikmagalur → Hampi",                    description: "After breakfast, depart for Hampi by surface enroute visiting Chitradurga Fort, locally known as Elusuttina Kote (meaning the fort of seven circles) and one of the country's strongest hill forts. The fort originally had to have 19 gateways, 38 postern-gates, 35 secret entrances and 4 'invisible' entrances. Many of these have gone out of existence now. The doors were made of strong and thick wooden beams fastened with iron plates. The soaring ramparts are hewn from rock complementing the craggy landscape and were designed so that each line of fortification overlooks others below. Zigzagging pathways slowed down enemy soldiers and prevented the use of battering rams. The doors of the main gateways were, in addition, bristling with iron spikes to ward off elephants. Upon arrival, check-in at the hotel. Overnight in Hampi.", overnight: "Hampi", image: "/images/itineraries/southern-splendour/day-8.jpg" },
      { day: 9,  title: "Hampi",                                  description: "After breakfast, visit Vijaya Vittala Temple, a 15th-century structure that is also considered the largest of all historical structures in Hampi. This humungous temple is dedicated to Lord Vittala — an incarnation of Lord Vishnu — and is a must-visit amongst all Hampi tourist places. The extraordinary stone chariot, arrays of huge pillars in the temple halls, and intricate sculptures are the true embodiments of the bewitching architecture of the centuries-old Vijaya Vittala Temple. Visit Virupaksha Temple, believed to be the oldest functioning temple in India — a 7th-century Hindu temple dedicated to Lord Virupaksha, an incarnation of Lord Shiva. The temple is also considered one of the most significant religious places to visit in Hampi and attracts a huge number of pilgrims from all over India. The sprawling campus of the Virupaksha temple houses a huge courtyard, huge gateway towers, and other old-style structures that will leave you in awe of its immense grandeur. Later, proceed to visit the Vijayanagar Ruins — once abundant in wealth, military prowess, aesthetics, and culture. The ruins spread over an area of nearly 26 sq. km including temples, pavilions, baths, and palaces. Many of them are still in good condition. The Pampapati Swami temple with its many tiered pyramidal tower crests above the others. The Vittala Temple has 56 pillars, each of which produces a different musical note when tapped. Overnight in Hampi.", overnight: "Hampi", image: "/images/itineraries/southern-splendour/day-9.jpg" },
      { day: 10, title: "Hampi → Badami → Pattadakal → Aihole",   description: "After breakfast, depart for Aihole by surface enroute visiting Badami & Pattadakal. Badami — visit the rock caves of Badami, magnificently sculpted with splendid reliefs, to the glory of Vishnu. One of the caves is a Jain shrine, a symbol of Chalukya tolerance. The site is majestic, the caves excavated within a crown of hills overlook an artificial lake, the Bhutanath Tank. The ascent to the caves does not present any major difficulty. Pattadakal has ten temples, each displaying interesting architectural features. This is where the Chalukyan kings were crowned. The Papanath Temple (680 AD) was originally inspired by the north Indian style of architecture but later yielded to the more Dravidian Pallava style. The Papanatha, Virupaksha and Mallikarjuna temples are examples of early Chalukyan art. Scenes from the Ramayana, Mahabharata and the Bhagvatha Purana are depicted here. Aihole — considered the cradle of Hindu temple architecture, there are as many as 70 temples of which 30 lie in a single enclosure. Founded around 450 AD, the ancient capital of the Chalukyans has more than seventy temples dedicated to various deities of the Hindu pantheon. The Durga temple with its pyramidal roots has some remarkable sculptures. Overnight in Aihole.", overnight: "Aihole", image: "/images/itineraries/southern-splendour/day-10.jpg" },
      { day: 11, title: "Aihole → Goa",                           description: "Post breakfast, drive to Goa. Upon arrival at Goa, check-in at your hotel. Overnight in Goa.", overnight: "Goa", image: "/images/itineraries/southern-splendour/day-11.jpg" },
      { day: 12, title: "Goa",                                    description: "Post breakfast, visit Old Goa — the cathedral of Bom Jesus, which contains the tomb and the relics of Saint François-Xavier, in charge of the evangelization of the Portuguese colonies of the East in the 16th century; discovery of the convent and the church of Saint-François-d'Assise, with magnificent sculptures in gilded wood and whose astonishing ground is made up of emblazoned tombstones; passage through the remains of the church of Saint-Augustin, dating from the beginning of the 17th century, by the church of San-Cajetan, built on the model of Saint-Pierre-de-Rome, and the church and convent of Santa-Monica, formerly 'royal monastery'. Overnight in Goa.", overnight: "Goa", image: "/images/itineraries/southern-splendour/day-12.jpg" },
      { day: 13, title: "Goa",                                    description: "After breakfast, full day at leisure / you may relax on the beach. Overnight in Goa.", overnight: "Goa", image: "/images/itineraries/southern-splendour/day-13.jpg" },
      { day: 14, title: "Depart Goa",                             description: "In time transfer to Goa airport to board your onward flight.", overnight: "—", image: "/images/itineraries/southern-splendour/day-14.jpg" },
    ],
    inclusions: [
      "Accommodation in 01 Double Room at the above-mentioned hotels or similar",
      "Meals as mentioned above",
      "All transfers and sightseeing by AC Toyota Crysta Car as per the program",
      "Prevailing Monument Entrance Fees",
      "Services of Local English / French Speaking Guide on sightseeing tours (different guides in each city)",
      "01 Shared Jeep / Canter Safari in Kabini",
      "01 Shared Boat Safari in Kabini",
      "Wi-fi access in the vehicle during traveling",
      "Unlimited drinking bottled water in the vehicle during traveling",
      "GST (Goods & Services Tax) as applicable",
    ],
    exclusions: [
      "Any domestic / international airfare",
      "Personal expenses (tips, laundry, beverages, telephone calls)",
      "Expenses caused by factors beyond control",
      "Medical or evacuation insurance",
      "Travel insurance",
    ],
    datesPrices: [
      "Southern Splendour",
      "Price Validity OCT 2025 – MAR 2026",
      "Price on request — contact our travel desk for a tailored quote",
    ],
    notes: [
      "Blackout Period: Dec 23 – Jan 5 (not available)",
      "Festival Premium: Extra charges during major festivals",
      "Weather Clause: Customer bears costs for natural disruptions",
      "Force Majeure: Company not liable for conditions beyond control",
    ],
    signatureExperiences: [
      { category: "Culture & History", title: "The Royal Walk, Mysore",                              image: "/images/itineraries/southern-splendour/signature/royal-walk-mysore.jpg" },
      { category: "Culture & History", title: "The Silk Tour, Mysore",                               image: "/images/itineraries/southern-splendour/signature/mysore-silk.jpg" },
      { category: "Culture & History", title: "Heritage Walking Tour of Fontainhas & Sao Tome, Goa", image: "/images/itineraries/southern-splendour/signature/fontainhas-goa.jpg" },
    ],
    // IMAGES (2026-05-29): all containers web-sourced from Wikimedia Commons (free
    // licenses), stored LOCALLY under /images/itineraries/southern-splendour/. Client
    // hadn't uploaded to ImageKit; see that folder's SOURCES.md for attribution.
    // mapImage unused by the template. Swap to ImageKit + official hotel photos later.
    heroImage: "/images/itineraries/southern-splendour/main-bg.jpg",
    overviewImage: "/images/itineraries/southern-splendour/overview.jpg",
    mapImage: "https://ik.imagekit.io/libertyindia/itineraries/south-india-tamil-nadu/map.svg",
    coordinates: ITINERARY_MAP_ROUTES["southern-splendour"],
    // Hotel images are REPRESENTATIVE web-sourced stand-ins (exact properties not free-licensed) — see SOURCES.md.
    suggestedHotels: [
      { name: "Royal Orchid Metropole", city: "Mysore", image: "/images/itineraries/southern-splendour/hotels/royal-orchid-metropole.jpg" },
      { name: "Kaav Safari Lodge",      city: "Kabini", image: "/images/itineraries/southern-splendour/hotels/kaav-safari-lodge.jpg" },
      { name: "Heritage Resort",        city: "Hampi",  image: "/images/itineraries/southern-splendour/hotels/heritage-resort-hampi.jpg" },
      { name: "Taj Holiday Village",    city: "Goa",    image: "/images/itineraries/southern-splendour/hotels/taj-holiday-village-goa.jpg" },
    ],
  },

  // ==========================================================================
  // 18. FOOTSTEPS OF LORD BUDDHA — 15 Days
  // NOTE: doc Hero route omits Vaishali, Patna, and the Delhi return; Summary
  // Strip includes them. Using Summary Strip route + day-by-day stops.
  // Hero/overview placeholders from classical-golden-triangle (closest
  // northern-circuit placeholder available).
  // ==========================================================================
  {
    slug: "footsteps-of-lord-buddha",
    title: "On the Footsteps of Lord Buddha",
    subtitle: "India offers a soulful journey through sacred sites, ancient monasteries, and spiritual landmarks associated with the life and teachings of Lord Buddha.",
    categories: ["Spiritual", "Culture", "Heritage"],
    duration: "15 Days",
    durationDays: 15,
    startingPrice: "Price on request",
    startingPriceNote: "Contact for quote",
    route: "Delhi → Lucknow → Sravasti → Lumbini → Kushinagar → Vaishali → Patna → Rajgir → Nalanda → Bodhgaya → Varanasi → Delhi",
    bestTime: "October – May",
    overview: [
      "The Buddhist Circuit Tour in India takes you on a spiritual journey through some of the country's most sacred places linked to Gautama Buddha's life and teachings. You'll visit important sites like Bodh Gaya, where Buddha reached enlightenment, Sarnath, where he gave his first sermon, and Kushinagar, where he passed away.",
      "This tour gives you a closer look at Buddhist heritage, culture, and philosophy. People from all over the world join this pilgrimage to find peace, spiritual growth, and a deeper connection to Buddhism's lasting legacy.",
    ],
    summary: [
      "Enjoy Cycle Rickshaw ride in the narrow alleys of Old Delhi",
      "Boatride on River Ganges, Varanasi",
      "Yoga & Meditation session in Sarnath, Varanasi",
    ],
    summaryRight: [],
    days: [
      { day: 1,  title: "Arrive Delhi",                               description: "On arrival at Delhi International Airport, you'll meet our representative who will assist you and further accompany you to your hotel.", overnight: "Delhi", image: "/images/itineraries/footsteps-of-lord-buddha/day-1.jpg" },
      { day: 2,  title: "Delhi",                                      description: "Post breakfast, proceed for our unique yet fascinating experience of Old Delhi. Drive past Red Fort (Closed on Mondays) — Shah Jehan's elegant citadel in red sandstone, the Jama Masjid — India's largest mosque. Enjoy Cycle Rickshaw Ride in the narrow crowded lanes of Old Delhi. The thrill of being driven through the narrow, winding lanes is a memorable experience. Explore Chandni Chowk and visit Digambar Jain Temple. Later, proceed to the new capital designed by Sir Edward Lutyens. Drive past the Presidential Palace, the Rashtrapati Bhawan and the secretariat buildings — the center of all government activity — and down the main avenue, the impressive Rajpath, to the World War I memorial arch, the India Gate, the High Court Building, and the Old Fort. Continue to visit Humayun's Tomb — this magnificent garden tomb is the first substantial example of Mughal architecture in India. It was built in 1565 A.D., nine years after the death of Humayun, by his senior widow Bega Begam. Visit Qutab Minar, 72 meters high, and the ruins of Quwat-ul-Eslam (Light of Islam) Mosque. See Delhi's most curious antique, the un-corroded Iron Pillar, which dates to the 4th century AD.", overnight: "Delhi", image: "/images/itineraries/footsteps-of-lord-buddha/day-2.jpg" },
      { day: 3,  title: "Delhi → Lucknow",                            description: "Post breakfast, transfer to airport for flight to Lucknow. On arrival in Lucknow, transfer to the hotel. Lucknow, also known as the City of Nawabs, is the capital and the largest city of the Indian state of Uttar Pradesh. It serves as the administrative headquarters of the district and division and continues to be an important centre of governance, commerce, culture, and tourism. It is renowned for its music, poetry, and traditional dance forms and has a rich literary heritage and has produced famous poets and writers. Rest the day at leisure.", overnight: "Lucknow", image: "/images/itineraries/footsteps-of-lord-buddha/day-3.jpg" },
      { day: 4,  title: "Lucknow",                                    description: "After having breakfast, proceed for a guided city tour. Embark on your journey at the imposing Bara Imambara — the largest Shia Imambara (congregational hall) in the world. Marvel at its labyrinthine maze, intricate stucco work, and the Bhul Bhulaiya (maze), a popular attraction. Next, visit the Chota Imambara — known for its ornate chandeliers and impressive silver work. Learn about the history of the Nawabs who commissioned these structures. Later, indulge in a traditional Awadhi lunch at a local restaurant. Savor delicacies like Lucknowi kebabs, Rogan Josh, and succulent biryanis, all bursting with rich flavors and Nawabi influences. (on own) Thereafter, step back in time at the British Residency — a sprawling complex that served as the center of British power in Lucknow during the 1857 Sepoy Mutiny. Explore the ruins and remnants of the buildings, offering a glimpse into the colonial era. Next, immerse yourself in Lucknow's rich history at the State Museum — explore its collection of antiques, sculptures, weaponry, and textiles, showcasing the artistic heritage of the Awadh region. Late afternoon, capture a mesmerizing sunset at the Rumi Darwaja (Turkish Gate) — a majestic gateway built in the 18th century. Witness the play of light and shadow on its intricate carvings, making for a picturesque moment. A visit to Lucknow is incomplete without witnessing its famous Chikankari — explore Lucknow's beautiful Chikankari embroidery. Visit a local bazaar or a renowned outlet like Aminabad Market to observe artisans create intricate hand-stitched designs on fabrics. You can browse beautiful Chikankari sarees, kurtas, and other souvenirs.", overnight: "Lucknow", image: "/images/itineraries/footsteps-of-lord-buddha/day-4.jpg" },
      { day: 5,  title: "Lucknow → Sravasti",                         description: "After breakfast drive to Sravasti and check in at the hotel. Sravasti is the ancient capital of Kosala Mahajanapada. Visit Sahet-Mahet — Sravasti is famous for the supernatural feats performed by Lord Buddha seated on a lotus.", overnight: "Sravasti", image: "/images/itineraries/footsteps-of-lord-buddha/day-5.jpg" },
      { day: 6,  title: "Sravasti → Lumbini",                         description: "After having breakfast drive to Lumbini. It is considered as 'the birthplace of Lord Buddha' which was rediscovered in 1890 after being untraced for about 1500 years. While going there, complete Visa/Immigration formalities at India/Nepal border.", overnight: "Lumbini", image: "/images/itineraries/footsteps-of-lord-buddha/day-6.jpg" },
      { day: 7,  title: "Lumbini",                                    description: "After breakfast, visit Maya Devi Temple, Sacred Garden, Bodhi Tree, Maya Devi Pond, Ashoka Pillar, World Peace Pagoda and International Monasteries & Temples.", overnight: "Lumbini", image: "/images/itineraries/footsteps-of-lord-buddha/day-7.jpg" },
      { day: 8,  title: "Lumbini → Kushinagar",                       description: "After having breakfast, drive to Kushinagar where Buddha finally attained salvation or passed into Maha Parinirvana. Reach Kushinagar and transfer to the hotel. Visit Mahaparinirvana Temple where Buddha took his last breath and Rambhar Stupa, where he got cremated.", overnight: "Kushinagar", image: "/images/itineraries/footsteps-of-lord-buddha/day-8.jpg" },
      { day: 9,  title: "Kushinagar → Vaishali → Patna",              description: "After having breakfast drive to Patna (Capital of Bihar state of India) via visit Vaishali. Arrive Patna & transfer to hotel.", overnight: "Patna", image: "/images/itineraries/footsteps-of-lord-buddha/day-9.jpg" },
      { day: 10, title: "Patna → Rajgir",                             description: "After breakfast visit Patna Museum, Buddh Smriti Park and Golghar. Afterwards, drive to Rajgir and visit the famous Shanti Stupa (peace pagoda). Later check in the hotel.", overnight: "Rajgir", image: "/images/itineraries/footsteps-of-lord-buddha/day-10.jpg" },
      { day: 11, title: "Rajgir → Nalanda → Bodhgaya",                description: "After breakfast drive towards Bodhgaya (the place of Buddha's Enlightenment & the spiritual home of Buddhists). On the way, visit Nalanda, ancient university of the world.", overnight: "Bodhgaya", image: "/images/itineraries/footsteps-of-lord-buddha/day-11.jpg" },
      { day: 12, title: "Bodhgaya",                                   description: "After breakfast, visit the Mahabodhi Temple, inscribed as a UNESCO World Heritage Site — the temple is the place where Lord Buddha attained enlightenment. Within the temple complex, you will be taken to the Bodhi Tree under which the Lord gained enlightenment. The site is a major pilgrimage for Buddhists and is thronged by followers of Buddhism from all over the world. From there you will be visiting the Wat Thai Temple. The shrine is unique and the only Thai temple in India.", overnight: "Bodhgaya", image: "/images/itineraries/footsteps-of-lord-buddha/day-12.jpg" },
      { day: 13, title: "Bodhgaya → Varanasi",                        description: "On arrival in Varanasi, transfer to the hotel. Later in the evening, visit the river Ganges to witness the Evening Aarti Ceremony — a time when residents & priests come together in prayer in dedication to the Holy River Ganges. This is best witnessed sitting in traditional boats by the riverside, facing the banks of the river.", overnight: "Varanasi", image: "/images/itineraries/footsteps-of-lord-buddha/day-13.jpg" },
      { day: 14, title: "Varanasi",                                   description: "At dawn, re-visit the river Ganges. This time you witness personal worship on the banks of this Holy River. Over three miles in length, steps lead down from a steep bank to the sacred river. The time to see the ghats is early dawn when out of the morning mist, forms descend the steps, their numbers increasing by the minute until a silent multitude, lit by the sun's first rays, moves in the same direction to immerse itself in the holy stream and to salute the sun. These rituals remind one of the nature worship prevalent in India during the Aryan age, 3000 years ago. The ghats extend to almost four miles of riverbank. During this sightseeing, no monuments are visited. See the Bathing Ghats & Cremation Ghats. After the boat ride, walk through the narrow lanes of Varanasi. These narrow cobbled lanes have stories to tell with large numbers of humanity passing through them daily, all looking for 'Nirvana' — a release from the cycle of rebirth. Later, visit Sarnath — the Buddha preached his first sermon to five disciples at the Deer Park here, enshrining the principles of his teaching into laws. The Dhamek Stupa marks the location of a once resplendent monastery. A large complex of ruined monasteries covers the area north of the Stupa. Some of the buildings belong to the Kushan and Gupta period. The first monk communities probably settled here in the 3rd century BC. Near the Dhamek Stupa is a new monastery built by the Buddhist Mahabodhi Society. Afterwards, explore Varanasi — you will see the Bharat Mata Temple, dedicated to Mother India, which, instead of gods and goddesses, houses a relief map of India carved out of marble. Emperor Aurangazeb's Mosque built in the 17th century on the site of a Hindu Temple — the rear of the mosque reveals specimens of the ancient temple art of India. Vishwanath Temple (Golden Temple), erected by Rani Ahalyabai Holkar of Indore in 1776; the shikharas of the temple are gold plated. Visit the Durga (Goddess of Power) Temple, popularly known as the Monkey Temple because of hundreds of monkeys in the courtyard.", overnight: "Varanasi", image: "/images/itineraries/footsteps-of-lord-buddha/day-14.jpg" },
      { day: 15, title: "Varanasi → Delhi → Departure",               description: "After breakfast, transfer to the airport for a flight to Delhi. On arrival in Delhi, transfer to Delhi International Airport for your outbound flight and tour terminates. End of Tour.", overnight: "—", image: "/images/itineraries/footsteps-of-lord-buddha/day-15.jpg" },
    ],
    inclusions: [
      "Accommodation in 01 Double Room at the above-mentioned hotels or similar",
      "Meals as mentioned above",
      "All transfers and sightseeing by AC Toyota Crysta Car as per the program",
      "Prevailing Monument Entrance Fees",
      "Services of Local English / French Speaking Guide on sightseeing tours (different guides in each city)",
      "Cycle Rickshaw Ride in Old Delhi",
      "Morning & Evening Boat Ride on River Ganges in Varanasi",
      "Wi-fi access in the vehicle during traveling",
      "Unlimited drinking bottled water in the vehicle during traveling",
      "GST (Goods & Services Tax) as applicable",
    ],
    exclusions: [
      "Any domestic / international airfare",
      "Personal expenses (tips, laundry, beverages, telephone calls)",
      "Expenses caused by factors beyond control",
      "Medical or evacuation insurance",
      "Travel insurance",
      "Nepal visa fees and any border immigration costs",
    ],
    datesPrices: [
      "On the Footsteps of Lord Buddha",
      "Price Validity OCT 2026 – APR 2027",
      "Price on request — contact our travel desk for a tailored quote",
    ],
    notes: [
      "Blackout Period: Dec 20 – Jan 10 (not available)",
      "Festival Premium: Extra charges during major festivals",
      "Weather Clause: Customer bears costs for natural disruptions",
      "Force Majeure: Company not liable for conditions beyond control",
      "Tour crosses into Nepal at Lumbini — passport, valid visa, and immigration formalities required at the border",
    ],
    // NOTE: source doc's Signature Experience block was a template-copy of NE
    // India content (Botanical Garden, Tram Ride, etc) — not relevant to this
    // Buddhist Circuit itinerary. Left empty pending real entries from the user.
    signatureExperiences: [],
    // Images: local (Pexels + Wikimedia Commons, free-license) — see SOURCES.md in the image folder
    heroImage: "/images/itineraries/footsteps-of-lord-buddha/main-bg.jpg",
    overviewImage: "/images/itineraries/footsteps-of-lord-buddha/overview.jpg",
    mapImage: "https://ik.imagekit.io/libertyindia/itineraries/north-east/map.svg",
    coordinates: ITINERARY_MAP_ROUTES["footsteps-of-lord-buddha"],
    // Hotel images are representative luxury stand-ins — see SOURCES.md
    suggestedHotels: [
      { name: "The Claridges",           city: "Delhi",    image: "/images/itineraries/footsteps-of-lord-buddha/hotels/claridges-delhi.jpg" },
      { name: "Taj Mahal Lucknow",       city: "Lucknow",  image: "/images/itineraries/footsteps-of-lord-buddha/hotels/taj-lucknow.jpg" },
      { name: "Marasa Sarovar Portico",  city: "Bodhgaya", image: "/images/itineraries/footsteps-of-lord-buddha/hotels/marasa-bodhgaya.jpg" },
      { name: "Amritara Suryauday Haveli", city: "Varanasi", image: "/images/itineraries/footsteps-of-lord-buddha/hotels/suryauday-varanasi.jpg" },
    ],
  },

];
