// All the hotel's content lives here: change names, prices, places and photos in this one file.

const img = (name) => `./img/${name}.webp`;

export const brand = {
  name: 'Voyager Hotels',
  tagline: 'Stays by the sea, the hills and the lake',
  phone: '+91 98200 00000',
  email: 'stay@voyagerhotels.in',
  address: 'Voyager Hotels, Marine Drive, Mumbai 400020',
  checkIn: '2:00 PM',
  checkOut: '11:00 AM',
};

// Hero slides: the big headline, the photo behind it and the caption beside the active circle
export const slides = [
  { id: 'dusk', title: 'Welcome to Voyager', image: img('hero-dusk'), caption: 'Discover Voyager', text: 'Palm-lined courtyards and pools that glow pink at dusk.' },
  { id: 'suite', title: 'Find your place to stay', image: img('hero-suite'), caption: 'Rooms & suites', text: 'Warm wood, soft linen and a garden outside every window.' },
  { id: 'clouds', title: 'Stay above the clouds', image: img('hero-clouds'), caption: 'Hill retreats', text: 'Wake up to peaks rising out of a sea of mist.' },
  { id: 'sea', title: 'Escape to the sea', image: img('hero-sea'), caption: 'Places to go', text: 'Infinity pools on the cliff edge, the ocean all around.' },
];

export const destinations = ['All destinations', 'Goa', 'Alibaug', 'Lonavala', 'Udaipur', 'Manali', 'Kovalam', 'Mumbai'];

export const categories = ['All', 'Villas', 'Suites', 'Rooms', 'Cabins'];

const sharedGallery = [img('in-living'), img('in-bath'), img('in-bedroom'), img('in-city-room'), img('in-classic-room'), img('in-wood-room')];

const stay = (s) => ({
  gallery: [s.image, ...(s.inside || sharedGallery.slice(0, 3)), ...sharedGallery].filter((v, i, a) => a.indexOf(v) === i),
  ...s,
});

export const stays = [
  stay({
    slug: 'ocean-cliff-villa', name: 'Ocean Cliff Villa', place: 'Kihim Beach', city: 'Alibaug', type: 'Villas',
    price: 24500, rating: 4.9, reviews: 142, guests: 6, beds: 3, baths: 3, size: 3200,
    image: img('stay-cliff-villa'), inside: [img('in-living'), img('in-bath'), img('in-bedroom')],
    about: 'A white villa on the cliff above Kihim Beach, with a private lap pool that runs to the edge of the lawn. The beach is a five-minute walk down the garden steps, and Alibaug fort and the old market are a short drive away.',
    amenities: ['wifi', 'pool', 'bar', 'chef', 'parking', 'service'],
  }),
  stay({
    slug: 'palm-court-villa', name: 'Palm Court Villa', place: 'Candolim', city: 'Goa', type: 'Villas',
    price: 18900, rating: 4.8, reviews: 128, guests: 8, beds: 4, baths: 4, size: 3800,
    image: img('stay-palm-court'), inside: [img('in-classic-room'), img('in-bath'), img('in-living')],
    about: 'Palm Court sits in a quiet lane in Candolim, around a courtyard pool lined with palms. It is close to the beach shacks, Fort Aguada and the Saturday night market, with plenty of open-air space to come back to.',
    amenities: ['wifi', 'pool', 'bar', 'cinema', 'superhost', 'service'],
  }),
  stay({
    slug: 'sahyadri-glass-suite', name: 'Sahyadri Glass Suite', place: 'Tiger Point', city: 'Lonavala', type: 'Suites',
    price: 12400, rating: 4.8, reviews: 96, guests: 2, beds: 1, baths: 1, size: 950,
    image: img('stay-skyline-suite'), inside: [img('in-bath'), img('in-living'), img('in-bedroom')],
    about: 'Floor-to-ceiling glass on three sides looks out over the Sahyadri valley, with a glass rain shower and a deep sofa by the window. In the monsoon the clouds drift right past the bed.',
    amenities: ['wifi', 'spa', 'bar', 'view', 'superhost', 'service'],
  }),
  stay({
    slug: 'royal-heritage-room', name: 'Royal Heritage Room', place: 'Lake Pichola', city: 'Udaipur', type: 'Rooms',
    price: 9800, rating: 4.7, reviews: 210, guests: 2, beds: 1, baths: 1, size: 520,
    image: img('stay-heritage-room'), inside: [img('in-classic-room'), img('in-bath'), img('in-bedroom')],
    about: 'A tall, light-filled room in a restored haveli near Lake Pichola, with silk drapes, a reading sofa and carved doors. The City Palace and the ghats are a short walk through the old town.',
    amenities: ['wifi', 'bar', 'view', 'chef', 'service', 'parking'],
  }),
  stay({
    slug: 'lagoon-pool-retreat', name: 'Lagoon Pool Retreat', place: 'Lighthouse Beach', city: 'Kovalam', type: 'Villas',
    price: 15600, rating: 4.9, reviews: 87, guests: 4, beds: 2, baths: 2, size: 1800,
    image: img('stay-lagoon-resort'), inside: [img('in-wood-room'), img('in-bath'), img('in-living')],
    about: 'Thatched pavilions around a turquoise lagoon pool, with coconut palms and green hills behind. Ayurvedic treatments at the spa, and Lighthouse Beach is at the end of the path.',
    amenities: ['wifi', 'pool', 'spa', 'chef', 'superhost', 'service'],
  }),
  stay({
    slug: 'lakeside-sky-cabin', name: 'Lakeside Sky Cabin', place: 'Old Manali', city: 'Manali', type: 'Cabins',
    price: 8900, rating: 4.8, reviews: 64, guests: 2, beds: 1, baths: 1, size: 420,
    image: img('stay-lake-cabin'), inside: [img('in-wood-room'), img('in-bath'), img('in-bedroom')],
    about: 'A wooden cabin with an open deck high above the valley: the bed rolls out to the edge for sunrise over the peaks. Fireplace inside, hot chocolate and a heater for the cold nights.',
    amenities: ['wifi', 'view', 'chef', 'fire', 'parking', 'service'],
  }),
  stay({
    slug: 'sunset-deck-suite', name: 'Sunset Deck Suite', place: 'Palolem', city: 'Goa', type: 'Suites',
    price: 13200, rating: 4.7, reviews: 118, guests: 3, beds: 1, baths: 1, size: 780,
    image: img('stay-sunset-deck'), inside: [img('in-city-room'), img('in-bath'), img('in-living')],
    about: 'A teak deck and an infinity pool that seems to run into the Arabian Sea at Palolem. Swing chairs under the palms and the best sunset seat in South Goa.',
    amenities: ['wifi', 'pool', 'bar', 'view', 'spa', 'service'],
  }),
  stay({
    slug: 'forest-glass-house', name: 'Forest Glass House', place: 'Pawna Lake', city: 'Lonavala', type: 'Villas',
    price: 16800, rating: 4.9, reviews: 73, guests: 6, beds: 3, baths: 2, size: 2600,
    image: img('stay-forest-house'), inside: [img('in-living'), img('in-bedroom'), img('in-bath')],
    about: 'A modern glass house under a giant banyan tree near Pawna Lake, with a wide lawn, a fire pit and a long dining table for big family dinners.',
    amenities: ['wifi', 'fire', 'chef', 'cinema', 'parking', 'superhost'],
  }),
  stay({
    slug: 'azure-pool-villa', name: 'Azure Pool Villa', place: 'Nagaon', city: 'Alibaug', type: 'Villas',
    price: 21000, rating: 4.8, reviews: 59, guests: 6, beds: 3, baths: 3, size: 2900,
    image: img('stay-azure-villa'), inside: [img('in-living'), img('in-bath'), img('in-city-room')],
    about: 'A bright white villa with a rooftop terrace and a long blue pool, a few minutes from Nagaon beach. Made for slow weekends away from Mumbai.',
    amenities: ['wifi', 'pool', 'bar', 'view', 'parking', 'service'],
  }),
  stay({
    slug: 'garden-pavilion', name: 'Garden Pavilion', place: 'Samudra Beach', city: 'Kovalam', type: 'Villas',
    price: 11500, rating: 4.6, reviews: 41, guests: 4, beds: 2, baths: 2, size: 1400,
    image: img('stay-garden-pavilion'), inside: [img('in-apartment'), img('in-bath'), img('in-bedroom')],
    about: 'A single-storey pavilion in a tropical garden, with its own plunge pool and sliding glass walls that open the living room to the breeze.',
    amenities: ['wifi', 'pool', 'chef', 'spa', 'parking', 'service'],
  }),
  stay({
    slug: 'midnight-executive-suite', name: 'Midnight Executive Suite', place: 'Marine Drive', city: 'Mumbai', type: 'Suites',
    price: 10900, rating: 4.7, reviews: 188, guests: 2, beds: 1, baths: 1, size: 640,
    image: img('stay-midnight-suite'), inside: [img('in-city-room'), img('in-bath'), img('in-living')],
    about: 'A dark, calm suite on Marine Drive with blackout blinds, a work desk and the Queen\'s Necklace lit up outside the window at night.',
    amenities: ['wifi', 'bar', 'gym', 'view', 'service', 'parking'],
  }),
  stay({
    slug: 'family-twin-room', name: 'Family Twin Room', place: 'Fateh Sagar', city: 'Udaipur', type: 'Rooms',
    price: 6400, rating: 4.6, reviews: 154, guests: 4, beds: 2, baths: 1, size: 480,
    image: img('stay-family-twin'), inside: [img('in-classic-room'), img('in-bath'), img('in-apartment')],
    about: 'Two queen beds, a reading corner and room for the whole family, near Fateh Sagar Lake. Breakfast for four is included.',
    amenities: ['wifi', 'chef', 'pool', 'service', 'parking', 'gym'],
  }),
];

export const amenityInfo = {
  wifi: { icon: 'wifi', label: 'Wi-Fi' },
  pool: { icon: 'pool', label: 'Private Pool' },
  bar: { icon: 'cup', label: 'Personal Bar' },
  chef: { icon: 'chef', label: 'In-house Chef' },
  parking: { icon: 'car', label: 'Free Parking' },
  service: { icon: 'bell', label: 'Room Service' },
  cinema: { icon: 'film', label: 'Own Cinema' },
  superhost: { icon: 'award', label: 'Top Rated' },
  spa: { icon: 'spa', label: 'Spa Access' },
  view: { icon: 'mountain', label: 'Scenic View' },
  fire: { icon: 'fire', label: 'Fireplace' },
  gym: { icon: 'gym', label: 'Fitness Room' },
};

export const experiences = [
  { title: 'Spa & Ayurveda', text: 'Oil massages and steam rooms, booked straight from your room.', image: img('exp-spa') },
  { title: 'Chef\'s Table', text: 'Seven courses of coastal and Rajasthani food, cooked in front of you.', image: img('exp-dining') },
  { title: 'Pool Decks', text: 'Sun loungers, cold drinks and a towel waiting at every pool.', image: img('exp-pool-deck') },
  { title: 'Night Lounge', text: 'Live music and slow evenings at the bar after dinner.', image: img('exp-lounge') },
];

export const reviews = [
  { name: 'Priya S.', from: 'Pune', stay: 'Ocean Cliff Villa', rating: 5, text: 'We woke up to the sea every morning. The staff remembered how we liked our chai by the second day.' },
  { name: 'Rahul M.', from: 'Bengaluru', stay: 'Lakeside Sky Cabin', rating: 5, text: 'Sunrise from the bed on the deck is the best view I have had anywhere. Booking took two minutes.' },
  { name: 'Anita & Kiran', from: 'Mumbai', stay: 'Palm Court Villa', rating: 4, text: 'Twelve of us for a birthday weekend and nothing went wrong. The courtyard pool at night was magic.' },
];

export const stats = [
  { value: '12', label: 'Villas, suites & rooms' },
  { value: '7', label: 'Destinations' },
  { value: '4.8', label: 'Average guest rating' },
  { value: '24/7', label: 'Concierge on call' },
];
