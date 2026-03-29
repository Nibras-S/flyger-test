export interface Airport {
  code: string;
  name: string;
  city: string;
  fullName: string;
  description: string;
  services: string[];
  features: string[];
  seoKeywords: string[];
}

export const airports: Record<string, Airport> = {
  omdb: {
    code: "OMDB",
    name: "Dubai International Airport",
    city: "Dubai",
    fullName: "Dubai International Airport (OMDB/DXB)",
    description: "Flyger Aviation Services provides professional and reliable ground handling services at Dubai International Airport (OMDB). As one of the busiest aviation hubs globally, OMDB requires precision, coordination, and compliance — all of which Flyger delivers with excellence.",
    services: [
      "Ground Handling",
      "Passenger Assistance",
      "Fuel Coordination",
      "Aircraft Cleaning",
      "Flight Permits",
      "Crew Support",
      "VIP Services",
      "HOTAC Arrangements"
    ],
    features: [
      "Fast turnaround times",
      "Seamless coordination with airport authorities",
      "24/7 operational support",
      "Competitive pricing",
      "Dedicated account management",
      "Real-time flight tracking"
    ],
    seoKeywords: [
      "OMDB Ground Handling",
      "Dubai Aviation Services",
      "UAE Handling Agent",
      "Private Jet Handling Dubai",
      "Dubai Airport Services",
      "DXB Ground Support"
    ]
  },
  omdw: {
    code: "OMDW",
    name: "Al Maktoum International Airport",
    city: "Dubai World Central",
    fullName: "Al Maktoum International Airport (OMDW/DWC)",
    description: "Flyger Aviation Services offers comprehensive aviation support at Al Maktoum International Airport (OMDW), Dubai's second international airport strategically located at Dubai World Central. Our services ensure seamless operations for private and commercial aviation.",
    services: [
      "Ground Handling",
      "Passenger Assistance",
      "Fuel Coordination",
      "Aircraft Cleaning",
      "Flight Permits",
      "Crew Support",
      "Cargo Handling",
      "Technical Support"
    ],
    features: [
      "Strategic location at DWC",
      "Less congestion than OMDB",
      "Modern facilities",
      "24/7 availability",
      "Competitive handling rates",
      "Quick slot availability"
    ],
    seoKeywords: [
      "OMDW Ground Handling",
      "Dubai World Central Aviation",
      "Al Maktoum Airport Services",
      "DWC Private Jet Handling",
      "Dubai South Aviation"
    ]
  },
  omaa: {
    code: "OMAA",
    name: "Abu Dhabi International Airport",
    city: "Abu Dhabi",
    fullName: "Abu Dhabi International Airport (OMAA/AUH)",
    description: "Flyger Aviation Services delivers premium ground handling and aviation support at Abu Dhabi International Airport (OMAA). As the UAE capital's main gateway, OMAA handles significant private and commercial traffic, and Flyger ensures every operation meets the highest standards.",
    services: [
      "Ground Handling",
      "VIP Terminal Services",
      "Fuel Coordination",
      "Aircraft Cleaning",
      "Flight Permits",
      "Crew Support",
      "Immigration Assistance",
      "Royal Terminal Coordination"
    ],
    features: [
      "New Midfield Terminal expertise",
      "Royal/VIP terminal access",
      "Premium service standards",
      "24/7 operations",
      "Government flight expertise",
      "Multi-lingual support"
    ],
    seoKeywords: [
      "OMAA Ground Handling",
      "Abu Dhabi Aviation Services",
      "AUH Private Jet Handling",
      "Abu Dhabi Airport Services",
      "UAE Capital Aviation Support"
    ]
  },
  omal: {
    code: "OMAL",
    name: "Al Ain International Airport",
    city: "Al Ain",
    fullName: "Al Ain International Airport (OMAL/AAN)",
    description: "Flyger Aviation Services provides reliable aviation support at Al Ain International Airport (OMAL). Serving the UAE's Garden City, our team delivers efficient ground handling and operational support for private and regional aviation operations.",
    services: [
      "Ground Handling",
      "Passenger Assistance",
      "Fuel Coordination",
      "Aircraft Parking",
      "Flight Permits",
      "Crew Support",
      "Technical Stops",
      "Maintenance Coordination"
    ],
    features: [
      "Strategic inland location",
      "Less traffic congestion",
      "Ideal for technical stops",
      "Flexible slot availability",
      "Competitive pricing",
      "Quick turnaround capability"
    ],
    seoKeywords: [
      "OMAL Ground Handling",
      "Al Ain Aviation Services",
      "Al Ain Airport Services",
      "UAE Regional Airport Handling",
      "Technical Stop UAE"
    ]
  },
  omsj: {
    code: "OMSJ",
    name: "Sharjah International Airport",
    city: "Sharjah",
    fullName: "Sharjah International Airport (OMSJ/SHJ)",
    description: "Flyger Aviation Services offers comprehensive ground handling services at Sharjah International Airport (OMSJ). Known for its cargo operations and growing private aviation traffic, Sharjah provides an excellent alternative hub in the UAE.",
    services: [
      "Ground Handling",
      "Passenger Assistance",
      "Fuel Coordination",
      "Aircraft Cleaning",
      "Flight Permits",
      "Cargo Coordination",
      "Crew Support",
      "Aircraft Maintenance Liaison"
    ],
    features: [
      "24/7 airport operations",
      "Cargo expertise",
      "Cost-effective alternative",
      "MRO facilities nearby",
      "Flexible operations",
      "Quick permit processing"
    ],
    seoKeywords: [
      "OMSJ Ground Handling",
      "Sharjah Aviation Services",
      "SHJ Airport Services",
      "Sharjah Private Jet Handling",
      "UAE Northern Emirates Aviation"
    ]
  }
};

export const airportCodes = Object.keys(airports);

export function getAirport(code: string): Airport | undefined {
  return airports[code.toLowerCase()];
}

export function getAllAirports(): Airport[] {
  return Object.values(airports);
}
