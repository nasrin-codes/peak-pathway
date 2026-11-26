// ----Destination.jsx---- FIXED FOR ADMIN + Tailwind
// Now supports both local imports AND URL strings for admin-added items
import paris from '../assets/paris.jpg';
import grand_can from '../assets/grand_can.jpg';
import bambo from '../assets/bambo.jpg';
import maui from '../assets/maui.jpg';
import santorini from '../assets/santorini.jpg';
import nyc from '../assets/nyc.jpg';
import banff from '../assets/banff.jpg';
import stone from '../assets/stone.jpg';
import gate1 from '../assets/gate1.jpg';
import canyon from '../assets/canyon.jpg';
import k_hotel from '../assets/k_hotel.jpg';
import maui_stay from '../assets/maui_stay.jpg';
import santorini_stay from '../assets/santorini_stay.jpg';
import nyc_stay from '../assets/nyc_stay.jpg';
import banff_stay from '../assets/banff_stay.jpg';
import stone_stay from '../assets/stone_stay.jpg';
import gate2 from '../assets/gate2.jpg';
import grand_2 from '../assets/grand_2.jpg';
import kyoto_2 from '../assets/kyoto_2.jpg';
import maui_2 from '../assets/maui_2.jpg';
import santorini_2 from '../assets/santorini_2.jpg';
import liberty from '../assets/liberty.jpg';
import banff_2 from '../assets/banff_2.jpg';
import yellow from '../assets/yellow.jpg';
import coorg from '../assets/coorg.jpg';
import coorg_2 from '../assets/coorg_2.jpg';
import coorg_stay from '../assets/coorg_stay.jpg';
import fort from '../assets/fort.jpg';
import fort_2 from '../assets/fort_2.jpg';
import fort_stay from '../assets/fort_stay.jpg';
import goa from '../assets/goa.jpg';
import goa_2 from '../assets/goa_2.jpg';
import goa_stay from '../assets/goa_stay.jpg';

export const Destinations = [
  {
    id: "paris",
    title: "Romantic Getaway in Paris",
    type: "international",
    country: "France",
    season: "Spring",
    vibe: "Romantic",
    image: paris,
    imageList: [paris, gate1, gate2],
    excerpt: "Explore the city of lights, from iconic monuments to hidden cozy cafes.",
    description: "Paris offers an unmatched blend of history, art, and gastronomy. Walk along the Seine, visit world-class museums, and get lost in the charming streets of Montmartre.",
    highlights: ["Eiffel Tower Evening Light Show", "Louvre Museum Guided Tour", "Croissant Tasting in Le Marais"],
    days: 3,
    price: 180,
    rating: 4.9,
    stay: { image: gate1, image1: gate2, name: "Hotel Les Deux Gares", type: "Boutique Hotel", price: "$180/night", priceValue: 180, features: ["Free Wi-Fi", "Vintage Decor", "Near Metro Station"] },
    tripHighlights: [
      { stage: "01", title: "Seine River Evening Cruise", time: "7:00 PM - 9:00 PM", dur: "2h", desc: "Iconic lights cruise with champagne" },
      { stage: "02", title: "Montmartre Walking Tour", time: "10:00 AM - 12:00 PM", dur: "2h", desc: "Artists square and Sacré-Cœur" },
    ]
  },
  {
    id: "grand-canyon",
    title: "Adventure in the Grand Canyon",
    type: "domestic",
    country: "USA",
    season: "Autumn",
    vibe: "Adventure",
    image: grand_can,
    imageList: [grand_can, canyon, grand_2],
    excerpt: "A breathtaking journey through one of the world's natural wonders.",
    description: "Experience the immense scale of the Grand Canyon. Perfect for hikers, photographers, and nature lovers.",
    highlights: ["Bright Angel Trail Hike", "Sunset at Mather Point", "Helicopter Canyon Tour"],
    days: 4,
    price: 250,
    rating: 4.8,
    stay: { image: canyon, image1: grand_2, name: "El Tovar Hotel", type: "Historic Luxury Lodge", price: "$250/night", priceValue: 250, features: ["Canyon Views", "Fine Dining", "Inside the National Park"] },
    tripHighlights: [{ stage: "01", title: "Bright Angel Trail Hike", time: "6:00 AM", dur: "4h", desc: "Iconic descent with canyon views" }]
  },
  {
    id: "kyoto",
    title: "Cultural Immersion in Kyoto",
    type: "international",
    country: "Japan",
    season: "Spring",
    vibe: "Cultural",
    image: bambo,
    imageList: [bambo, k_hotel, kyoto_2],
    excerpt: "Step back in time with stunning temples, shrines, and bamboo forests.",
    description: "Kyoto represents the cultural heart of Japan.",
    highlights: ["Fushimi Inari Shrine Gates", "Arashiyama Bamboo Grove", "Traditional Tea Ceremony"],
    days: 4,
    price: 140,
    rating: 4.9,
    stay: { image: k_hotel, image1: kyoto_2, name: "Kyoto Ryokan Sawanoya", type: "Traditional Inn", price: "$140/night", priceValue: 140, features: ["Tatami Rooms", "Onsen Bath", "Authentic Breakfast Included"] },
    tripHighlights: []
  },
  {
    id: "maui",
    title: "Tropical Paradise in Maui",
    type: "domestic",
    country: "USA",
    season: "Spring",
    vibe: "Beach",
    image: maui,
    imageList: [maui, maui_stay, maui_2],
    excerpt: "Relax on golden sands and navigate the winding, scenic Road to Hana.",
    description: "Maui blends pristine ocean coastlines with vibrant volcanic nature parks.",
    highlights: ["Road to Hana Coastal Drive", "Haleakala National Park Sunrise", "Snorkeling at Molokini Crater"],
    days: 5,
    price: 420,
    rating: 4.7,
    stay: { image: maui_stay, image1: maui_2, name: "Wailea Beach Resort", type: "Oceanfront Luxury Resort", price: "$420/night", priceValue: 420, features: ["Infinity Pools", "Private Balconies", "On-site Luau Dinner"] },
    tripHighlights: []
  },
  {
    id: "santorini",
    title: "Sun-Drenched Cliffs of Santorini",
    type: "international",
    country: "Greece",
    season: "Autumn",
    vibe: "Romantic",
    image: santorini,
    imageList: [santorini, santorini_stay, santorini_2],
    excerpt: "Witness spectacular Mediterranean sunsets behind blue-domed churches.",
    description: "Carved straight out of ancient active volcanic cliffs, Santorini offers sweeping ocean vistas.",
    highlights: ["Sunset Catamaran Ocean Cruise", "Oia Village Cliff Walk", "Ancient Thera Archaeological Tour"],
    days: 5,
    price: 510,
    rating: 4.9,
    stay: { image: santorini_stay, image1: santorini_2, name: "Grace Hotel Auberge", type: "Luxury Boutique Cave Hotel", price: "$510/night", priceValue: 510, features: ["Caldera Views", "Heated Private Pools", "Fine Mediterranean Dining"] },
    tripHighlights: [
      { stage: "01", title: "Sunset Catamaran Ocean Cruise", time: "5:00 PM - 8:30 PM", dur: "3.5h", desc: "Sail the caldera with open bar & Greek BBQ" },
      { stage: "02", title: "Oia Village Cliff Walk", time: "9:00 AM - 11:00 AM", dur: "2h", desc: "Photographer-led walk through blue domes" },
      { stage: "03", title: "Ancient Thera Archaeological Tour", time: "10:00 AM - 1:00 PM", dur: "3h", desc: "Private guide through 9th century BC ruins" },
    ]
  },
  {
    id: "coorg",
    title: "Chilly Coffee Plantation Luxury in Coorg",
    type: "domestic",
    country: "INDIA, Karnataka",
    season: "Monsoon / Winter",
    vibe: "Cultural",
    image: coorg,
    imageList: [coorg, coorg_stay, coorg_2],
    excerpt: "Live inside a 300-acre active coffee estate with private luxury plunge pools.",
    description: "Evolve Back Coorg transports you into the fragrant world of coffee and spice plantations.",
    highlights: ["Private Plantation Walking Tour", "Kodava Culinary Masterclass", "Coracle Boat Ride on River Cauvery"],
    days: 3,
    price: 25000,
    rating: 4.8,
    stay: { image: coorg_stay, image1: coorg_2, name: "Evolve Back, Coorg", type: "Heritage Lily Pool Villa", price: "₹25,000/night", priceValue: 25000, features: ["Private Plunge Pool", "Courtyard Overlooking Lily Ponds", "Personal Butler"] },
    tripHighlights: []
  },
  {
    id: "nyc",
    title: "Urban Skyline Exploration in NYC",
    type: "domestic",
    country: "USA",
    season: "Autumn",
    vibe: "Cultural",
    image: nyc,
    imageList: [nyc, nyc_stay, liberty],
    excerpt: "Immerse yourself in Broadway lights, museums, and leaf-peeping in Central Park.",
    description: "New York City offers non-stop culture, style, and iconic skylines.",
    highlights: ["Top of the Rock Observation Deck", "Central Park Cycling Tour", "Broadway Theatre Evening Show"],
    days: 4,
    price: 290,
    rating: 4.6,
    stay: { image: nyc_stay, image1: liberty, name: "The Knickerbocker Hotel", type: "Modern Luxury City Hotel", price: "$290/night", priceValue: 290, features: ["Rooftop Cocktail Lounge", "Steps from Times Square", "Fitness Center"] },
    tripHighlights: []
  },
  {
    id: "neemrana-fort-palace",
    title: "Royal Heritage and Fort-Palace History",
    type: "domestic",
    country: "INDIA, Rajasthan",
    season: "Winter",
    vibe: "Cultural",
    image: fort,
    imageList: [fort, fort_stay, fort_2],
    excerpt: "Sleep in a 15th-century historical fort carved directly into the Rajasthani hillsides.",
    description: "Neemrana Fort-Palace is a vibrant 15th-century heritage property spread across twelve tiers.",
    highlights: ["Maha-Aarti & Cultural Evening", "Zip-Lining Over Historic Fort Ruins", "Vintage Car Rides"],
    days: 2,
    price: 6000,
    rating: 4.7,
    stay: { image: fort_stay, image1: fort_2, name: "Neemrana Fort-Palace", type: "Royal Luxury Palace Suite", price: "₹6,000/night", priceValue: 6000, features: ["Jharokha Balcony", "Antique Furniture", "Hill-View Terrace"] },
    tripHighlights: []
  },
  {
    id: "banff",
    title: "Alpine Lakes of Banff",
    type: "international",
    country: "Canada",
    season: "Autumn",
    vibe: "Trek",
    image: banff,
    imageList: [banff, banff_stay, banff_2],
    excerpt: "Canoe across bright turquoise waters backed by towering snow-capped peaks.",
    description: "Nestled high inside the Canadian Rockies, Banff National Park is an outdoor wonderland.",
    highlights: ["Canoeing on Lake Louise", "Sulfur Mountain Cable Car Ride", "Johnston Canyon Ice Walk"],
    days: 4,
    price: 450,
    rating: 4.9,
    stay: { image: banff_stay, image1: banff_2, name: "Fairmont Banff Springs", type: "Historic Alpine Castle Resort", price: "$450/night", priceValue: 450, features: ["Mineral Hot Pools", "Championship Golf Course", "Full-service Spa"] },
    tripHighlights: []
  },
  {
    id: "goa-taj-exotica",
    title: "Mediterranean Luxury on Benaulim Beach",
    type: "domestic",
    country: "INDIA, Goa",
    season: "Winter / Spring",
    vibe: "Beach",
    image: goa,
    imageList: [goa, goa_stay, goa_2],
    excerpt: "Relax in a sprawling 56-acre Mediterranean-style oasis along a private beach stretch.",
    description: "Taj Exotica Resort & Spa sits on the southwest coast of Goa overlooking the Arabian Sea.",
    highlights: ["Private Beach Sunset Dining", "J Wellness Sanctuary Ayurvedic Therapies", "9-Hole Executive Golf Green"],
    days: 3,
    price: 22000,
    rating: 4.8,
    stay: { image: goa_stay, image1: goa_2, name: "Taj Exotica Resort & Spa, Goa", type: "Luxury Mediterranean Villa", price: "₹22,000/night", priceValue: 22000, features: ["Private Verandah", "Sea-Facing Rain Shower", "24-Hour Butler"] },
    tripHighlights: []
  },
  {
    id: "yellowstone",
    title: "Geysers and Wildlife of Yellowstone",
    type: "domestic",
    country: "USA",
    season: "Spring",
    vibe: "Adventure",
    image: stone,
    imageList: [stone, stone_stay, yellow],
    excerpt: "Watch dramatic thermal geysers erupt and spot roaming herds of wild bison.",
    description: "As the world's first national park, Yellowstone is a massive volcanic ecosystem.",
    highlights: ["Old Faithful Geyser Eruption", "Grand Prismatic Spring Overlook", "Lamar Valley Wildlife Safari"],
    days: 3,
    price: 210,
    rating: 4.7,
    stay: { image: stone_stay, image1: yellow, name: "Old Faithful Inn", type: "Rustic Historic Log Lodge", price: "$210/night", priceValue: 210, features: ["Massive Stone Fireplace", "Next to Old Faithful", "Guided Historical Tours"] },
    tripHighlights: []
  },
];