export const COMPANY_INFO = {
  name: 'NG Town Car',
  altName: 'Seattle Town Car Service',
  tagline: 'On Time, Every Time. We Guarantee It',
  logoUrl: 'https://ngtowncar.com/wp-content/uploads/2022/09/logo-1.jpg',
  phone: '(206) 719-0015',
  phoneHref: 'tel:1-206-719-0015',
  email: 'ghazal@ngtowncar.com',
  address: 'Lynnwood, WA 98036',
  hours: '24/7 Available Car Service',
  experience: '20+ Years in Seattle Transportation',
  bookingPortal: 'https://book.mylimobiz.com/v4/ngtowncar/',
  serviceAreas: [
    'Seattle, WA',
    'Sea-Tac Airport (SEA)',
    'Bellevue, WA',
    'Redmond, WA',
    'Bothell, WA',
    'Sammamish, WA',
    'Lynnwood, WA',
    'Kirkland, WA',
    'Everett, WA',
    'Tacoma, WA',
    'Olympia, WA',
    'Vancouver, BC',
  ],
};

export const SERVICES = [
  {
    id: 'seattle-airport',
    title: 'Seattle Airport Car Service',
    shortTitle: 'Airport Transfer',
    category: 'Airport',
    badge: 'SEA-TAC FLAT RATE',
    image: 'https://ngtowncar.com/wp-content/uploads/2022/09/airport-transfer.jpg',
    secondaryImage: 'https://ngtowncar.com/wp-content/uploads/2024/03/GetPaidStock.com-652d9a3955068-1.jpg',
    summary:
      'Personal, hassle-free town car, SUV, and van transfers to/from Seattle-Tacoma Airport (Sea-Tac), downtown Seattle, hotels, and cruise ports.',
    highlights: [
      'Real-time flight tracking from wheels down',
      'Name sign at Baggage Claim & luggage assistance',
      'Automatic driver updates for 1–2 hr flight delays',
      'Flat-rate pricing by ZIP code (excludes 20% gratuity)',
    ],
  },
  {
    id: 'airport-suv-bothell',
    title: 'Airport SUV Car Service',
    shortTitle: 'SUV Chauffeur',
    category: 'SUV',
    badge: 'DOOR-TO-DOOR SUV',
    image: 'https://ngtowncar.com/wp-content/uploads/2024/03/27-1024x768.jpg',
    secondaryImage: 'https://ngtowncar.com/wp-content/uploads/2022/09/Worldwide-Airport-Service.jpg',
    summary:
      'Door-to-door luxury SUV chauffeur service in Bothell, WA and across Greater Seattle to/from Sea-Tac Airport for business, leisure, or special occasions.',
    highlights: [
      '5-passenger & 6–7 passenger luxury SUVs',
      'Private chauffeur included — never self-drive',
      'Heated seats, Wi-Fi & climate control',
      'Available 24/7 for early & late flights',
    ],
  },
  {
    id: 'suv-rental-sammamish',
    title: 'SUV Car Rental (Chauffeur Included)',
    shortTitle: 'Luxury SUV',
    category: 'SUV',
    badge: 'CHAUFFEUR INCLUDED',
    image: 'https://ngtowncar.com/wp-content/uploads/2024/03/5-1024x768.jpg',
    summary:
      'Chauffeur-driven luxury SUV rentals in Sammamish, WA and the Eastside for corporate functions, weddings, birthdays, sports trips, and airport transfers.',
    highlights: [
      'Premium models including Range Rover, G-Class & BMW X7',
      'Police-checked, drug-tested & insured chauffeurs',
      'Flexible hourly or point-to-point scheduling',
      'Complimentary Wi-Fi & state-of-the-art audio',
    ],
  },
  {
    id: 'proms-events',
    title: 'Proms & Event Transport',
    shortTitle: 'Events & Proms',
    category: 'Events',
    badge: 'SPECIAL OCCASIONS',
    image: 'https://ngtowncar.com/wp-content/uploads/2022/09/Prom.jpg',
    summary:
      'Arrive safely and in style for proms, weddings, galas, concerts, and milestone celebrations throughout Lynnwood, Seattle, and the Eastside.',
    highlights: [
      'Dedicated chauffeur for seamless arrival & pickup',
      'Executive Town Cars, Luxury SUVs & Vans',
      'Custom itinerary & multi-stop coordination',
      'Licensed, insured & vetted drivers',
    ],
  },
  {
    id: 'group-van',
    title: 'Group Van Transportation',
    shortTitle: 'Group Van',
    category: 'Group',
    badge: 'UP TO 11 PASSENGERS',
    image: 'https://ngtowncar.com/wp-content/uploads/2022/09/Groups-Transportation.jpg',
    summary:
      'Spacious group van transportation in Marysville, Seattle, and the Pacific Northwest for corporate teams, airport groups, and Vancouver, BC trips.',
    highlights: [
      'Up to 11 passengers in Seattle area (10 for Vancouver BC)',
      '+$90 over Sea-Tac base rate for airport transfers',
      'Ample room for group luggage & gear',
      'Ideal for corporate retreats & cruise terminals',
    ],
  },
  {
    id: 'family-transportation',
    title: 'Family Transportation',
    shortTitle: 'Family Rides',
    category: 'Group',
    badge: 'SAFE & RELIABLE',
    image: 'https://ngtowncar.com/wp-content/uploads/2022/09/Family.jpg',
    summary:
      'Comfortable, dependable private transportation for families traveling to Sea-Tac Airport, school/sports events, or weekend getaways.',
    highlights: [
      'Spacious 5–7 passenger SUVs or 11-passenger Vans',
      'Medical aid kit & advanced safety features on board',
      'Patient, courteous chauffeurs assisting with bags',
      '24/7 dispatch support at (206) 719-0015',
    ],
  },
];

export const VEHICLES = [
  {
    id: 'town-car-sedan',
    name: 'Executive Town Car / Sedan',
    collection: 'BUSINESS & AIRPORT',
    category: 'Sedan',
    passengers: 'Up to 3',
    maxPassengers: 3,
    luggageNote: 'Standard trunk capacity',
    chauffeurIncluded: true,
    seatacAddon: 0,
    startingFrom: '$45',
    rateLabel: 'Base Sea-Tac Rate',
    vancouverRate: 550,
    rating: '5.0',
    image: '/car%20img.jpg',
    gallery: [
      '/car%20img.jpg',
      'https://ngtowncar.com/wp-content/uploads/2024/03/GetPaidStock.com-652d9a3955068-1.jpg',
    ],
    description:
      'Classic private town car service for solo executives, couples, and up to 3 passengers. Ideal for Sea-Tac Airport transfers and downtown Seattle hourly trips.',
    features: [
      'Free Wi-Fi',
      'Heated Seats',
      'Quality A/C',
      'Amplifier Audio',
      'Safety & Aid Kit',
    ],
  },
  {
    id: 'luxury-suv-5',
    name: 'Luxury SUV (5-Passenger)',
    collection: 'LUXURY SUV FLEET',
    category: 'SUV',
    passengers: 'Up to 5',
    maxPassengers: 5,
    luggageNote: 'Spacious SUV cargo',
    chauffeurIncluded: true,
    seatacAddon: 20,
    startingFrom: '+$20',
    rateLabel: '+$20 over Sea-Tac base',
    vancouverRate: null,
    rating: '5.0',
    image: 'https://ngtowncar.com/wp-content/uploads/2024/03/27-1024x768.jpg',
    gallery: [
      'https://ngtowncar.com/wp-content/uploads/2024/03/27-1024x768.jpg',
      'https://ngtowncar.com/wp-content/uploads/2022/09/Worldwide-Airport-Service.jpg',
    ],
    description:
      'Refined 5-passenger luxury SUV with a dedicated professional chauffeur. Mentioned fleet models include Range Rover, Mercedes-Benz G-Class, and BMW X7.',
    features: [
      'Chauffeur Included',
      'Free Wi-Fi',
      'Heated Seats',
      'Quality A/C',
      'Advanced Safety',
    ],
  },
  {
    id: 'luxury-suv-7',
    name: 'Luxury SUV (6–7 Passenger)',
    collection: 'EXECUTIVE SUV',
    category: 'SUV',
    passengers: 'Up to 7',
    maxPassengers: 7,
    luggageNote: 'Extended SUV cargo',
    chauffeurIncluded: true,
    seatacAddon: 35,
    startingFrom: '+$35',
    rateLabel: '+$35 over Sea-Tac base',
    vancouverRate: 660,
    rating: '5.0',
    image: 'https://ngtowncar.com/wp-content/uploads/2024/03/5-1024x768.jpg',
    gallery: [
      'https://ngtowncar.com/wp-content/uploads/2024/03/5-1024x768.jpg',
      'https://ngtowncar.com/wp-content/uploads/2022/09/Family.jpg',
    ],
    description:
      'Full-size 6 to 7 passenger luxury SUV built for families, corporate groups, and extra luggage. Available for Sea-Tac transfers and Vancouver, BC trips ($660).',
    features: [
      '6–7 Passengers',
      'Free Wi-Fi',
      'Heated Seats',
      'Music System',
      'Medical Aid Kit',
    ],
  },
  {
    id: 'group-van-11',
    name: 'Group / Executive Van',
    collection: 'GROUP & EVENT FLEET',
    category: 'Van',
    passengers: 'Up to 11',
    maxPassengers: 11,
    luggageNote: 'Group luggage bay',
    chauffeurIncluded: true,
    seatacAddon: 90,
    startingFrom: '+$90',
    rateLabel: '+$90 over Sea-Tac base',
    vancouverRate: 950,
    rating: '5.0',
    image: 'https://ngtowncar.com/wp-content/uploads/2022/09/Groups-Transportation.jpg',
    gallery: [
      'https://ngtowncar.com/wp-content/uploads/2022/09/Groups-Transportation.jpg',
      'https://ngtowncar.com/wp-content/uploads/2022/09/Prom.jpg',
    ],
    description:
      'Spacious executive group van seating up to 11 passengers in the Seattle area (10 passengers for Vancouver, BC at $950). Perfect for corporate teams and events.',
    features: [
      'Up to 11 Guests',
      'Free Wi-Fi',
      'Quality A/C',
      'Group Luggage',
      '24/7 Dispatch',
    ],
  },
];

// Verified Sea-Tac Flat Rates by ZIP & City from https://ngtowncar.com/rates/
export const SEATAC_ZONES = [
  { id: '98188', label: 'SeaTac (98188)', city: 'SeaTac', baseRate: 45 },
  { id: '98101', label: 'Downtown Seattle (98101)', city: 'Seattle', baseRate: 60 },
  { id: '98104', label: 'Seattle Pioneer Sq / Waterfront (98104)', city: 'Seattle', baseRate: 60 },
  { id: '98109', label: 'Queen Anne, Seattle (98109)', city: 'Queen Anne', baseRate: 75 },
  { id: '98105', label: 'U-District, Seattle (98105)', city: 'Seattle', baseRate: 85 },
  { id: '98117', label: 'Ballard / North Seattle (98117)', city: 'Seattle', baseRate: 80 },
  { id: '98005', label: 'Bellevue Downtown (98005)', city: 'Bellevue', baseRate: 70 },
  { id: '98008', label: 'East Bellevue (98008)', city: 'Bellevue', baseRate: 80 },
  { id: '98040', label: 'Mercer Island (98040)', city: 'Mercer Island', baseRate: 70 },
  { id: '98033', label: 'Kirkland (98033)', city: 'Kirkland', baseRate: 95 },
  { id: '98052', label: 'Redmond (98052)', city: 'Redmond', baseRate: 100 },
  { id: '98074', label: 'Sammamish (98074)', city: 'Sammamish', baseRate: 95 },
  { id: '98027', label: 'Issaquah (98027)', city: 'Issaquah', baseRate: 95 },
  { id: '98011', label: 'Bothell (98011)', city: 'Bothell', baseRate: 110 },
  { id: '98036', label: 'Lynnwood (98036)', city: 'Lynnwood', baseRate: 100 },
  { id: '98020', label: 'Edmonds (98020)', city: 'Edmonds', baseRate: 100 },
  { id: '98072', label: 'Woodinville (98072)', city: 'Woodinville', baseRate: 110 },
  { id: '98082', label: 'Mill Creek (98082)', city: 'Mill Creek', baseRate: 115 },
  { id: '98201', label: 'Everett (98201)', city: 'Everett', baseRate: 135 },
  { id: '98270', label: 'Marysville (98270)', city: 'Marysville', baseRate: 170 },
  { id: '98402', label: 'Tacoma Downtown (98402)', city: 'Tacoma', baseRate: 95 },
  { id: '98371', label: 'Puyallup (98371)', city: 'Puyallup', baseRate: 110 },
  { id: '98501', label: 'Olympia (98501)', city: 'Olympia', baseRate: 175 },
  { id: '98225', label: 'Bellingham (98225)', city: 'Bellingham', baseRate: 340 },
];

export const TESTIMONIALS = [
  {
    id: 'eric',
    author: 'Eric',
    rating: 5,
    quote:
      'I just wanted to thank you very much for the professional service provided to our family. The drivers were great and the cars were awesome! I’ll be sure to recommend Seattle Town Car Service with high regards.',
  },
  {
    id: 'billal',
    author: 'Billal.A',
    rating: 5,
    quote:
      'Seattle Town Car Service is amazing since they’re always detailed and ready to go. I think I have met all the drivers and can say all of them are great. I would recommend Seattle Town Car Service to anyone, they are highly professionals!',
  },
  {
    id: 'moss',
    author: 'Moss.M',
    rating: 5,
    quote:
      'Your drivers were excellent and your service was first class. No problem changing pick up times. I will pass your details on to my colleagues in my travel agency. One of the best limousine companies I have experienced.',
  },
];

/**
 * Checks whether a pickup time (HH:MM) falls in the verified late-night/early-morning window (11:00 PM - 5:00 AM).
 */
export function isLateNightPickup(timeStr) {
  if (!timeStr) return false;
  const [hourStr] = timeStr.split(':');
  const hour = Number(hourStr);
  if (Number.isNaN(hour)) return false;
  return hour >= 23 || hour < 5;
}

/**
 * Calculates a verified fare estimate ONLY when an exact published rate exists (Sea-Tac flat-rate or Vancouver BC).
 * Returns null when the trip requires a custom quote so we never invent pricing.
 */
export function calculateVerifiedFare({ serviceId, vehicleId, seatacZoneId, pickupTime, isVancouverTrip }) {
  const vehicle = VEHICLES.find((v) => v.id === vehicleId) || VEHICLES[0];
  const lateNight = isLateNightPickup(pickupTime);
  const lateNightFee = lateNight ? 20 : 0;

  if (isVancouverTrip) {
    if (!vehicle.vancouverRate) return null;
    return {
      type: 'vancouver',
      baseLabel: `Vancouver, BC Flat Rate (${vehicle.name})`,
      baseAmount: vehicle.vancouverRate,
      vehicleAddon: 0,
      lateNightFee,
      totalBeforeGratuity: vehicle.vancouverRate + lateNightFee,
      notes: [
        'Rates do not include 20% gratuity.',
        ...(lateNight ? ['Includes +$20 pickup fee (11:00 PM – 5:00 AM).'] : []),
      ],
    };
  }

  const isAirportFlatRate = serviceId === 'seattle-airport' || serviceId === 'airport-suv-bothell';
  if (!isAirportFlatRate || !seatacZoneId) {
    return null;
  }

  const zone = SEATAC_ZONES.find((z) => z.id === seatacZoneId);
  if (!zone) return null;

  const baseAmount = zone.baseRate;
  const vehicleAddon = vehicle.seatacAddon;
  const totalBeforeGratuity = baseAmount + vehicleAddon + lateNightFee;

  return {
    type: 'seatac',
    baseLabel: `Sea-Tac Flat Rate · ${zone.label}`,
    baseAmount,
    vehicleAddon,
    vehicleAddonLabel: vehicleAddon > 0 ? `${vehicle.name} upgrade` : null,
    lateNightFee,
    totalBeforeGratuity,
    notes: [
      'Rates do not include 20% gratuity.',
      'NO MEET AND GREET (curbside / baggage claim coordination via dispatch).',
      ...(lateNight ? ['Includes +$20 fee for pickups between 11:00 PM and 5:00 AM.'] : []),
    ],
  };
}
