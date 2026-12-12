export const SITE = {
  name: 'Solari Sea Safari',
  url: 'https://solariseasafari.ae',
  phone: '+971508262185',
  phoneDisplay: '+971 50 826 2185',
  whatsapp: '971508262185',
  email: 'operation@solariseasafari.ae',
  marketingEmail: 'marketing@solariseasafari.ae',
  instagram: 'https://www.instagram.com/solariseasafaridubai/',
  address: 'JBR, Dubai, United Arab Emirates',
  addressNote: 'Beside the Sheraton beachfront at JBR, with Bluewaters across the water.',
  experience: {
    name: 'Full Day Experience',
    price: 500,
    currency: 'AED',
  },
  mapQuery: 'Sheraton Jumeirah Beach Resort, Dubai',
} as const;

export const INCLUSIONS = [
  'Beach bed and umbrella',
  'Beach camp access',
  'Sea safari boat journey along the JBR coastline',
  'Buffet dinner',
  'Live entertainment — drummers, dancers & fire show',
  'Soft drinks included',
] as const;

export const GALLERY = [
  { src: '/assets/solari-evening.webp', alt: 'Solari camp glowing after dark at JBR' },
  { src: '/assets/solari-drummer.webp', alt: 'Live drummer performing at the Solari beach camp' },
  { src: '/assets/solari-fire-show.webp', alt: 'Fire performer at the Solari Sea Safari evening show' },
] as const;

export const JOURNEY = [
  {
    n: '01', title: 'On the Water',
    img: '/assets/dubai-coast.webp',
    text: 'The skyline opens up and the breeze arrives. Begin with a coastal boat journey from JBR — your route and boarding point are confirmed when you book.',
  },
  {
    n: '02', title: 'Golden Hour',
    img: '/assets/camp-sunset-lounge.webp',
    text: 'Settle into the camp as daylight softens. Timber pergolas, soft seating, sand underfoot and a view worth lingering over.',
  },
  {
    n: '03', title: 'Around the Table',
    img: '/assets/camp-buffet.webp',
    text: 'Gather for a buffet dinner with the sea still close by. Share dietary needs when booking and confirm the current menu with the team.',
  },
  {
    n: '04', title: 'After Dark',
    img: '/assets/solari-fire-show.webp',
    text: 'The lights come on and the evening continues — drummers, dancers and fire performers bring the camp to life after dark.',
  },
] as const;
