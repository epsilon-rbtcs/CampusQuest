import type { CreatePlaceInput, PlaceHourInput, PlaceItemInput } from '@campusquest/shared';

export interface Place extends CreatePlaceInput {
  slug: string;
  hours: PlaceHourInput[];
  items: (PlaceItemInput & { id: string })[];
  isOpen: boolean; // Placeholder until the directory provides live status.
}

export function priceRange({ items, avgCostForTwo }: Place) {
  if (!items.length) {
    if (avgCostForTwo === 0) return 'Free';
    return avgCostForTwo ? `Rs. ${avgCostForTwo} for two` : 'Price not listed';
  }
  const prices = items.map((item) => item.priceInr);
  const low = Math.min(...prices);
  const high = Math.max(...prices);
  return low === high ? `Rs. ${low}` : `Rs. ${low} – Rs. ${high}`;
}

function schedule(days: number[], openTime: string, closeTime: string): PlaceHourInput[] {
  return days.map((dayOfWeek) => ({
    dayOfWeek,
    openTime,
    closeTime,
    crossesMidnight: closeTime < openTime,
  }));
}

// Mirror the local Prisma seed, with food and services first.
export const mockPlaces: Place[] = [
  {
    slug: 'bh1-nescafe-night-canteen',
    name: 'BH-1 Nescafe & Night Canteen',
    description: 'Go-to late-night hostel canteen for hot Maggi, cold coffee, and post-lab snacks.',
    category: 'food',
    zone: 'Boys Hostel Zone',
    latitude: 25.4312,
    longitude: 81.7689,
    address: 'Near Boys Hostel 1, IIIT Allahabad',
    avgCostForTwo: 140,
    isLateNight: true,
    isOpen: true,
    hours: schedule([0, 1, 2, 3, 4, 5, 6], '18:00', '03:30'),
    items: [
      {
        id: 'seed-item-bh1-maggi',
        name: 'Cheese Masala Maggi',
        priceInr: 45,
        category: 'snacks',
        isVeg: true,
        isPopular: true,
      },
      {
        id: 'seed-item-bh1-coffee',
        name: 'Iced Cold Coffee',
        priceInr: 50,
        category: 'beverages',
        isVeg: true,
        isPopular: true,
      },
      {
        id: 'seed-item-bh1-bunmaska',
        name: 'Toasted Bun Maska',
        priceInr: 30,
        category: 'snacks',
        isVeg: true,
        isPopular: false,
      },
    ],
  },
  {
    slug: 'jhalwa-chauraha-chai-corner',
    name: 'Jhalwa Chauraha Chai & Samosa Corner',
    description:
      'Classic roadside tea stall outside the main gate for evening chai and hot samosas.',
    category: 'food',
    zone: 'Jhalwa',
    latitude: 25.4328,
    longitude: 81.7731,
    address: 'Jhalwa Chauraha, Prayagraj',
    avgCostForTwo: 60,
    isLateNight: false,
    isOpen: false,
    hours: schedule([1, 6], '06:30', '22:00'),
    items: [
      {
        id: 'seed-item-jhalwa-chai',
        name: 'Adrak Cutting Chai',
        priceInr: 15,
        category: 'beverages',
        isVeg: true,
        isPopular: true,
      },
      {
        id: 'seed-item-jhalwa-samosa',
        name: 'Aloo Samosa (2 pcs)',
        priceInr: 24,
        category: 'snacks',
        isVeg: true,
        isPopular: true,
      },
    ],
  },
  {
    slug: 'saraswati-gate-medical-store',
    name: 'Saraswati Gate Medical & Essentials',
    description: 'Late-evening pharmacy and daily essentials shop near the campus gate.',
    category: 'essentials',
    zone: 'Jhalwa',
    latitude: 25.4318,
    longitude: 81.7722,
    address: 'Saraswati Gate Road, Jhalwa',
    avgCostForTwo: 100,
    isLateNight: true,
    isOpen: true,
    hours: schedule([0, 1, 3, 5], '08:00', '01:00'),
    items: [
      {
        id: 'seed-item-med-ors',
        name: 'Electral ORS Pack',
        priceInr: 22,
        category: 'pharmacy',
        isVeg: true,
        isPopular: true,
      },
      {
        id: 'seed-item-med-aid',
        name: 'Bandage & Antiseptic Kit',
        priceInr: 65,
        category: 'pharmacy',
        isVeg: true,
        isPopular: false,
      },
    ],
  },
  {
    slug: 'iiita-health-centre',
    name: 'IIITA Health Centre & Ambulance Bay',
    description: '24/7 campus medical clinic and emergency ambulance dispatch point.',
    category: 'essentials',
    zone: 'IIITA Campus',
    latitude: 25.4304,
    longitude: 81.7695,
    address: 'Health Centre Building, IIIT Allahabad',
    avgCostForTwo: 0,
    isLateNight: true,
    isOpen: true,
    hours: schedule([0], '00:00', '23:59'),
    items: [],
  },
  {
    slug: 'iiita-central-library-night-room',
    name: 'IIITA Central Library (Night Reading Room)',
    description:
      'Quiet air-conditioned study hall with power outlets open past midnight during exams.',
    category: 'study',
    zone: 'IIITA Campus',
    latitude: 25.4294,
    longitude: 81.7706,
    address: 'Central Library Block, IIIT Allahabad, Devghat, Jhalwa',
    avgCostForTwo: 0,
    isLateNight: true,
    isOpen: true,
    hours: schedule([1, 2, 3, 4, 5], '08:00', '02:00'),
    items: [],
  },
  {
    slug: 'muktaangan-open-air-theatre',
    name: 'Muktaangan Open Air Theatre',
    description:
      'Heart of IIITA cultural nights, Effervescence events, and late-evening jam sessions.',
    category: 'hangout',
    zone: 'IIITA Campus',
    latitude: 25.4299,
    longitude: 81.7701,
    address: 'Central Plaza, IIIT Allahabad',
    avgCostForTwo: 0,
    isLateNight: true,
    isOpen: false,
    hours: schedule([6], '00:00', '23:59'),
    items: [],
  },
  {
    slug: 'admin-lecture-hall-complex',
    name: 'Lecture Hall Complex (CC-1 / CC-2)',
    description: 'Main academic labs, coding contest venues, and daytime classrooms.',
    category: 'campus',
    zone: 'IIITA Campus',
    latitude: 25.4288,
    longitude: 81.7712,
    address: 'Academic Block, IIIT Allahabad',
    avgCostForTwo: 0,
    isLateNight: false,
    isOpen: false,
    hours: schedule([1], '08:00', '21:00'),
    items: [],
  },
];
