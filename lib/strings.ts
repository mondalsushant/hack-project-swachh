import type {Category, Language, Status} from '../types';

// Defines all translatable interface strings for one language.
export interface Strings {
  readonly appTitle: string;
  readonly categories: Record<Category, string>;
  readonly categoryError: string;
  readonly categoryLabel: string;
  readonly colAction: string;
  readonly colCategory: string;
  readonly colDate: string;
  readonly colId: string;
  readonly colStatus: string;
  readonly colWard: string;
  readonly complaintsHeading: string;
  readonly demoControlNote: string;
  readonly englishButton: string;
  readonly hindiButton: string;
  readonly introText: string;
  readonly kmUnit: string;
  readonly languageLabel: string;
  readonly mapHeading: string;
  readonly mapRegionLabel: string;
  readonly markCollectedButton: string;
  readonly noStopsText: string;
  readonly noteCounter: (count: number, max: number) => string;
  readonly noteError: string;
  readonly noteHelper: string;
  readonly noteLabel: string;
  readonly pageTitle: string;
  readonly plannedLabel: string;
  readonly privacyNotice: string;
  readonly reportHeading: string;
  readonly resetButton: string;
  readonly routeKmCol: string;
  readonly routeOpenCol: string;
  readonly routeStopCol: string;
  readonly routeTableCaption: string;
  readonly routeWardCol: string;
  readonly savedMessage: (id: string) => string;
  readonly simulatedData: string;
  readonly statuses: Record<Status, string>;
  readonly straightLineNote: string;
  readonly submitButton: string;
  readonly tableCaption: string;
  readonly unplannedLabel: string;
  readonly wardError: string;
  readonly wardLabel: string;
  readonly wardPlaceholder: string;
  readonly zoomInLabel: string;
  readonly zoomOutLabel: string;
}

// Stores English interface strings.
const EN_STRINGS: Strings = {
  appTitle: 'Project Swachh',
  categories: {
    'market-waste': 'Market waste',
    'missed-pickup': 'Missed pickup',
    'mixed-dumping': 'Mixed dumping',
    'overflowing-bin': 'Overflowing bin',
  },
  categoryError: 'Error: Select a category.',
  categoryLabel: 'Category',
  colAction: 'Action',
  colCategory: 'Category',
  colDate: 'Date',
  colId: 'ID',
  colStatus: 'Status',
  colWard: 'Ward',
  complaintsHeading: 'Complaints',
  demoControlNote: 'Demo control: marks a spot as collected in place of sanitation staff.',
  englishButton: 'English',
  hindiButton: 'Hindi',
  introText: 'Report a waste spot, check its status, and see the route.',
  kmUnit: 'km',
  languageLabel: 'Language',
  mapHeading: 'Hotspot map and route',
  mapRegionLabel: 'Jabalpur simulated ward hotspot map',
  markCollectedButton: 'Mark collected',
  noStopsText: 'No open complaints to route.',
  noteCounter: (count: number, max: number): string => `${count} of ${max}`,
  noteError: 'Error: Use 200 characters or fewer.',
  noteHelper: 'Do not enter names, phone numbers, or addresses.',
  noteLabel: 'Note',
  pageTitle: 'Report and track waste in Jabalpur',
  plannedLabel: 'Planned',
  privacyNotice: 'Complaints stay in this browser. Nothing is sent to any authority.',
  reportHeading: 'Report a spot',
  resetButton: 'Reset demo',
  routeKmCol: 'km',
  routeOpenCol: 'Open',
  routeStopCol: 'Stop',
  routeTableCaption: 'Planned truck route',
  routeWardCol: 'Ward',
  savedMessage: (id: string): string => `Saved: ${id}`,
  simulatedData: 'Simulated data',
  statuses: {
    collected: 'Collected',
    open: 'Open',
  },
  straightLineNote: 'Distance is a straight line, not a road distance.',
  submitButton: 'Submit report',
  tableCaption: 'Waste spot complaints',
  unplannedLabel: 'Unplanned',
  wardError: 'Error: Select a ward.',
  wardLabel: 'Ward',
  wardPlaceholder: 'Select a ward',
  zoomInLabel: 'Zoom in',
  zoomOutLabel: 'Zoom out',
};

// Stores Hindi interface strings.
const HI_STRINGS: Strings = {
  appTitle: 'Project Swachh',
  categories: {
    'market-waste': 'बाजार कचरा',
    'missed-pickup': 'छूटी हुई गाड़ी',
    'mixed-dumping': 'मिश्रित कचरा',
    'overflowing-bin': 'भरा हुआ कूड़ेदान',
  },
  categoryError: 'त्रुटि: कोई श्रेणी चुनें।',
  categoryLabel: 'श्रेणी',
  colAction: 'कार्रवाई',
  colCategory: 'श्रेणी',
  colDate: 'दिनांक',
  colId: 'आईडी',
  colStatus: 'स्थिति',
  colWard: 'वार्ड',
  complaintsHeading: 'शिकायतें',
  demoControlNote: 'डेमो नियंत्रण: यह सफाई कर्मचारी की जगह कचरा संग्रहण दर्ज करता है।',
  englishButton: 'अंग्रेजी',
  hindiButton: 'हिंदी',
  introText: 'कचरे की जगह दर्ज करें, उसकी स्थिति जांचें और ट्रक मार्ग देखें।',
  kmUnit: 'किमी',
  languageLabel: 'भाषा',
  mapHeading: 'हॉटस्पॉट मानचित्र और मार्ग',
  mapRegionLabel: 'जबलपुर का सिम्युलेटेड वार्ड मानचित्र',
  markCollectedButton: 'एकत्रित चिह्नित करें',
  noStopsText: 'मार्ग के लिए कोई खुली शिकायत नहीं है।',
  noteCounter: (count: number, max: number): string => `${max} में से ${count}`,
  noteError: 'त्रुटि: 200 अक्षरों या उससे कम में लिखें।',
  noteHelper: 'नाम, फोन नंबर या घर का पता न लिखें।',
  noteLabel: 'विवरण',
  pageTitle: 'जबलपुर में कचरा रिपोर्ट करें और स्थिति देखें',
  plannedLabel: 'योजनाबद्ध',
  privacyNotice: 'शिकायतें इसी ब्राउज़र में रहती हैं। किसी अधिकारी को कुछ नहीं भेजा जाता।',
  reportHeading: 'कचरा स्थान दर्ज करें',
  resetButton: 'डेमो रीसेट करें',
  routeKmCol: 'किमी',
  routeOpenCol: 'खुली',
  routeStopCol: 'क्रम',
  routeTableCaption: 'योजनाबद्ध ट्रक मार्ग',
  routeWardCol: 'वार्ड',
  savedMessage: (id: string): string => `सहेजा गया: ${id}`,
  simulatedData: 'सिम्युलेटेड डेटा',
  statuses: {
    collected: 'एकत्रित',
    open: 'खुली',
  },
  straightLineNote: 'दूरी सीधी रेखा में है, सड़क की दूरी नहीं।',
  submitButton: 'रिपोर्ट दर्ज करें',
  tableCaption: 'कचरा स्थान शिकायतें',
  unplannedLabel: 'बिना योजना',
  wardError: 'त्रुटि: कोई वार्ड चुनें।',
  wardLabel: 'वार्ड',
  wardPlaceholder: 'वार्ड चुनें',
  zoomInLabel: 'ज़ूम बढ़ाएं',
  zoomOutLabel: 'ज़ूम घटाएं',
};

// Returns the string dictionary for the active language.
export function getStrings(language: Language): Strings {
  switch (language) {
    case 'en':
      return EN_STRINGS;
    case 'hi':
      return HI_STRINGS;
    default: {
      const exhaustiveCheck: never = language;
      return exhaustiveCheck;
    }
  }
}
