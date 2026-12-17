import { BUSINESS_INFO, FAQS, OFFICE_LOCATIONS, type OfficeLocation } from './site';

export const HOME_SEO = {
  title: 'Maa Durga Travels & Car Rental Bhagalpur, Banka, Deoghar & Patna | Taxi Service & Tour Packages',
  description:
    'Book trusted car rentals and 24/7 taxi service in Bhagalpur, Banka, Deoghar & Patna. Outstation one-way cabs (Patna, Deoghar, Banka, Purnia, Gaya), local taxis, and spiritual tour packages with clean cars and experienced drivers.',
  keywords:
    'Maa Durga Travels, Car Rental in Bhagalpur, Taxi Service in Bhagalpur, Car Rental in Patna, Taxi Service in Patna, Car Rental in Deoghar, Taxi Service in Deoghar, Car Rental in Banka, Taxi Service in Banka, One way taxi Patna Deoghar Banka, Tour packages Bodh Gaya',
};

export const HOME_FAQ_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
};

export type SeoServiceKind = 'car-rental' | 'taxi-service';

export interface SeoFaqItem {
  question: string;
  answer: string;
}

export interface SeoPageConfig {
  slug: string;
  cityId: OfficeLocation['id'];
  city: string;
  state: string;
  serviceType: SeoServiceKind;
  serviceLabel: string;
  primaryKeyword: string;
  secondaryKeyword: string;
  title: string;
  metaDescription: string;
  keywords: string;
  h1: string;
  heroBadge: string;
  intro: string;
  localAreas: string[];
  popularUses: { title: string; description: string }[];
  faqs: SeoFaqItem[];
}

export const SEO_PAGES: SeoPageConfig[] = [
  {
    slug: 'car-rental-in-bhagalpur',
    cityId: 'bhagalpur',
    city: 'Bhagalpur',
    state: 'Bihar',
    serviceType: 'car-rental',
    serviceLabel: 'Car Rental',
    primaryKeyword: 'Car Rental in Bhagalpur',
    secondaryKeyword: 'Taxi Service in Bhagalpur',
    title: 'Car Rental in Bhagalpur | Sedan, SUV & Innova — Maa Durga Travels',
    metaDescription:
      'Book affordable car rental in Bhagalpur from ₹1,200/day & ₹12/km outstation. Clean Dzire, Ertiga, Scorpio & Innova Crysta with driver. Call +91 7061627992.',
    keywords:
      'Car Rental in Bhagalpur, Car Hire Bhagalpur, Taxi Service in Bhagalpur, Sedan Rental Bhagalpur, SUV Rental Bhagalpur, Innova Crysta Bhagalpur, Maa Durga Travels Bhagalpur',
    h1: 'Car Rental in Bhagalpur — Affordable Sedans, SUVs & Wedding Cars',
    heroBadge: 'Bhagalpur Head Office • +91 7061627992',
    intro:
      'Looking for reliable car rental in Bhagalpur? Maa Durga Travels & Car Rental provides clean, sanitized AC Sedans (Dzire, Punch, Nexon), spacious SUVs (Scorpio, Ertiga, Rumion), and premium Innova Crysta vehicles with experienced local drivers for family trips, weddings, corporate travel, and outstation tours.',
    localAreas: [
      'Bhagalpur City & Junction',
      'Patna Airport (PAT) Drops',
      'Deoghar Airport (DGH) Transfers',
      'Bagdogra Airport (IXB) Transfers',
      'Outstation Round Trips (₹12/km)',
      'Wedding & Groom Car Hire',
    ],
    popularUses: [
      {
        title: 'Daily Car Hire in Bhagalpur',
        description:
          'Rent Sedan vehicles from ₹1,200/day, SUVs from ₹1,500/day, or Innova Crysta from ₹2,500/day with licensed chauffeurs.',
      },
      {
        title: 'Outstation Round Trips & Packages',
        description:
          'Direct cars from Bhagalpur to Patna, Deoghar, Purnia, Gaya, Tarapith, Bodh Gaya, Varanasi, Nepal, Gangtok & Darjeeling.',
      },
      {
        title: 'Decorated Wedding & Groom Cars',
        description:
          'Flower-decorated luxury sedans and SUVs available in Bhagalpur for baraat, groom entry, and wedding guest transport.',
      },
    ],
    faqs: [
      {
        question: 'What is the starting price for car rental in Bhagalpur?',
        answer:
          'Car rental in Bhagalpur starts at ₹1,200/day for Sedans (Dzire, Punch, Nexon), ₹1,500/day for SUVs (Scorpio, Ertiga, Rumion), and ₹2,500/day for Innova Crysta. Outstation round trips start at ₹12/km.',
      },
      {
        question: 'How can I book a rental car in Bhagalpur quickly?',
        answer:
          'Click any WhatsApp Booking button on our website or call our Bhagalpur Head Office directly at +91 7061627992. Driver and vehicle details are confirmed in minutes.',
      },
      {
        question: 'Do you provide wedding car rental in Bhagalpur?',
        answer:
          'Yes, we provide flower-decorated wedding cars and groom cars across Bhagalpur and nearby towns.',
      },
      {
        question: 'Are drivers experienced for highway and outstation routes?',
        answer:
          'Yes, all drivers are licensed, polite, and experienced on highway routes across Bihar, Jharkhand, and West Bengal.',
      },
    ],
  },
  {
    slug: 'taxi-service-in-bhagalpur',
    cityId: 'bhagalpur',
    city: 'Bhagalpur',
    state: 'Bihar',
    serviceType: 'taxi-service',
    serviceLabel: 'Taxi Service',
    primaryKeyword: 'Taxi Service in Bhagalpur',
    secondaryKeyword: 'Car Rental in Bhagalpur',
    title: 'Taxi Service in Bhagalpur | 24×7 Local & One-Way Cabs — Maa Durga Travels',
    metaDescription:
      '24×7 taxi service in Bhagalpur for local rides, airport drops & one-way cabs to Patna, Deoghar, Purnia & Gaya. Fixed transparent fares. Call +91 7061627992.',
    keywords:
      'Taxi Service in Bhagalpur, Cab Service Bhagalpur, One Way Taxi Bhagalpur to Patna, Bhagalpur to Deoghar Taxi, Bhagalpur to Purnia Cab, Airport Taxi Bhagalpur',
    h1: 'Taxi Service in Bhagalpur — 24×7 Local, Airport & One-Way Cabs',
    heroBadge: '24×7 Bhagalpur Cab Dispatch • +91 7061627992',
    intro:
      'Book punctual 24×7 taxi service in Bhagalpur with Maa Durga Travels & Car Rental. Whether you need a local cab in Bhagalpur, a one-way drop to Patna, Deoghar, Purnia, or Gaya, or a timely airport pickup, our clean AC cabs arrive on schedule with all tolls and state taxes included on one-way routes.',
    localAreas: [
      'Bhagalpur to Patna One-Way (₹6,000+)',
      'Bhagalpur to Deoghar One-Way (₹3,000+)',
      'Bhagalpur to Purnia One-Way (₹3,000+)',
      'Bhagalpur to Gaya One-Way (₹6,000+)',
      'Patna, Deoghar & Bagdogra Airport Cabs',
      '24×7 Local City & Station Pickups',
    ],
    popularUses: [
      {
        title: 'One-Way Taxi from Bhagalpur',
        description:
          'Pay only one-way fare on popular corridors: Bhagalpur to Patna (Sedan ₹6,000), Deoghar (₹3,000), Purnia (₹3,000), and Gaya (₹6,000).',
      },
      {
        title: 'Airport Pickup & Drop Service',
        description:
          'Reliable cab transfers from Bhagalpur to Patna (PAT), Deoghar (DGH), Ranchi (IXR), and Bagdogra (IXB) airports.',
      },
      {
        title: 'Corporate & Family Local Cabs',
        description:
          'Clean 5-seater and 7-seater taxis for daily commutes, meetings, hospital visits, and railway station transfers.',
      },
    ],
    faqs: [
      {
        question: 'Do one-way taxi fares from Bhagalpur include toll and taxes?',
        answer:
          'Yes, our listed one-way taxi prices from Bhagalpur to Patna, Deoghar, Purnia, and Gaya include toll charges, state tax, and parking fees with no hidden fees.',
      },
      {
        question: 'Is 24×7 taxi booking available in Bhagalpur?',
        answer:
          'Yes, you can book a taxi in Bhagalpur 24×7 via WhatsApp or by calling +91 7061627992, including early-morning 4 AM pickups.',
      },
      {
        question: 'Can I book an airport taxi from Bhagalpur?',
        answer:
          'Yes, we run direct airport pickups and drops between Bhagalpur and Patna, Deoghar, Ranchi, and Bagdogra airports.',
      },
      {
        question: 'Which vehicles are available in your Bhagalpur taxi fleet?',
        answer:
          'We offer AC Sedans (Dzire, Punch, Nexon), 7-8 seater SUVs (Scorpio, Ertiga, Rumion), and Innova Crysta.',
      },
    ],
  },
  {
    slug: 'car-rental-in-patna',
    cityId: 'patna',
    city: 'Patna',
    state: 'Bihar',
    serviceType: 'car-rental',
    serviceLabel: 'Car Rental',
    primaryKeyword: 'Car Rental in Patna',
    secondaryKeyword: 'Taxi Service in Patna',
    title: 'Car Rental in Patna | Bailey Rd Office • Sedan, SUV & Innova — Maa Durga Travels',
    metaDescription:
      'Trusted car rental in Patna from our Jagdeopath, Bailey Rd office. Clean Sedan, Ertiga, Scorpio, Innova & wedding cars starting ₹1,200/day. Call +91 9279423329.',
    keywords:
      'Car Rental in Patna, Car Hire Patna, Car Rental Bailey Road Patna, Car Rental Jagdeopath Patna, Wedding Car Rental Patna, Innova Crysta Rent Patna, Maa Durga Travels Patna',
    h1: 'Car Rental in Patna — Clean Sedans, SUVs & Wedding Cars on Bailey Rd',
    heroBadge: 'Patna Office (Jagdeopath, Bailey Rd) • +91 9279423329',
    intro:
      'Need dependable car rental in Patna? Visit or call our Patna office at Shyama, Manali Manor Apartment, Jagdeopath (150 mtrs South of Pillar 10, Bailey Rd, Patna 800014). We offer sanitized AC Sedans, spacious SUVs, Innova Crysta, corporate cabs, and decorated wedding cars for local Patna rides and outstation journeys across Bihar and Jharkhand.',
    localAreas: [
      'Jagdeopath & Bailey Rd Office (800014)',
      'Patna Airport (PAT) Pickups',
      'Patna Junction & Danapur Station',
      'Corporate Monthly & Event Cabs',
      'Bodh Gaya, Varanasi & Nepal Tours',
      'Luxury Wedding & Groom Cars',
    ],
    popularUses: [
      {
        title: 'Local & Corporate Car Hire in Patna',
        description:
          'Punctual chauffeur-driven cars from Jagdeopath and Bailey Rd for business meetings, VIP visits, and full-day city travel.',
      },
      {
        title: 'Outstation Car Rental from Patna',
        description:
          'Travel comfortably from Patna to Bhagalpur, Banka, Deoghar, Gaya, Bodh Gaya, Varanasi, or Nepal starting at ₹12/km.',
      },
      {
        title: 'Wedding & Event Fleet in Patna',
        description:
          'Well-maintained, flower-decorated groom cars and family SUVs for weddings across Patna and surrounding districts.',
      },
    ],
    faqs: [
      {
        question: 'Where is your car rental office in Patna located?',
        answer:
          'Our Patna office is at Shyama, Manali Manor Apartment, Jagdeopath, 150 Mtrs South of Pillar 10, Bailey Rd, Patna, Bihar 800014. Call +91 9279423329.',
      },
      {
        question: 'What cars can I rent in Patna and at what price?',
        answer:
          'We offer Sedans (Dzire, Punch, Nexon) starting ₹1,200/day, SUVs (Scorpio, Ertiga, Rumion) starting ₹1,500/day, and Innova Crysta starting ₹2,500/day, plus outstation round trips from ₹12/km.',
      },
      {
        question: 'Do you provide Patna Airport (PAT) car pickup and drop?',
        answer:
          'Yes, our Patna branch is close to Bailey Rd and provides punctual pickups and drops at Jay Prakash Narayan International Airport (PAT).',
      },
      {
        question: 'Can I book a multi-day outstation car from Patna?',
        answer:
          'Yes, you can book single-day or multi-day vehicles from Patna to Bodh Gaya, Deoghar, Bhagalpur, Banka, Varanasi, or Nepal.',
      },
    ],
  },
  {
    slug: 'taxi-service-in-patna',
    cityId: 'patna',
    city: 'Patna',
    state: 'Bihar',
    serviceType: 'taxi-service',
    serviceLabel: 'Taxi Service',
    primaryKeyword: 'Taxi Service in Patna',
    secondaryKeyword: 'Car Rental in Patna',
    title: 'Taxi Service in Patna | 24×7 Bailey Rd & Airport Cabs — Maa Durga Travels',
    metaDescription:
      'Book reliable 24×7 taxi service in Patna from Jagdeopath, Bailey Rd. Instant Patna Airport (PAT) transfers, local cabs & outstation taxis. Call +91 9279423329.',
    keywords:
      'Taxi Service in Patna, Cab Service Patna, Patna Airport Taxi, Taxi near Bailey Road Patna, Jagdeopath Taxi Service, Outstation Cab Patna, Patna to Bhagalpur Taxi',
    h1: 'Taxi Service in Patna — 24×7 Airport, Local & Outstation Cabs',
    heroBadge: 'Patna Cab Desk (Bailey Rd) • +91 9279423329',
    intro:
      'Maa Durga Travels & Car Rental delivers fast, safe 24×7 taxi service in Patna from our Jagdeopath, Bailey Road office. Book local cabs, timely Patna Airport (PAT) pickups, railway station transfers, or outstation drops to Bhagalpur, Banka, Deoghar, Gaya, and across Bihar with polite, highway-experienced drivers.',
    localAreas: [
      'Patna Airport (PAT) 24×7 Cabs',
      'Bailey Rd, Jagdeopath & Boring Rd',
      'Patna Junction & Rajendra Nagar',
      'Patna to Bhagalpur / Banka / Deoghar',
      'Bodh Gaya & Rajgir Day Trips',
      '24×7 WhatsApp Instant Dispatch',
    ],
    popularUses: [
      {
        title: 'Patna Airport & Station Transfers',
        description:
          'Quick pickups near Bailey Rd and Jagdeopath for stress-free flights at Patna (PAT) Airport and major railway stations.',
      },
      {
        title: 'Outstation Taxi from Patna',
        description:
          'Safe highway cabs from Patna to Bhagalpur, Banka, Deoghar, Purnia, Gaya, and Varanasi with transparent pricing.',
      },
      {
        title: 'Local Hourly & Full-Day Taxis',
        description:
          'Clean AC Sedans and 7-seater SUVs available across Patna for family errands, hospital visits, and corporate travel.',
      },
    ],
    faqs: [
      {
        question: 'How do I book a taxi in Patna right now?',
        answer:
          'Call our Patna office directly at +91 9279423329 or tap WhatsApp Booking to share your pickup point and destination for instant confirmation.',
      },
      {
        question: 'Where is your Patna taxi office address?',
        answer:
          'Shyama, Manali Manor Apartment, Jagdeopath, 150 Mtrs South of Pillar 10, Bailey Rd, Patna, Bihar 800014.',
      },
      {
        question: 'Do you offer early-morning Patna Airport taxi pickups?',
        answer:
          'Yes, our Patna taxis operate 24×7, including early-morning and late-night airport pickups and drops.',
      },
      {
        question: 'Are outstation taxis available from Patna to Bhagalpur, Banka & Deoghar?',
        answer:
          'Yes, we operate branches in Bhagalpur, Banka, Deoghar, and Patna, ensuring smooth, reliable intercity cab service.',
      },
    ],
  },
  {
    slug: 'car-rental-in-deoghar',
    cityId: 'deoghar',
    city: 'Deoghar',
    state: 'Jharkhand',
    serviceType: 'car-rental',
    serviceLabel: 'Car Rental',
    primaryKeyword: 'Car Rental in Deoghar',
    secondaryKeyword: 'Taxi Service in Deoghar',
    title: 'Car Rental in Deoghar | Williams Town Office • Sedan & SUV — Maa Durga Travels',
    metaDescription:
      'Book clean car rental in Deoghar near Williams Town & Hanuman Temple. Baba Baidyanath Dham darshan cars, SUVs & Innova starting ₹1,200/day. Call +91 6206220630.',
    keywords:
      'Car Rental in Deoghar, Car Hire Deoghar, Deoghar Car Rental Williams Town, Baba Baidyanath Dham Car Rental, Innova Rental Deoghar, Maa Durga Travels Deoghar',
    h1: 'Car Rental in Deoghar — Family Pilgrimage & Outstation Cars',
    heroBadge: 'Deoghar Office (Williams Town) • +91 6206220630',
    intro:
      'Choose Maa Durga Travels & Car Rental for comfortable car rental in Deoghar, operating from Shiv Ram Jha Chowk, near Hanuman Temple, Williams Town, Deoghar 814112. Rent clean Sedans, spacious 7–8 seater SUVs, and Innova Crysta for Baba Baidyanath Temple darshan, family pilgrimages, Deoghar Airport travel, and outstation tours across Jharkhand and Bihar.',
    localAreas: [
      'Shiv Ram Jha Chowk & Williams Town',
      'Baba Baidyanath Temple Darshan',
      'Deoghar Airport (DGH) Pickups',
      'Jasidih Junction Station Transfers',
      'Tarapith & Bodh Gaya Tour Cars',
      'Deoghar to Bhagalpur, Banka & Patna',
    ],
    popularUses: [
      {
        title: 'Pilgrimage & Family Tour Rentals',
        description:
          'Deoghar darshan and spiritual tour packages starting from ₹1,000/person with spacious AC vehicles for families and elders.',
      },
      {
        title: 'Daily Car Hire in Deoghar',
        description:
          'Sedans from ₹1,200/day, SUVs (Scorpio, Ertiga, Rumion) from ₹1,500/day, and Innova Crysta from ₹2,500/day with driver.',
      },
      {
        title: 'Outstation Round Trips & Weddings',
        description:
          'Clean cars for Basukinath, Tarapith, Ranchi, Banka, Bhagalpur, and decorated wedding cars across Deoghar.',
      },
    ],
    faqs: [
      {
        question: 'Where is your Deoghar car rental office located?',
        answer:
          'Our Deoghar office is located at Shiv Ram Jha Chowk, Near Hanuman Temple, Williams Town, Deoghar, Jharkhand 814112. Call +91 6206220630.',
      },
      {
        question: 'Can I rent an SUV or Innova Crysta in Deoghar for family darshan?',
        answer:
          'Yes, 7–8 seater SUVs (Scorpio, Ertiga, Rumion) and Innova Crysta are available for Baba Baidyanath Temple darshan and nearby pilgrimage circuits.',
      },
      {
        question: 'What are the car rental rates in Deoghar?',
        answer:
          'Daily car rentals start at ₹1,200/day for Sedans, ₹1,500/day for SUVs, and ₹2,500/day for Innova Crysta. Custom Deoghar tour packages start from ₹1,000/person.',
      },
      {
        question: 'Do you offer car pickup from Deoghar Airport and Jasidih Junction?',
        answer:
          'Yes, our Williams Town branch arranges timely pickups and drops for Deoghar Airport and railway stations.',
      },
    ],
  },
  {
    slug: 'taxi-service-in-deoghar',
    cityId: 'deoghar',
    city: 'Deoghar',
    state: 'Jharkhand',
    serviceType: 'taxi-service',
    serviceLabel: 'Taxi Service',
    primaryKeyword: 'Taxi Service in Deoghar',
    secondaryKeyword: 'Car Rental in Deoghar',
    title: 'Taxi Service in Deoghar | 24×7 Temple, Airport & Outstation Cabs',
    metaDescription:
      '24×7 taxi service in Deoghar near Williams Town & Hanuman Temple. Book Deoghar Airport cabs, Baba Dham local taxis & outstation drops. Call +91 6206220630.',
    keywords:
      'Taxi Service in Deoghar, Deoghar Cab Service, Deoghar Airport Taxi, Williams Town Taxi Deoghar, Deoghar to Bhagalpur Taxi, Deoghar to Banka Cab',
    h1: 'Taxi Service in Deoghar — 24×7 Airport, Temple & Outstation Cabs',
    heroBadge: 'Deoghar Cab Office • +91 6206220630',
    intro:
      'Book reliable 24×7 taxi service in Deoghar with Maa Durga Travels & Car Rental at Shiv Ram Jha Chowk, near Hanuman Temple, Williams Town, Deoghar 814112. We offer fast pickups for Deoghar Airport, Baba Baidyanath Temple visits, local city travel, and intercity drops to Banka, Bhagalpur, Patna, and Ranchi.',
    localAreas: [
      'Williams Town & Hanuman Temple Area',
      'Deoghar Airport (DGH) Transfers',
      'Baba Baidyanath Dham Cabs',
      'Deoghar to Banka & Bhagalpur Cabs',
      'Deoghar to Patna & Ranchi Taxis',
      '24×7 WhatsApp Cab Confirmation',
    ],
    popularUses: [
      {
        title: 'Deoghar Airport & Station Cabs',
        description:
          'Hassle-free pickup and drop service connecting Deoghar Airport with hotels, temples, Banka, and Bhagalpur.',
      },
      {
        title: 'Local Temple & Sightseeing Taxis',
        description:
          'Polite drivers familiar with Deoghar routes for comfortable family travel around local temples and shrines.',
      },
      {
        title: 'Intercity Drops across Jharkhand & Bihar',
        description:
          'Direct outstation cabs from Deoghar to Bhagalpur, Banka, Patna, Tarapith, and Ranchi at transparent rates.',
      },
    ],
    faqs: [
      {
        question: 'What is the phone number for taxi service in Deoghar?',
        answer:
          'You can call our Deoghar office directly at +91 6206220630 or message us 24×7 on WhatsApp for instant taxi dispatch.',
      },
      {
        question: 'Where is your Deoghar taxi office situated?',
        answer:
          'Shiv Ram Jha Chowk, Near Hanuman Temple, Williams Town, Deoghar, Jharkhand 814112.',
      },
      {
        question: 'Do you provide Deoghar Airport taxi pickup and drop?',
        answer:
          'Yes, we provide punctual Deoghar Airport transfers for local stays as well as outstation destinations like Banka and Bhagalpur.',
      },
      {
        question: 'Can families book full-day cabs in Deoghar?',
        answer:
          'Yes, families can hire AC Sedans, SUVs, or Innova Crysta for full-day or multi-day temple and sightseeing trips.',
      },
    ],
  },
  {
    slug: 'car-rental-in-banka',
    cityId: 'banka',
    city: 'Banka',
    state: 'Bihar',
    serviceType: 'car-rental',
    serviceLabel: 'Car Rental',
    primaryKeyword: 'Car Rental in Banka',
    secondaryKeyword: 'Taxi Service in Banka',
    title: 'Car Rental in Banka | Nehru Colony Office • Sedan & SUV — Maa Durga Travels',
    metaDescription:
      'Affordable car rental in Banka from our Nehru Colony office (813102). Clean Dzire, Ertiga, Scorpio, Innova & wedding cars starting ₹1,200/day. Call +91 9279423329.',
    keywords:
      'Car Rental in Banka, Car Hire Banka, Car Rental Nehru Colony Banka, Wedding Car Banka, Taxi Service in Banka, Banka Bihar 813102 Car Rental',
    h1: 'Car Rental in Banka — Clean Sedans, SUVs & Wedding Cars',
    heroBadge: 'Banka Office (Nehru Colony) • +91 9279423329',
    intro:
      'Searching for dependable car rental in Banka? Maa Durga Travels & Car Rental serves Banka directly from our office at Nehru Colony, Banka, Bihar 813102. Book well-maintained AC Sedans, 7–8 seater SUVs, Innova Crysta, and decorated wedding cars for local Banka travel, family events, and outstation trips to Deoghar, Bhagalpur, and Patna.',
    localAreas: [
      'Nehru Colony, Banka (813102)',
      'Banka to Deoghar & Bhagalpur Trips',
      'Banka to Patna & Bodh Gaya Travel',
      'Deoghar & Patna Airport Transfers',
      'Wedding & Groom Car Hire in Banka',
      'Outstation Round Trips (₹12/km)',
    ],
    popularUses: [
      {
        title: 'Local & District Car Hire in Banka',
        description:
          'Clean AC Sedans from ₹1,200/day, SUVs from ₹1,500/day, and Innova Crysta from ₹2,500/day available from Nehru Colony, Banka.',
      },
      {
        title: 'Wedding & Groom Cars in Banka',
        description:
          'Elegantly flower-decorated wedding cars and family SUVs for weddings and functions across Banka district.',
      },
      {
        title: 'Outstation & Pilgrimage Tours',
        description:
          'Comfortable round-trip rentals from Banka to Deoghar, Tarapith, Bodh Gaya, Bhagalpur, and Patna.',
      },
    ],
    faqs: [
      {
        question: 'Where is your car rental office in Banka?',
        answer:
          'Our Banka office is located at Nehru Colony, Banka, Bihar 813102. You can call +91 9279423329 for bookings and inquiries.',
      },
      {
        question: 'What is the cost of renting a car in Banka?',
        answer:
          'Car rental in Banka starts at ₹1,200/day for Sedans, ₹1,500/day for SUVs, and ₹2,500/day for Innova Crysta. Outstation round trips start at ₹12/km.',
      },
      {
        question: 'Are wedding cars available for rent in Banka?',
        answer:
          'Yes, we provide flower-decorated groom cars and guest vehicles for weddings in Banka and nearby areas.',
      },
      {
        question: 'Can I book a car from Banka to Deoghar or Patna Airport?',
        answer:
          'Yes, we provide direct pickup and drop services from Banka to Deoghar Airport, Patna Airport, Bhagalpur, and nearby destinations.',
      },
    ],
  },
  {
    slug: 'taxi-service-in-banka',
    cityId: 'banka',
    city: 'Banka',
    state: 'Bihar',
    serviceType: 'taxi-service',
    serviceLabel: 'Taxi Service',
    primaryKeyword: 'Taxi Service in Banka',
    secondaryKeyword: 'Car Rental in Banka',
    title: 'Taxi Service in Banka | 24×7 Nehru Colony, Airport & Outstation Cabs',
    metaDescription:
      'Book 24×7 taxi service in Banka from Nehru Colony (813102). Reliable local cabs, Banka to Deoghar & Bhagalpur taxis, and Patna drops. Call +91 9279423329.',
    keywords:
      'Taxi Service in Banka, Banka Cab Service, Banka to Deoghar Taxi, Banka to Bhagalpur Cab, Banka to Patna Taxi, Nehru Colony Banka Taxi',
    h1: 'Taxi Service in Banka — 24×7 Local, Airport & Outstation Cabs',
    heroBadge: 'Banka Cab Office (813102) • +91 9279423329',
    intro:
      'Book fast and affordable 24×7 taxi service in Banka from our Nehru Colony, Banka (Bihar 813102) office. Whether you need a local cab in Banka, a quick trip to nearby Deoghar or Bhagalpur, an airport transfer, or a long-distance drop to Patna, Maa Durga Travels ensures on-time pickup with experienced drivers.',
    localAreas: [
      'Nehru Colony & Banka Town Cabs',
      'Banka to Deoghar Temple & Airport',
      'Banka to Bhagalpur Junction Drops',
      'Banka to Patna & Gaya Outstation',
      'Emergency & Early Morning Pickups',
      '24×7 WhatsApp Cab Confirmation',
    ],
    popularUses: [
      {
        title: 'Local Cabs in Banka District',
        description:
          'Safe, sanitized 5-seater Sedans and 7–8 seater SUVs for daily commutes, family visits, and business errands in Banka.',
      },
      {
        title: 'Banka to Deoghar & Bhagalpur Taxis',
        description:
          'Prompt cab connectivity along the Banka–Deoghar and Banka–Bhagalpur corridors with our own local branch offices.',
      },
      {
        title: 'Airport & Railway Station Transfers',
        description:
          'Timely pickups and drops from Banka to Deoghar Airport, Bhagalpur Junction, Jasidih, and Patna Airport.',
      },
    ],
    faqs: [
      {
        question: 'How can I book a taxi in Banka?',
        answer:
          'Call our Banka office at +91 9279423329 or book 24×7 on WhatsApp to get instant driver and fare details.',
      },
      {
        question: 'Where is the Maa Durga Travels office in Banka?',
        answer:
          'Our Banka office is at Nehru Colony, Banka, Bihar 813102.',
      },
      {
        question: 'Do you provide cabs from Banka to Deoghar Airport and Bhagalpur?',
        answer:
          'Yes, we provide direct cabs from Banka to Deoghar Airport, Baba Baidyanath Temple, Bhagalpur, and Patna.',
      },
      {
        question: 'Are your Banka taxis available at night or early morning?',
        answer:
          'Yes, our taxi service in Banka operates 24×7 with prior WhatsApp or phone booking.',
      },
    ],
  },
];

export const getSeoPageBySlug = (slug: string): SeoPageConfig | undefined =>
  SEO_PAGES.find((page) => page.slug === slug);

export const getOfficeByCityId = (cityId: OfficeLocation['id']): OfficeLocation =>
  OFFICE_LOCATIONS.find((office) => office.id === cityId) ?? OFFICE_LOCATIONS[0];

export const getPageJsonLd = (page: SeoPageConfig, origin = BUSINESS_INFO.siteUrl) => {
  const office = getOfficeByCityId(page.cityId);
  const baseOrigin = origin.replace(/\/+$/, '');
  const pageUrl = `${baseOrigin}/${page.slug}`;
  const logoUrl = `${baseOrigin}/logo.png`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${baseOrigin}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: page.primaryKeyword,
            item: pageUrl,
          },
        ],
      },
      {
        '@type': page.serviceType === 'taxi-service' ? 'TaxiService' : 'AutoRental',
        name: `${BUSINESS_INFO.name} — ${page.primaryKeyword}`,
        description: page.metaDescription,
        url: pageUrl,
        logo: logoUrl,
        image: logoUrl,
        telephone: `+91-${office.phoneNumber}`,
        email: BUSINESS_INFO.email,
        priceRange: '₹1,200 - ₹8,500',
        areaServed: {
          '@type': 'City',
          name: `${page.city}, ${page.state}`,
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress: office.address,
          addressLocality: page.city,
          addressRegion: page.state,
          addressCountry: 'IN',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: page.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };
};
