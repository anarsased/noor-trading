export const businessInfo = {
  name: "Noor Trading",
  tagline: "Premium Recondition & Brand New Cars",
  address: "Modina Tower, West Subid Bazar, Sunamgonj Road, Sylhet, Bangladesh",
  phones: ["01715-861001", "+8801615860998", "01672-232646"],
  whatsapp: "+81 80-9459-9205", // Japan WhatsApp
  email: "noortrading400@gmail.com",
  memberId: "BARVIDA Member ID: 2128",
  openingHours: "Sat-Thu: 10:00 AM - 9:00 PM",
  about: "We have a huge collection of most popular Brand New and Recondition cars in our showrooms. We will try to serve you with the best products. Trust Noor Trading for your next vehicle purchase.",
  socials: {
    facebook: "https://www.facebook.com/noortrading777/",
    instagram: "#",
    youtube: "#"
  }
};

export const features = [
  { id: 1, title: "Auction Verified", description: "All our imported cars are 100% auction verified with authentic sheets." },
  { id: 2, title: "Bank Financing", description: "Easy EMI and auto loan facilities available with our partner banks." },
  { id: 3, title: "After Sales Service", description: "Comprehensive warranty and dedicated after-sales support." },
  { id: 4, title: "Direct Import", description: "Import your dream car directly from Japan with live auction bidding." }
];

export const cars = [
  {
    id: 1,
    brand: "Toyota",
    model: "Yaris Cross Hybrid Z",
    year: 2021,
    price: "BDT 38,50,000",
    numericPrice: 3850000,
    mileage: "12,000 km",
    fuelType: "Hybrid",
    transmission: "Automatic",
    engine: "1500 cc",
    color: "Pearl White",
    grade: "4.5",
    features: ["Panoramic View Monitor", "Power Back Door", "Toyota Safety Sense", "Leather Seats"],
    images: ["https://images.unsplash.com/photo-1550355291-bbee04a92027?q=80&w=1000&auto=format&fit=crop"],
    isSold: false,
    featured: true,
    condition: "Recondition"
  },
  {
    id: 2,
    brand: "Toyota",
    model: "Corolla Cross G",
    year: 2022,
    price: "BDT 42,00,000",
    numericPrice: 4200000,
    mileage: "8,500 km",
    fuelType: "Hybrid",
    transmission: "Automatic",
    engine: "1800 cc",
    color: "Black",
    grade: "5",
    features: ["Sunroof", "Modellista Bodykit", "360 Camera", "Premium Audio"],
    images: ["https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=1000&auto=format&fit=crop"],
    isSold: false,
    featured: true,
    condition: "Recondition"
  },
  {
    id: 3,
    brand: "Toyota",
    model: "Prius S Touring",
    year: 2023,
    price: "BDT 55,00,000",
    numericPrice: 5500000,
    mileage: "5,000 km",
    fuelType: "Hybrid",
    transmission: "Automatic",
    engine: "1800 cc",
    color: "Silver",
    grade: "S",
    features: ["Advanced Park", "Digital Inner Mirror", "19-inch Alloys", "Heated Seats"],
    images: ["https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=1000&auto=format&fit=crop"],
    isSold: false,
    featured: true,
    condition: "Brand New"
  },
  {
    id: 4,
    brand: "Honda",
    model: "Vezel e:HEV Z",
    year: 2021,
    price: "BDT 39,50,000",
    numericPrice: 3950000,
    mileage: "15,000 km",
    fuelType: "Hybrid",
    transmission: "Automatic",
    engine: "1500 cc",
    color: "Premium Crystal Red",
    grade: "4.5",
    features: ["Honda Sensing", "Hands-free Tailgate", "Panoramic Roof", "Wireless Charger"],
    images: ["https://images.unsplash.com/photo-1619767886558-efdc259cde1a?q=80&w=1000&auto=format&fit=crop"],
    isSold: false,
    featured: false,
    condition: "Recondition"
  },
  {
    id: 5,
    brand: "Mazda",
    model: "CX-5 XD Proactive",
    year: 2020,
    price: "BDT 45,00,000",
    numericPrice: 4500000,
    mileage: "22,000 km",
    fuelType: "Diesel",
    transmission: "Automatic",
    engine: "2200 cc",
    color: "Soul Red Crystal",
    grade: "4",
    features: ["Bose Sound System", "Head-up Display", "AWD", "Leather Interior"],
    images: ["https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=1000&auto=format&fit=crop"],
    isSold: true,
    featured: false,
    condition: "Recondition"
  },
  {
    id: 6,
    brand: "Mitsubishi",
    model: "Outlander PHEV G",
    year: 2019,
    price: "BDT 48,00,000",
    numericPrice: 4800000,
    mileage: "35,000 km",
    fuelType: "Plug-in Hybrid",
    transmission: "Automatic",
    engine: "2400 cc",
    color: "Graphite Gray",
    grade: "4",
    features: ["Super All-Wheel Control", "Power Tailgate", "Apple CarPlay", "Heated Steering"],
    images: ["https://images.unsplash.com/photo-1469285994282-454cbe0c3042?q=80&w=1000&auto=format&fit=crop"],
    isSold: false,
    featured: false,
    condition: "Recondition"
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Rahim Chowdhury",
    role: "Business Owner",
    content: "Bought a Toyota Harrier from Noor Trading. Their service is excellent and the car was exactly as described in the auction sheet.",
    rating: 5
  },
  {
    id: 2,
    name: "Kamrul Hasan",
    role: "Doctor",
    content: "Very professional team. They helped me with bank loan processing which made buying my dream car completely hassle-free.",
    rating: 5
  }
];
