export interface OfficeLocation {
  id: string;
  city: string;
  label: string;
  serviceTitle: string;
  address: string;
  phoneNumber: string;
  displayPhone: string;
  googleMapsEmbedUrl: string;
  googleMapsShareUrl: string;
}

export const BUSINESS_INFO = {
  name: "Maa Durga Travels & Car Rental",
  siteUrl: "https://www.maadurgatravels.com",
  whatsappNumber: "7061627992",
  phoneNumber: "7061627992",
  displayPhone: "+91 7061627992",
  googleMapsEmbedUrl: "https://maps.google.com/maps?q=Maa%20Durga%20Travels%20&%20Car%20Rental%20Bhagalpur&t=&z=14&ie=UTF8&iwloc=&output=embed",
  googleMapsShareUrl: "https://maps.app.goo.gl/ddkoVAjwiwN8wnPNA",
  email: "maadurgatravelsandcarrental@gmail.com",
  address: "Bhagalpur, Bihar, India"
};

export const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    id: "bhagalpur",
    city: "Bhagalpur",
    label: "Head Office",
    serviceTitle: "Car Rental & Taxi Service in Bhagalpur",
    address: "Bhagalpur, Bihar, India",
    phoneNumber: "7061627992",
    displayPhone: "+91 7061627992",
    googleMapsEmbedUrl: BUSINESS_INFO.googleMapsEmbedUrl,
    googleMapsShareUrl: BUSINESS_INFO.googleMapsShareUrl
  },
  {
    id: "banka",
    city: "Banka",
    label: "Banka Office",
    serviceTitle: "Car Rental & Taxi Service in Banka",
    address: "Nehru Colony, Banka, Bihar 813102",
    phoneNumber: "9279423329",
    displayPhone: "+91 9279423329",
    googleMapsEmbedUrl: "https://maps.google.com/maps?q=Nehru%20Colony%2C%20Banka%2C%20Bihar%20813102&t=&z=15&ie=UTF8&iwloc=&output=embed",
    googleMapsShareUrl: "https://www.google.com/maps/search/?api=1&query=Nehru%20Colony%2C%20Banka%2C%20Bihar%20813102"
  },
  {
    id: "deoghar",
    city: "Deoghar",
    label: "Deoghar Office",
    serviceTitle: "Car Rental & Taxi Service in Deoghar",
    address: "Shiv Ram Jha Chowk, Near Hanuman Temple, Williams Town, Deoghar, Jharkhand 814112",
    phoneNumber: "6206220630",
    displayPhone: "+91 6206220630",
    googleMapsEmbedUrl: "https://maps.google.com/maps?q=Shiv%20Ram%20Jha%20Chowk%2C%20Williams%20Town%2C%20Deoghar%2C%20Jharkhand%20814112&t=&z=15&ie=UTF8&iwloc=&output=embed",
    googleMapsShareUrl: "https://www.google.com/maps/search/?api=1&query=Shiv%20Ram%20Jha%20Chowk%2C%20Near%20Hanuman%20Temple%2C%20Williams%20Town%2C%20Deoghar%2C%20Jharkhand%20814112"
  },
  {
    id: "patna",
    city: "Patna",
    label: "Patna Office",
    serviceTitle: "Car Rental & Taxi Service in Patna",
    address: "Shyama, Manali Manor Apartment, Jagdeopath, 150 Mtrs South of Pillar 10, Bailey Rd, Patna, Bihar 800014",
    phoneNumber: "9279423329",
    displayPhone: "+91 9279423329",
    googleMapsEmbedUrl: "https://maps.google.com/maps?q=Manali%20Manor%20Apartment%2C%20Jagdeopath%2C%20Bailey%20Rd%2C%20Patna%2C%20Bihar%20800014&t=&z=15&ie=UTF8&iwloc=&output=embed",
    googleMapsShareUrl: "https://www.google.com/maps/search/?api=1&query=Shyama%2C%20Manali%20Manor%20Apartment%2C%20Jagdeopath%2C%20Bailey%20Rd%2C%20Patna%2C%20Bihar%20800014"
  }
];

export interface Vehicle {
  id: string;
  name: string;
  type: "Sedan" | "SUV";
  examples: string[];
  pricePerDay: number;
  features: string[];
  image: string;
}

export const VEHICLES: Vehicle[] = [
  {
    id: "sedan-cars",
    name: "Sedan Vehicles",
    type: "Sedan",
    examples: ["Dzire", "Punch", "Nexon", "Similar Sedan Vehicles"],
    pricePerDay: 1200,
    features: [
      "Air Conditioning (AC)",
      "Comfortable 5-Seater Seating",
      "Highly Fuel Efficient",
      "Ideal for Small Families & Business Trips"
    ],
    image: "sedan"
  },
  {
    id: "suv-vehicles",
    name: "SUV Vehicles",
    type: "SUV",
    examples: ["Scorpio", "Ertiga", "Rumion", "Similar SUVs"],
    pricePerDay: 1500,
    features: [
      "Spacious 7-8 Seater Cabin",
      "Perfect for Group & Family Travel",
      "Superior Long-Distance Ride Comfort",
      "Premium Styling & High Ground Clearance"
    ],
    image: "suv"
  },
  {
    id: "innova-crysta",
    name: "Innova Crysta",
    type: "SUV",
    examples: ["Innova Crysta", "Premium MUV"],
    pricePerDay: 2500,
    features: [
      "Ultra-Spacious 7-Seater Premium Cabin",
      "Captain Seats & Advanced Climate Control",
      "Perfect for VIP Travels, Events & Corporate Outings",
      "Ultimate Ride Quality & Quiet Highway Cruise"
    ],
    image: "innova"
  }
];

export interface TaxiRoute {
  id: string;
  from: string;
  to: string;
  sedanPrice: number;
  suvPrice: number;
  innovaPrice: number;
}

export const TAXI_ROUTES: TaxiRoute[] = [
  {
    id: "bgp-patna",
    from: "Bhagalpur",
    to: "Patna",
    sedanPrice: 6000,
    suvPrice: 6500,
    innovaPrice: 8500
  },
  {
    id: "bgp-deoghar",
    from: "Bhagalpur",
    to: "Deoghar",
    sedanPrice: 3000,
    suvPrice: 3500,
    innovaPrice: 5000
  },
  {
    id: "bgp-purnia",
    from: "Bhagalpur",
    to: "Purnia",
    sedanPrice: 3000,
    suvPrice: 3500,
    innovaPrice: 5000
  },
  {
    id: "bgp-gaya",
    from: "Bhagalpur",
    to: "Gaya",
    sedanPrice: 6000,
    suvPrice: 7000,
    innovaPrice: 8000
  }
];

export interface TourPackage {
  id: string;
  name: string;
  pricePerPerson: number;
  duration: string;
  highlights: string[];
  image: string;
}

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: "deoghar-tour",
    name: "Deoghar Tour",
    pricePerPerson: 1000,
    duration: "Full Day / Custom",
    highlights: [
      "Baba Baidyanath Temple Darshan",
      "Spiritual & Sacred Experience",
      "Comfortable Hassle-Free Travel",
      "Perfect for Family Pilgrimages"
    ],
    image: "deoghar"
  },
  {
    id: "tarapith-tour",
    name: "Tarapith Tour",
    pricePerPerson: 1500,
    duration: "1-2 Days Custom",
    highlights: [
      "Tarapith Temple & Sacred Shrines",
      "Smooth & Safe Long Distance Drive",
      "Customizable & Guided Trip Plans",
      "Comfortable & Well-Maintained Vehicle"
    ],
    image: "tarapith"
  },
  {
    id: "bodhgaya-tour",
    name: "Bodh Gaya Tour",
    pricePerPerson: 1500,
    duration: "1-2 Days Custom",
    highlights: [
      "Mahabodhi Temple & Great Buddha Statue",
      "Peaceful Buddhist Pilgrimage Sites",
      "Serene & Spiritual Group Experience",
      "Spacious Vehicle with Expert Guide Driver"
    ],
    image: "bodhgaya"
  },
  {
    id: "nepal-tour",
    name: "Nepal Tour",
    pricePerPerson: 0,
    duration: "4-7 Days Custom",
    highlights: [
      "Pashupatinath & Boudhanath Temples",
      "Pokhara Lake & Mountain Views",
      "Lumbini Buddhist Circuit",
      "Border Entry Assistance Provided"
    ],
    image: "nepal"
  },
  {
    id: "gangtok-tour",
    name: "Gangtok Tour",
    pricePerPerson: 0,
    duration: "3-5 Days Custom",
    highlights: [
      "Nathu La Pass & Tsomgo Lake",
      "Rumtek Monastery Darshan",
      "Ganesh Tok & Hanuman Tok Viewpoints",
      "Scenic Himalayan Highway Drive"
    ],
    image: "gangtok"
  },
  {
    id: "darjeeling-tour",
    name: "Darjeeling Tour",
    pricePerPerson: 0,
    duration: "2-4 Days Custom",
    highlights: [
      "Tiger Hill Sunrise & Kanchenjunga Views",
      "Darjeeling Himalayan Railway (Toy Train)",
      "Tea Garden Estate Visits",
      "Batasia Loop & Peace Pagoda"
    ],
    image: "darjeeling"
  },
  {
    id: "varanasi-tour",
    name: "Varanasi Tour",
    pricePerPerson: 0,
    duration: "2-3 Days Custom",
    highlights: [
      "Ganga Aarti at Dashashwamedh Ghat",
      "Kashi Vishwanath Temple Darshan",
      "Sarnath Buddhist Circuit",
      "Sunrise Boat Ride on the Ganges"
    ],
    image: "varanasi"
  },
  {
    id: "uttarakhand-tour",
    name: "Uttarakhand Tour",
    pricePerPerson: 0,
    duration: "4-7 Days Custom",
    highlights: [
      "Char Dham Yatra — Badrinath, Kedarnath",
      "Haridwar & Rishikesh Spiritual Tour",
      "Jim Corbett National Park Visit",
      "Nainital Lake & Mussoorie Hills"
    ],
    image: "uttarakhand"
  }
];

export const SERVICES = [
  {
    id: "car-rental-bhagalpur",
    title: "Car Rental & Taxi Service in Bhagalpur",
    icon: "map-pin",
    description: "Reliable and affordable car rental and taxi service across Bhagalpur city and surrounding areas."
  },
  {
    id: "car-rental-banka",
    title: "Car Rental & Taxi Service in Banka",
    icon: "map-pin",
    description: "Trusted local and outstation cabs in Banka from our Nehru Colony office. Call +91 9279423329."
  },
  {
    id: "car-rental-deoghar",
    title: "Car Rental & Taxi Service in Deoghar",
    icon: "map-pin",
    description: "Comfortable cabs in Deoghar near Williams Town & Hanuman Temple for pilgrimages and travel. Call +91 6206220630."
  },
  {
    id: "car-rental-patna",
    title: "Car Rental & Taxi Service in Patna",
    icon: "map-pin",
    description: "Premium cab and taxi services from our Bailey Rd, Jagdeopath office in Patna. Call +91 9279423329."
  },
  {
    id: "airport-transfer",
    title: "Airport Transfer",
    icon: "plane",
    description: "Timely and professional airport pickup & drop service to Patna, Ranchi, Bagdogra & Deoghar airports."
  },
  {
    id: "wedding-car",
    title: "Car Rental For Weddings",
    icon: "heart",
    description: "Beautifully decorated wedding cars for your special occasion. Make your wedding day unforgettable."
  },
  {
    id: "local-cab",
    title: "Local Cab",
    icon: "car",
    description: "Convenient local cab services within the city for daily commutes, errands, and meetings."
  },
  {
    id: "corporate-booking",
    title: "Corporate Booking",
    icon: "briefcase",
    description: "Dedicated corporate cab solutions for employee transport, client pickups, and business events."
  },
  {
    id: "taxi-service",
    title: "Taxi Service",
    icon: "navigation",
    description: "Professional taxi service available 24/7 across Bihar and Jharkhand for all your travel needs."
  },
  {
    id: "outstation-car-rental",
    title: "Car Rental For Outstation",
    icon: "route",
    description: "Comfortable and affordable outstation cab service to major cities and pilgrimage destinations."
  },
  {
    id: "groom-cars",
    title: "Groom Cars",
    icon: "sparkles",
    description: "Premium flower-decorated groom cars to make the groom's arrival truly grand and memorable."
  }
];

export const WHY_CHOOSE_US = [
  { title: "Affordable Pricing", description: "Outstation round trips starting at just ₹12/km. Clear pricing with no hidden charges." },
  { title: "Experienced Drivers", description: "Highly skilled, licensed drivers familiar with all outstation routes." },
  { title: "Clean Vehicles", description: "Thoroughly sanitized, clean, and well-maintained fleet for your comfort." },
  { title: "Safe Journey", description: "Safety first with regularly inspected vehicles and safe driving practices." },
  { title: "24×7 WhatsApp Support", description: "Book, modify, or query anytime. We are always online on WhatsApp." },
  { title: "Family Friendly Service", description: "Polite drivers, child safety friendly, and comfortable seating layouts." },
  { title: "One Way Taxi Available", description: "Only pay for one direction on our popular outstation routes." },
  { title: "Tour Packages", description: "Handcrafted, affordable packages for pilgrimages and holiday trips." },
  { title: "On Time Pickup", description: "Punctuality is our guarantee. No delays, get started on your journey on time." }
];

export const TESTIMONIALS = [
  {
    name: "Rajesh Kumar",
    rating: 5,
    text: "Very affordable service. Driver was polite and punctual. The car was clean and the ride to Patna was extremely smooth.",
    location: "Bihar"
  },
  {
    name: "Suman Devi",
    rating: 5,
    text: "Booked Deoghar tour with family. Excellent experience. The booking process on WhatsApp was quick, and the driver took care of everything.",
    location: "Deoghar Trip"
  },
  {
    name: "Amit Singh",
    rating: 5,
    text: "Clean vehicle and smooth journey. I regularly use their one-way taxi service for business trips to Purnia. Best rates in town.",
    location: "Purnia Trip"
  },
  {
    name: "Vikram Shah",
    rating: 5,
    text: "Best taxi service in Bhagalpur, Banka, Patna & Deoghar. Punctual pickup at 4 AM, highly professional driver, and neat Ertiga SUV. Recommended for family travel.",
    location: "Patna"
  }
];

export const FAQS = [
  {
    question: "Where are your branch offices located?",
    answer: "We operate offices in Bhagalpur (Head Office), Banka (Nehru Colony, Banka, Bihar 813102), Deoghar (Shiv Ram Jha Chowk, near Hanuman Temple, Williams Town, Deoghar, Jharkhand 814112), and Patna (Shyama, Manali Manor Apartment, Jagdeopath, Bailey Rd, Patna, Bihar 800014)."
  },
  {
    question: "Do you provide airport pickup?",
    answer: "Yes, we provide premium outstation pickup and drop-off services to Patna (PAT) airport, Ranchi (IXR) airport, Bagdogra (IXB) airport, and Deoghar airport directly from Bhagalpur, Banka, Patna & Deoghar."
  },
  {
    question: "Can I book a vehicle for multiple days?",
    answer: "Absolutely! You can book any vehicle from our fleet for single-day or multi-day outstation tours, family trips, weddings, or corporate travels. Contact us on WhatsApp for custom discounted rates."
  },
  {
    question: "Are your drivers experienced?",
    answer: "Yes, all our drivers are professionally licensed, highly experienced in highway driving, polite, punctual, and well-acquainted with routes throughout Bihar, Jharkhand, and West Bengal."
  },
  {
    question: "Is WhatsApp booking available?",
    answer: "Yes! WhatsApp booking is our primary and fastest channel. Simply click any booking button on our site, fill out your details, and send the message. We confirm and share driver details in minutes."
  },
  {
    question: "Do you provide outstation trips?",
    answer: "Yes, we specialize in outstation round trips, spiritual tour packages (Deoghar, Tarapith, Bodh Gaya), and one-way drops to major cities like Patna, Purnia, Gaya, and Ranchi."
  }
];

// WhatsApp URL generator helper
export const getWhatsAppLink = (message: string): string => {
  return `https://wa.me/91${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
};

// Prefilled message builders
export const buildGeneralBookingMsg = (vehicleType = "Any", pickup = "", destination = "", date = "", passengers = "") => {
  return `Hello Maa Durga Travels & Car Rental,

I would like to book a vehicle.

Vehicle: ${vehicleType}
Travel Date: ${date}
Pickup Location: ${pickup}
Destination: ${destination}
Passengers: ${passengers}

Please share availability.`;
};

export const buildVehicleBookingMsg = (vehicleName: string) => {
  return `Hello Maa Durga Travels & Car Rental,

I would like to book a vehicle.

Vehicle: ${vehicleName}

Please share details and availability.`;
};

export const buildRouteBookingMsg = (from: string, to: string, type: string, price: number) => {
  return `Hello Maa Durga Travels & Car Rental,

I would like to book a One-Way Taxi.

Route: ${from} → ${to}
Vehicle Class: ${type}
Expected Price: ₹${price}

Please share availability.`;
};

export const buildPackageBookingMsg = (packageName: string, startPrice: number) => {
  return `Hello Maa Durga Travels & Car Rental,

I would like to book a Tour Package.

Package: ${packageName}
Starting Price: ₹${startPrice} / Person

Please share itinerary details.`;
};
