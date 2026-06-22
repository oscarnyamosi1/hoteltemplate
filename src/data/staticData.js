export const ROOMS = [
  {
    id: 1, name: "Presidential Suite", type: "suite", pricePerNight: 12000, capacity: 4, available: true, featured: true,
    imageUrl: "/pictures/suite.webp" || "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    images: ["https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80","https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80","https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&q=80"],
    amenities: ["Ocean View","Private Pool","24hr Butler","King Bed","Spa Bath","Gourmet Minibar","Outdoor Terrace","Wine Cellar"],
    size: "180m²", description: "The Presidential Suite represents the absolute pinnacle of luxury at Mevrose. Panoramic ocean views from every room, a private infinity pool, personal butler service, and an exclusive dining terrace curated by our Head of Design.",
  },
  {
    id: 2, name: "Ocean Villa", type: "villa", pricePerNight: 240000, capacity: 6, available: true, featured: true,
    imageUrl: "/pictures/unnamed (1).webp" || "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?w=800&q=80",
    images: ["https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?w=1200&q=80","https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&q=80","https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80"],
    amenities: ["Private Beach","Infinity Pool","Private Chef","Three Bedrooms","Sunset Terrace","Personal Concierge"],
    size: "320m²", description: "A private sanctuary over the water with its own stretch of beach, infinity pool, and dedicated chef. Perfect for families or groups seeking the ultimate Kisii escape.",
  },
  {
    id: 3, name: "Deluxe Overwater", type: "deluxe", pricePerNight: 65000, capacity: 2, available: true, featured: true,
    imageUrl: "/pictures/unnamed (2).webp" || "https://images.unsplash.com/photo-1439130490301-25e322d88054?w=800&q=80",
    images: ["https://images.unsplash.com/photo-1439130490301-25e322d88054?w=1200&q=80","https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=80","https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200&q=80"],
    amenities: ["Glass Floor","Water Slide","Snorkel Kit","King Bed","Outdoor Shower","Direct Lagoon Access"],
    size: "95m²", description: "Wake up above turquoise waters in our iconic overwater bungalow. Step down to the lagoon from your private deck, or peer through the glass floor at the marine life below.",
  },
  {
    id: 4, name: "Garden Deluxe", type: "deluxe", pricePerNight: 42000, capacity: 2, available: true, featured: false,
    imageUrl: "/pictures/unnamed (3).webp" || "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80",
    images: ["https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&q=80","https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80"],
    amenities: ["Garden View","Rain Shower","Mini Bar","King Bed","Private Terrace"],
    size: "65m²", description: "Nestled in lush tropical gardens, this intimate retreat offers seclusion and natural beauty. The perfect base for couples seeking tranquility.",
  },
  {
    id: 5, name: "Family Beach Villa", type: "family", pricePerNight: 150000, capacity: 6, available: true, featured: false,
    imageUrl: "/pictures/unnamed (4).webp" || "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80",
    images: ["https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&q=80","https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80"],
    amenities: ["Private Pool","Kids Room","Beach Access","Bunk Beds","Outdoor Kitchen","Game Zone"],
    size: "220m²", description: "Designed for families who want it all — a private pool, a dedicated kids room, and direct beach access. Create memories that last a lifetime.",
  },
  {
    id: 6, name: "Lagoon Bungalow", type: "standard", pricePerNight: 32000, capacity: 2, available: true, featured: false,
    imageUrl: "/pictures/unnamed (5).webp" || "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
    images: ["https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80","https://images.unsplash.com/photo-1439130490301-25e322d88054?w=1200&q=80"],
    amenities: ["Lagoon View","Outdoor Shower","Kayak","Queen Bed","Hammock"],
    size: "55m²", description: "Intimate and beautifully appointed, the Lagoon Bungalow is your gateway to a simple, soulful island life. Paddle out from your own jetty.",
  },
];

export const GALLERY = [
  { id: 1, title: "Presidential Suite", category: "rooms", imageUrl: "/pictures/suite.webp" || "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80" },
  { id: 2, title: "Infinity Pool", category: "amenities", imageUrl: "/pictures/unnamed (7).webp" || "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=80" },
  { id: 3, title: "Fine Dining", category: "dining", imageUrl: "/pictures/unnamed (8).webp" || "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80" },
  { id: 4, title: "Private Conference", category: "rooms", imageUrl: "/pictures/unnamed (12).webp" || "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80" },
  { id: 5, title: "Ocean Villa", category: "rooms", imageUrl: "/pictures/unnamed (12).webp" || "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?w=1200&q=80" },
  { id: 6, title: "Spa Treatment", category: "amenities", imageUrl: "/pictures/unnamed (14).webp" || "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200&q=80" },
  { id: 7, title: "Water Sports", category: "activities", imageUrl: "/pictures/unnamed (25).webp" || "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&q=80" },
  { id: 8, title: "Sunset Bar", category: "dining", imageUrl: "/pictures/unnamed (27).webp" || "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&q=80" },
  { id: 9, title: "Overwater Bungalow", category: "rooms", imageUrl: "/pictures/unnamed (29).webp" ||"https://images.unsplash.com/photo-1439130490301-25e322d88054?w=1200&q=80" },
  { id: 10, title: "Coral Reef", category: "activities", imageUrl: "/pictures/unnamed (30).webp" || "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=1200&q=80" },
  { id: 11, title: "Aerial View", category: "resort", imageUrl: "/pictures/unnamed (31).webp" || "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=1200&q=80" },
  { id: 12, title: "Night Sky", category: "resort", imageUrl: "/pictures/unnamed (32).webp" || "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=80" },
];

export const EVENTS = [
  { id: 1, title: "Kisii Sunset Gala", date: "2026-07-15", location: "Beach Terrace", capacity: 80, description: "An elegant evening of fine dining, live music and dancing beneath the stars.", imageUrl: "https://images.unsplash.com/photo-1519741347686-c1e0aadf4611?w=800&q=80", featured: true, category: "gala" },
  { id: 2, title: "Full Moon Yoga Retreat", date: "2026-07-21", location: "Overwater Platform", capacity: 20, description: "A guided sunrise yoga session with expert instructors as the full moon sets over the ocean.", imageUrl: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80", featured: false, category: "wellness" },
  { id: 3, title: "Chef's Table: Ocean to Table", date: "2026-08-05", location: "The Reef Restaurant", capacity: 12, description: "An exclusive 7-course tasting menu prepared by Executive Chef Henri Laurent, paired with sommelier-curated wines.", imageUrl: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80", featured: true, category: "dining" },
  { id: 4, title: "Coral Reef Dive Experience", date: "2026-08-12", location: "North Reef", capacity: 10, description: "PADI-guided dive through our private coral restoration zone with our resident marine biologist.", imageUrl: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=800&q=80", featured: false, category: "adventure" },
  { id: 5, title: "Kisii Cultural Evening", date: "2026-08-20", location: "Cultural Pavilion", capacity: 60, description: "Traditional Bodu Beru drumming, Kisii storytelling and an authentic island feast.", imageUrl: "https://images.unsplash.com/photo-1555921015-5532091f6026?w=800&q=80", featured: false, category: "culture" },
];

export const PACKAGES = [
  { id: 1, name: "Honeymoon Escape", category: "romance", price: 38000, originalPrice: 48000, imageUrl: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80", inclusions: ["Ocean Villa 3 nights","Couples Spa","Private Candlelit Dinner","Champagne on Arrival","Sunset Cruise"], duration: "3 nights", featured: true, description: "The ultimate romantic gateway, curated for two." },
  { id: 2, name: "Wellness Retreat", category: "wellness", price: 22000, originalPrice: 29000, imageUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80", inclusions: ["Deluxe Room 5 nights","Daily Spa Treatment","Yoga at Sunrise","Holistic Nutrition Menu"], duration: "5 nights", featured: true, description: "Restore mind, body and soul by the ocean." },
  { id: 3, name: "Family Paradise", category: "family", price: 28000, originalPrice: 36000, imageUrl: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80", inclusions: ["Family Suite 4 nights","Kids Club Access","Water Sports Pack","Cultural Excursion"], duration: "4 nights", featured: true, description: "Create unforgettable memories together." },
  { id: 4, name: "Explorer's Week", category: "adventure", price: 31000, originalPrice: 40000, imageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80", inclusions: ["Garden Suite 7 nights","Diving Certification","Fishing Trips","Island Hopping"], duration: "7 nights", featured: false, description: "Discover kisii like never before." },
  { id: 5, name: "Gourmet Journey", category: "dining", price: 15000, originalPrice: 19000, imageUrl: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80", inclusions: ["Overwater Suite 3 nights","Chef's Table Experience","Wine Pairing Dinner","Cooking Class"], duration: "3 nights", featured: false, description: "A celebration of world-class cuisine." },
  { id: 6, name: "Island Weekender", category: "getaway", price: 9500, originalPrice: 12000, imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80", inclusions: ["Standard Room 2 nights","Full Breakfast Daily","Snorkelling Pack","Beach Cabana"], duration: "2 nights", featured: false, description: "A perfect short escape to paradise." },
];

export const TESTIMONIALS = [
  { id: 1, guestName: "Sophie Laurent", rating: 5, comment: "An unparalleled experience. Every detail was attended to with such grace and precision.", stayDate: "April 2025", roomType: "Ocean Villa" },
  { id: 2, guestName: "Marcus Chen", rating: 5, comment: "The overwater bungalow was a dream. Waking up to the sound of the ocean beneath you is something I'll carry forever.", stayDate: "March 2025", roomType: "Deluxe Overwater" },
  { id: 3, guestName: "Isabelle Moreau", rating: 5, comment: "We celebrated our anniversary here and it was beyond anything we imagined. Absolute perfection.", stayDate: "February 2025", roomType: "Presidential Suite" },
];

export const BLOG_POSTS = [
  { id: 1, title: "The Art of the Perfect Kisii Sunset", slug: "maldivian-sunset", excerpt: "There is a ritual here. Every evening at Mevrose, as the sun begins its descent, guests gather at the shoreline. This is what we live for.", content: "There is a ritual here. Every evening at Mevrose, as the sun begins its descent, guests gather at the shoreline. The sky transforms through shades of amber, rose, and deep violet. Staff prepare the signature sunset cocktails — a blend of local passion fruit and aged rum — and the day dissolves into something unforgettable.", imageUrl: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=1200&q=80", category: "Resort", author: "Mevrose Team", publishedAt: "2026-05-20", published: true, featured: true },
  { id: 2, title: "Inside the Presidential Suite: A World of Its Own", slug: "presidential-suite-guide", excerpt: "What does it feel like to live above the ocean, waited on by your own personal butler? We take you inside.", content: "The Presidential Suite at Mevrose isn't just a room — it's a statement. At 180m², it occupies the prime position on the resort's main jetty, commanding 270-degree views of the lagoon. Your personal butler, trained in London and Zurich, anticipates your every need.", imageUrl: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80", category: "Rooms", author: "Editorial Team", publishedAt: "2026-05-10", published: true, featured: false },
  { id: 3, title: "The Reef Beneath Us: Marine Conservation at Mevrose", slug: "reef-conservation", excerpt: "Our coral restoration programme has replanted over 2,000 coral fragments since 2023. Here's how we do it — and how you can help.", content: "Mevrose sits atop one of the most biodiverse coral ecosystems in the northern Kenya. We take that responsibility seriously. Our in-house marine biologist, Dr Amira Rasheed, leads a coral nursery that guests can visit, learn from, and contribute to during their stay.", imageUrl: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=1200&q=80", category: "Sustainability", author: "Dr Amira Rasheed", publishedAt: "2026-04-28", published: true, featured: false },
  { id: 4, title: "Dining at The Reef: A Chef's Perspective", slug: "dining-chefs-perspective", excerpt: "Executive Chef Henri Laurent on sourcing ingredients from local fishermen, the art of ocean-to-plate cooking, and what inspires him.", content: "Chef Henri Laurent grew up in Lyon but found his true calling in kisii. 'The ocean changes every day,' he says, standing at the edge of the jetty at dawn, watching the fishermen return. 'That unpredictability is the best ingredient I have.'", imageUrl: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80", category: "Dining", author: "Chef Henri Laurent", publishedAt: "2026-04-15", published: true, featured: false },
];

export const FAQS = [
  { id: 1, question: "How do I reach Mevrose Resort?", answer: "Mevrose is accessible by a 25-minute seaplane transfer from Malé International Airport, or a 45-minute speedboat journey. We arrange all transfers — simply provide your flight details when booking.", category: "Getting Here", active: true, sortOrder: 1 },
  { id: 2, question: "What is the check-in and check-out time?", answer: "Check-in is from 2:00 PM and check-out is at 12:00 PM (noon). Early check-in and late check-out may be arranged subject to availability — please contact us in advance.", category: "Arrival", active: true, sortOrder: 2 },
  { id: 3, question: "Is Mevrose suitable for families with children?", answer: "Absolutely. Our Family Beach Villa and dedicated Kids Club make Mevrose a paradise for families. Children over 4 are welcome across all resort areas. We provide cots, high chairs, and a curated menu for younger guests.", category: "Family", active: true, sortOrder: 3 },
  { id: 4, question: "What dining options are available?", answer: "Mevrose offers four dining experiences: The Reef (fine dining), The Lagoon Bar & Grill (casual), The Overwater Breakfast Pavilion, and in-villa private dining. All dietary requirements are catered for with advance notice.", category: "Dining", active: true, sortOrder: 4 },
  { id: 5, question: "Are all meals included in the room rate?", answer: "Room rates are on a bed-and-breakfast basis by default. We offer half-board and full-board upgrades, as well as all-inclusive packages. Please enquire at booking for current package pricing.", category: "Dining", active: true, sortOrder: 5 },
  { id: 6, question: "What activities are available on the resort?", answer: "Guests enjoy snorkelling, PADI-certified diving, kayaking, stand-up paddleboarding, sunset dolphin cruises, guided fishing trips, island hopping, yoga, and a full spa menu. Most activities are complimentary; specialist excursions are priced separately.", category: "Activities", active: true, sortOrder: 6 },
  { id: 7, question: "What is the cancellation policy?", answer: "Cancellations made more than 30 days before arrival receive a full refund. Cancellations within 30–14 days are charged 50% of the total booking value. Cancellations within 14 days are non-refundable. We strongly recommend travel insurance.", category: "Booking", active: true, sortOrder: 7 },
  { id: 8, question: "Is there Wi-Fi at the resort?", answer: "Yes — high-speed fibre Wi-Fi is available throughout the resort and in all villas. For those who prefer to fully disconnect, we also offer a Digital Detox package with curated offline experiences.", category: "Amenities", active: true, sortOrder: 8 },
];

export const DEFAULT_SETTINGS = {
  company_name: "Mevrose Hotel & Resort",
  company_identity:"Hotel & Resort",
  company_initial:"M",
  tagline:"Where luxury meets quality",
  email: "oscarnyamosi2@gmail.com",
  phone: "+254 795 404 843",
  address: "Bosongo Kisii, Republic of Kenya",
  whatsapp_numbers: "+254 795 404 843",
  logo_url: "",
  instagram_url: "https://instagram.com/mevroseresort",
  facebook_url: "https://facebook.com/mevroseresort",
  twitter_url: "https://twitter.com/mevroseresort",
};

export const BOOKINGS = [
  { id: 1, guestName: "Oscar Nymosi", roomType: "Ocean Villa", checkIn: "2026-06-06", checkOut: "2026-06-12", totalPrice: 480000, status: "confirmed", bookingReference: "BKZ-001" },
  { id: 2, guestName: "Marcus Omariba", roomType: "Deluxe Overwater", checkIn: "2026-06-06", checkOut: "2026-06-09", totalPrice: 195000, status: "confirmed", bookingReference: "BKZ-002" },
  { id: 3, guestName: "The Lerosho Family", roomType: "Family Beach Villa", checkIn: "2026-06-06", checkOut: "2026-06-13", totalPrice: 1050000, status: "pending", bookingReference: "BKZ-003" },
  { id: 4, guestName: "Isabelle Bitutu", roomType: "Presidential Suite", checkIn: "2026-06-10", checkOut: "2026-06-15", totalPrice: 600000, status: "confirmed", bookingReference: "BKZ-004" },
];

export const STAFF_DASHBOARD = {
  stats: { arrivalsToday: 4, departuresToday: 3, currentOccupancy: 28, totalRooms: 38, pendingRequests: 7 },
  arrivals: [
    { id: 1, guestName: "Sophie Laurent", roomNumber: "101", roomType: "Ocean Villa", checkIn: "2026-06-06", checkOut: "2026-06-12", guests: 2, status: "confirmed" },
    { id: 2, guestName: "Marcus Chen", roomNumber: "204", roomType: "Deluxe Overwater", checkIn: "2026-06-06", checkOut: "2026-06-09", guests: 2, status: "confirmed" },
    { id: 3, guestName: "The Nakamura Family", roomNumber: "302", roomType: "Family Beach Villa", checkIn: "2026-06-06", checkOut: "2026-06-13", guests: 4, status: "pending" },
    { id: 4, guestName: "Isabelle Moreau", roomNumber: "115", roomType: "Presidential Suite", checkIn: "2026-06-06", checkOut: "2026-06-08", guests: 2, status: "confirmed" },
  ],
};

export const SERVICE_REQUESTS = [
  { id: 1, guestName: "Khisia Wafula", roomNumber: "101", type: "extra_towels", description: "Please bring 4 extra beach towels.", status: "pending", createdAt: "2026-06-06T08:00:00Z" },
  { id: 2, guestName: "Moraira Kelvin", roomNumber: "204", type: "room_service", description: "Fresh fruit platter and green tea, please.", status: "in_progress", createdAt: "2026-06-06T08:30:00Z" },
  { id: 3, guestName: "Victor Amwata", roomNumber: "115", type: "turndown", description: "Turndown service at 8 PM with rose petals.", status: "completed", createdAt: "2026-06-06T07:00:00Z" },
];

export const ADMIN_DASHBOARD = {
  totalRevenue: 4280000, totalBookings: 47, occupancyRate: 73, totalGuests: 94,
};

export const CONTACT_MESSAGES = [];

// edited by oscar

export const HERO_IMG = "https://res.cloudinary.com/dw0l7b86h/image/upload/v1782120998/unnamed_3_oc7dnd.webp";

export const EXPERIENCES = [
  { title: "Fine Dining", desc: "Michelin-starred cuisine with ocean views", img: "https://res.cloudinary.com/dw0l7b86h/image/upload/v1782120923/unnamed_38_ugg4rk.webp", span: "col-span-1 row-span-2" },
  { title: "Infinity Pool", desc: "Where water meets the horizon", img: "/pictures/unnamed (50).webp" || "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=80", span: "col-span-1" },
  { title: "Spa & Wellness", desc: "Holistic treatments by the sea", img: "/pictures/unnamed (40).webp" || "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&q=80", span: "col-span-1" },
  { title: "Water Sports", desc: "Adventure on crystal waters", img: "/pictures/unnamed (41).webp" || "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80", span: "col-span-1" },
  { title: "Private Beach", desc: "Your own stretch of paradise", img: "/pictures/unnamed (43).webp" || "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80", span: "col-span-1" },
];


export const FALLBACK_ROOMS = ROOMS

export const FALLBACK_PACKAGES = [
  { id: 1, name: "Honeymoon Escape", category: "romance", price: 380000, originalPrice: 480000, imageUrl: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80", inclusions: ["Ocean Villa 3 nights","Couples Spa","Private Dinner","Champagne"], duration: "3 nights", featured: true, description: "The ultimate romantic getaway." },
  { id: 2, name: "Wellness Retreat", category: "wellness", price: 220000, originalPrice: 290000, imageUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80", inclusions: ["Deluxe Room 5 nights","Daily Spa","Yoga"], duration: "5 nights", featured: true, description: "Restore body and soul." },
  { id: 3, name: "Family Paradise", category: "family", price: 280000, originalPrice: 360000, imageUrl: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80", inclusions: ["Family Suite 4 nights","Kids Club","Water Sports"], duration: "4 nights", featured: true, description: "Create memories for all." },
];

export const FALLBACK_TESTIMONIALS = [
  { id: 1, guestName: "Sophie Laurent", rating: 5, comment: "An unparalleled experience. Every detail was attended to with such grace and precision.", stayDate: "April 2025", roomType: "Ocean Villa" },
  { id: 2, guestName: "Marcus Chen", rating: 5, comment: "The overwater bungalow was a dream. Waking up to the sound of the ocean beneath you is something I'll carry forever.", stayDate: "March 2025", roomType: "Deluxe Overwater" },
  { id: 3, guestName: "Isabelle Moreau", rating: 5, comment: "We celebrated our anniversary here and it was beyond anything we imagined. Absolute perfection.", stayDate: "February 2025", roomType: "Presidential Suite" },
];

export const ROOM_TYPES = ["all", "suite", "villa", "deluxe", "family", "standard"];
