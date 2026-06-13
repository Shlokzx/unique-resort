/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Room, Facility, MenuItem, GalleryPhoto, Testimonial } from './types';

export const RESORT_INFO = {
  name: "Unique Resort & Lifestyle",
  tagline: "The Lush Green Lap of Luxury",
  phone: "02632 241 111",
  address: "Next to MANAV SEVA TRUST, Bhagod, Valsad, Gujarat 396020",
  instagram: "unique_resort_lifestyle",
  instagramUrl: "https://www.instagram.com/unique_resort_lifestyle",
  email: "reservations@uniqueresortlifestyle.com",
  coordinates: {
    lat: 20.5796,
    lng: 72.9079
  },
  amenitiesCount: "25+",
  roomsCount: "60+",
  established: "2024"
};

export const FACILITIES: Facility[] = [
  {
    id: "indoor_pool",
    name: "Indoor Swimming Pool",
    icon: "GlassWater",
    image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80",
    description: "Our signature temperature-controlled indoor pool features elegant teal mosaics, warm linear spotlights, and premium loungers. A serene oasis for year-round recreation and aquatic therapy.",
    timing: "07:00 AM - 09:00 PM",
    highlight: "Temperature Controlled & Safe Depth for Kids"
  },
  {
    id: "restaurant",
    name: "Signature Restaurant",
    icon: "UtensilsCrossed",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    description: "An elegant, high-ceilinged culinary destination with custom brass wave chandeliers, rich velvet booth seating, and a grand lotus-pond mural. Serving progressive Indian, Traditional Gujrati delicacies, and global entrees.",
    timing: "11:00 AM - 11:00 PM",
    highlight: "Curated Gujrati Thali & Live Buffet Counters"
  },
  {
    id: "game_zone",
    name: "Arcade and Game Zone",
    icon: "Gamepad2",
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80",
    description: "A dynamic indoor recreation hub complete with premium billiards tables, air hockey, high-end console gaming stations, board games, and virtual sports simulators for absolute family fun.",
    timing: "09:00 AM - 10:00 PM",
    highlight: "State-of-the-Art Play Stations & Pool Table"
  },
  {
    id: "spa",
    name: "Pure Opulence Wellness Spa",
    icon: "Sparkles",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
    description: "Indulge in holistic therapies, authentic Ayurvedic massages, and rejuvenating facials delivered by expert therapists using organic essential oils. Includes dedicated steam and sauna chambers.",
    timing: "08:00 AM - 08:00 PM",
    highlight: "Therapeutic Ayurvedic & Swedish Massages"
  },
  {
    id: "rooms",
    name: "Ultra-Luxury Suites & Rooms",
    icon: "BedDouble",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
    description: "Exquisite accommodations designed with rich top-grain leather headboards, premium Italian marble bath suites, fine timber paneling, and automated climate control for the ultimate rest.",
    timing: "24-Hour Room Service",
    highlight: "High-threadcount Linens & Private Balconies"
  },
  {
    id: "movie_theatre",
    name: "Private Cinema Theatre",
    icon: "Film",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80",
    description: "A state-of-the-art acoustic mini-theatre with plush electric leather recliners, massive custom 4K screens, and Dolby Atmos cinematic sound. Perfect for hostings or standard show screenings.",
    timing: "02:00 PM - 11:00 PM",
    highlight: "Ultra-comfy Recliners & Dolby Surround Sound"
  },
  {
    id: "garden_cafe",
    name: "The Canopy Garden Cafe",
    icon: "Coffee",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80",
    description: "Cozy open-air garden cafe sheltered by majestic shade trees, featuring beautiful ambient hanging bulb tents, stone paths, and a flowing water-stream. Ideal for artisanal espresso and light bites.",
    timing: "04:00 PM - 02:00 AM",
    highlight: "Late-night Outdoor Ambience & Handcrafted Brews"
  }
];

export const ROOMS: Room[] = [
  {
    id: "royal_suite",
    name: "Royal Crown Suite",
    type: "suite",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1250&q=80",
    description: "The epitome of resort luxury. Features a massive master bedroom with a handcrafted leather visual headboard, distinct living lounge area, high-end writing desk, and custom bathroom with soaking tub.",
    pricePerNight: 9500,
    size: "650 sq ft",
    occupancy: "3 Adults + 1 Child",
    bedType: "King Size Imperial Bed",
    amenities: ["Complimentary Mini-Bar", "Private Balcony", "Smart UHD TV with Theatre Mode", "Jacuzzi", "Premium Espresso Machine", "Luxury Swan Welcome Art"],
    featured: true
  },
  {
    id: "luxury_deluxe",
    name: "Orchard Deluxe Room",
    type: "deluxe",
    image: "/src/assets/images/orchard_deluxe_room_1781320659591.jpg",
    description: "Beautifully lit deluxe room overlooking the lush resort manicured lawns. Designed with soothing earth tones, premium timber wood details, writing desk, and elegant custom seating options.",
    pricePerNight: 6500,
    size: "450 sq ft",
    occupancy: "2 Adults + 1 Child",
    bedType: "Comfort Queen Pillow-top",
    amenities: ["High-speed Wi-Fi", "Lawn View", "Individual Climate Control", "Luxury Bathrobes", "Organic Bath Amenities"],
    featured: true
  },
  {
    id: "unique_villa",
    name: "Premium Duplex Villa",
    type: "villa",
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1250&q=80",
    description: "A private double-story luxury sanctuary. Offers an ground floor lounge alongside a personal pathway, leading to a majestic floating master bedroom suite with continuous views of the water pond.",
    pricePerNight: 14000,
    size: "1200 sq ft",
    occupancy: "4 Adults + 2 Children",
    bedType: "2 Royal King Beds",
    amenities: ["Private Courtyard", "In-villa Dining Server", "Dedicated Villa Host", "Private Plunge Access", "Premium Sound Station", "Express Check-in"],
    featured: true
  },
  {
    id: "executive_suite",
    name: "Lifestyle Executive Room",
    type: "executive",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1250&q=80",
    description: "Tailored for business executives and modern creators seeking a highly refined environment. Includes a state-of-the-art office work table, high speed fiber and lounge chair with pool visibility.",
    pricePerNight: 7500,
    size: "520 sq ft",
    occupancy: "2 Adults",
    bedType: "Super King Orthopedic",
    amenities: ["Ergonomic Workspace", "Interactive IPTV", "Valet Parking Access", "Espresso Pod System", "Soundproof Glazing Windows"],
    featured: false
  }
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "m1",
    name: "Royal Gujarati Heritage Thali",
    category: "main",
    description: "Authentic Kathiyawadi & Surati specialties including local seasonal subjis, dal, premium hand-rolled Rotis, kadhi, bajra no rotlo, farsan, and special house shrikhand.",
    price: "₹650",
    tag: "Traditional Gujrati"
  },
  {
    id: "m2",
    name: "Wood-fired Paneer Tikka Laziz",
    category: "main",
    description: "Our signature high-grade fresh cottage cheese cubes slow-grilled in a clay tandoor clay oven, layered in a rich roasted cashew and organic tomato gravy.",
    price: "₹450",
    tag: "Chef Special"
  },
  {
    id: "m3",
    name: "The Canopy Club Club Sandwich",
    category: "breakfast",
    description: "Layered artisanal country sourdough with grilled seasonal squashes, organic cherry tomatoes, butter crisp lettuce, and dynamic house pesto spread. Served with herbed fries.",
    price: "₹380",
    tag: "Refreshed"
  },
  {
    id: "m4",
    name: "Organic Honey-Glazed Rose Shrikhand",
    category: "desserts",
    description: "Thick double-strained organic yogurt sweetened with native wild forest honey, real hand-crushed rose petals, and dusted with green pistachios and premium saffron threads.",
    price: "₹280",
    tag: "Traditional Gujrati"
  },
  {
    id: "m5",
    name: "Artisanal Mint Avocado Cooler",
    category: "garden-beverages",
    description: "Refreshingly shaken cold blend of fresh organic avocados, Valsad garden sweet mint, cooling coconut milk, raw local sugar, and shaved farm ice.",
    price: "₹220",
    tag: "Organic"
  },
  {
    id: "m6",
    name: "Valsadhi Mango Saffron Rabdi",
    category: "desserts",
    description: "Slow-reduced milk pudding blended with fresh pulp of authentic Valsadhi Alphonso mangoes and infused with selected Kashmiri saffron strands during sunset.",
    price: "₹320",
    tag: "Chef Special"
  }
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "gall_lobby_timber",
    title: "High Lofted Lobby",
    category: "lobby",
    image: "/src/assets/images/high_lifted_lobby_1781320692515.jpg",
    description: "Magnificent entrance lobby looking up at high-lofted timber roof framework, accented with delicate floating golden leaf pendant lights overhead."
  },
  {
    id: "gall_fountain_lobby",
    title: "Grande Lobby Water Fountain",
    category: "lobby",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    description: "Signature timber block fountain overflowing with crystalline water on smooth river pebbles at the entry vestibule, decorated with premium copper floral arrangements."
  },
  {
    id: "gall_dining_lounge",
    title: "Specialty Dining Salon",
    category: "dining",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    description: "Warm crimson-toned dining furniture with custom ceiling-integrated wave light structures, custom velvet armchairs, and handmade textured mural panels."
  },
  {
    id: "gall_buffet_spread",
    title: "Delicacies Buffet Layout",
    category: "dining",
    image: "/src/assets/images/delicacies_buffet_layout_1781320710758.jpg",
    description: "A showcase of organic continental elements, rich whole breads, warm hand-kneaded flatbread rolls, on heavy custom mahogany display stands."
  },
  {
    id: "gall_royal_suite",
    title: "Royal Suite Luxury",
    category: "rooms",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
    description: "Imperial bedrooms showcasing white swan celebratory towel origami, custom walnut leather-padded wall structures, and indirect warm glowing fixtures."
  },
  {
    id: "gall_indoor_pool_green",
    title: "The Jade Indoor Heated Pool",
    category: "pool",
    image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80",
    description: "Tiled temperature-controlled luxury indoor swimming pool, glowing in jade green undertones under linear lights, styled with a grand privacy wall paneling."
  },
  {
    id: "gall_pond_courtyard",
    title: "The Mirror Pond Courtyard",
    category: "outdoors",
    image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200&q=80",
    description: "Open courtyard designed with a beautiful circular sunken stone bench bordering a serene water pond and bubbling waterfalls at sunset."
  },
  {
    id: "gall_aerial_overview",
    title: "The Resort Estate Aerial View",
    category: "outdoors",
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80",
    description: "Stunning wide-angle aerial shot displaying lush manicured grasslands on the left, running ponds, tennis court recreation areas, and the elegant resort canopy framework."
  },
  {
    id: "gall_garden_cabanas",
    title: "The Radiant Cabana Lawn",
    category: "outdoors",
    image: "/src/assets/images/radiant_cabana_lawn_1781320729645.jpg",
    description: "Large peaked garden canopy gazebos sitting on pristine emerald-green fields under dynamic golden accent fixtures, inviting night conversations."
  },
  {
    id: "gall_fine_dining_table",
    title: "Signature Outdoor Soirée",
    category: "dining",
    image: "/src/assets/images/signature_outdoor_soiree_1781320746299.jpg",
    description: "A gorgeous private dinner table layout dressed with romantic silver candelabras and flickering organic wax candles on manicured green gardens."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Dr. Anish Patel",
    location: "Surat, Gujarat",
    rating: 5,
    feedback: "Unique Resort & Lifestyle is a hidden jewel in Valsad! The indoor heated pool was exceptionally maintained, and the children absolutely loved the Movie Theatre and massive Game Zone. The staff was incredibly warm. The traditional Gujarati specialities in the restaurant were mouthwatering.",
    date: "May 2026"
  },
  {
    id: "t2",
    name: "Meera Deshmukh",
    location: "Mumbai, Maharashtra",
    rating: 5,
    feedback: "The 'Lush Green Lap of Luxury' is not just a tagline—it is standard practice. The architectural lofted ceiling is breathtaking. We spent our evenings in the radiant garden-cabanas with ambient wind lanterns. Pure bliss, just next to Manav Seva Trust.",
    date: "June 2026"
  },
  {
    id: "t3",
    name: "Hardik Goswami",
    location: "Ahmedabad, Gujarat",
    rating: 5,
    feedback: "Sensational weekend stay. The Royal Suite had magnificent towel swan craft and a grand leather headboard just like their online photos. Extremely responsive room services, lush private garden layouts, and highly secure parking spaces.",
    date: "April 2026"
  }
];

export const FAQS = [
  {
    question: "What is the exact location of Unique Resort & Lifestyle?",
    answer: "We are nestled in a peaceful oasis in Valsad, Gujarat, conveniently located next to the MANAV SEVA TRUST, Bhagod, Valsad, Gujarat 396020. Our peaceful estate is surrounded by rich nature."
  },
  {
    question: "What are the timings of the Indoor Swimming Pool and Garden Cafe?",
    answer: "Our Jade Indoor Heated Pool is open from 07:00 AM to 09:00 PM under expert lifeguard presence. The open-air Canopy Garden Cafe serves outstanding late-night beverages and treats from 04:00 PM to 02:00 AM."
  },
  {
    question: "Is there an advanced booking required for the Private Movie Theatre?",
    answer: "Our Private Movie Theatre showcases popular blockbusters daily for guests. However, you can book priority slots or private family family screenings at the reception desk or via our in-house intercom."
  },
  {
    question: "How do I host private events or garden celebrations on your lawns?",
    answer: "We have multiple beautifully landscaped garden platforms and peak-accent cabanas. You can coordinate customized packages with our dedicated event planner via call on 02632 241 111 or by using our custom booking inquiry panel below."
  }
];
