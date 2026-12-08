import type {Complaint, Coordinates, Projection, Ward, WeeklyStat} from '../types';

// Stores the simulated truck depot coordinates in central Jabalpur.
export const DEPOT: Coordinates = {
  latitude: 23.1815,
  longitude: 79.9512,
};

// Stores the 12 invented Jabalpur wards in fixed numeric order.
export const WARDS: readonly Ward[] = [
  {
    id: 1,
    latitude: 23.136,
    longitude: 79.908,
    nameEn: 'Badanpur, Shakti Nagar',
    nameHi: 'बदनपुर, शक्ति नगर',
  },
  {
    id: 2,
    latitude: 23.163,
    longitude: 79.936,
    nameEn: 'Napier Town',
    nameHi: 'नेपियर टाउन',
  },
  {
    id: 3,
    latitude: 23.173,
    longitude: 79.961,
    nameEn: 'Civil Lines',
    nameHi: 'सिविल लाइन्स',
  },
  {
    id: 4,
    latitude: 23.154,
    longitude: 79.921,
    nameEn: 'Madan Mahal',
    nameHi: 'मदन महल',
  },
  {
    id: 5,
    latitude: 23.192,
    longitude: 79.906,
    nameEn: 'Vijay Nagar',
    nameHi: 'विजय नगर',
  },
  {
    id: 6,
    latitude: 23.218,
    longitude: 79.946,
    nameEn: 'Adhartal',
    nameHi: 'अधारताल',
  },
  {
    id: 7,
    latitude: 23.152,
    longitude: 79.944,
    nameEn: 'Gorakhpur',
    nameHi: 'गोरखपुर',
  },
  {
    id: 8,
    latitude: 23.204,
    longitude: 80.002,
    nameEn: 'Ranjhi',
    nameHi: 'रांझी',
  },
  {
    id: 9,
    latitude: 23.178,
    longitude: 79.985,
    nameEn: 'Katra',
    nameHi: 'कटरा',
  },
  {
    id: 10,
    latitude: 23.164,
    longitude: 79.927,
    nameEn: 'Wright Town',
    nameHi: 'राइट टाउन',
  },
  {
    id: 11,
    latitude: 23.151,
    longitude: 79.895,
    nameEn: 'Garha',
    nameHi: 'गढ़ा',
  },
  {
    id: 12,
    latitude: 23.144,
    longitude: 79.965,
    nameEn: 'Sadar',
    nameHi: 'सदर',
  },
];

// Stores 17 synthetic seed complaints ordered newest first.
export const SEED_COMPLAINTS: readonly Complaint[] = [
  {
    category: 'overflowing-bin',
    date: '2026-12-07',
    id: 'SW-1017',
    note: 'Community bin near the main crossing is full since morning.',
    status: 'open',
    wardId: 1,
  },
  {
    category: 'missed-pickup',
    date: '2026-12-06',
    id: 'SW-1016',
    note: 'Morning collection cart skipped the inner lane.',
    status: 'open',
    wardId: 1,
  },
  {
    category: 'mixed-dumping',
    date: '2026-12-06',
    id: 'SW-1015',
    note: 'Garden trimmings and plastic bags left beside the corner pole.',
    status: 'open',
    wardId: 4,
  },
  {
    category: 'market-waste',
    date: '2026-12-05',
    id: 'SW-1014',
    note: 'Vegetable scraps piled near the evening stall row.',
    status: 'open',
    wardId: 6,
  },
  {
    category: 'overflowing-bin',
    date: '2026-12-04',
    id: 'SW-1013',
    note: 'Roadside container lid will not close due to extra sacks.',
    status: 'open',
    wardId: 1,
  },
  {
    category: 'missed-pickup',
    date: '2026-12-04',
    id: 'SW-1012',
    note: 'Two days without doorstep pickup along the park road.',
    status: 'open',
    wardId: 8,
  },
  {
    category: 'market-waste',
    date: '2026-12-03',
    id: 'SW-1011',
    note: 'Cardboard boxes stacked outside the grain shops.',
    status: 'open',
    wardId: 4,
  },
  {
    category: 'mixed-dumping',
    date: '2026-12-02',
    id: 'SW-1010',
    note: 'Dry leaves and wrappers dumped along the boundary wall.',
    status: 'open',
    wardId: 1,
  },
  {
    category: 'overflowing-bin',
    date: '2026-12-01',
    id: 'SW-1009',
    note: 'Corner bin spilling onto the walkway near the bus stop.',
    status: 'open',
    wardId: 8,
  },
  {
    category: 'missed-pickup',
    date: '2026-11-30',
    id: 'SW-1008',
    note: 'Collection van did not arrive at the scheduled noon slot.',
    status: 'open',
    wardId: 4,
  },
  {
    category: 'overflowing-bin',
    date: '2026-11-29',
    id: 'SW-1007',
    note: 'Public bin outside the clinic gate needs emptying.',
    status: 'open',
    wardId: 6,
  },
  {
    category: 'mixed-dumping',
    date: '2026-11-28',
    id: 'SW-1006',
    note: 'Unsorted sacks left near the drainage culvert.',
    status: 'open',
    wardId: 11,
  },
  {
    category: 'market-waste',
    date: '2026-11-27',
    id: 'SW-1005',
    note: 'Fruit crates and wet waste cleared after afternoon sweep.',
    status: 'collected',
    wardId: 3,
  },
  {
    category: 'missed-pickup',
    date: '2026-11-25',
    id: 'SW-1004',
    note: 'Missed street pickup completed by evening shift.',
    status: 'collected',
    wardId: 2,
  },
  {
    category: 'overflowing-bin',
    date: '2026-11-24',
    id: 'SW-1003',
    note: 'Full bin at the junction emptied during morning round.',
    status: 'collected',
    wardId: 1,
  },
  {
    category: 'mixed-dumping',
    date: '2026-11-22',
    id: 'SW-1002',
    note: 'Mixed rubble and wrappers removed from the side alley.',
    status: 'collected',
    wardId: 5,
  },
  {
    category: 'market-waste',
    date: '2026-11-20',
    id: 'SW-1001',
    note: 'Bazaar lane waste collected before nightfall.',
    status: 'collected',
    wardId: 12,
  },
];

// Stores six weeks of invented history from before the seed complaints.
export const WEEKLY_STATS: readonly WeeklyStat[] = [
  {collected: 6, reported: 9, weekStart: '2026-10-05'},
  {collected: 9, reported: 12, weekStart: '2026-10-12'},
  {collected: 8, reported: 8, weekStart: '2026-10-19'},
  {collected: 10, reported: 14, weekStart: '2026-10-26'},
  {collected: 12, reported: 11, weekStart: '2026-11-02'},
  {collected: 9, reported: 10, weekStart: '2026-11-09'},
];

// Stores an invented six month scenario for the five busiest seed wards.
export const PROJECTIONS: readonly Projection[] = [
  {cleared: [35, 44, 52, 63, 71, 79], onTime: [42, 48, 57, 66, 74, 82], wardId: 1},
  {cleared: [41, 47, 56, 64, 73, 80], onTime: [48, 53, 60, 68, 76, 83], wardId: 4},
  {cleared: [50, 56, 61, 70, 77, 84], onTime: [55, 59, 66, 72, 79, 86], wardId: 6},
  {cleared: [46, 50, 58, 65, 72, 78], onTime: [51, 57, 62, 69, 75, 81], wardId: 8},
  {cleared: [54, 61, 68, 74, 81, 87], onTime: [60, 65, 71, 78, 84, 89], wardId: 11},
];
