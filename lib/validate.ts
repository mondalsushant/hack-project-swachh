import type {Category, Complaint, Language, Status} from '../types';

// Stores the valid category literal values for type guard checks.
const VALID_CATEGORIES: readonly string[] = [
  'overflowing-bin',
  'mixed-dumping',
  'missed-pickup',
  'market-waste',
];

// Stores the valid status literal values for type guard checks.
const VALID_STATUSES: readonly string[] = ['open', 'collected'];

// Stores the valid ward id range for type guard checks.
const MIN_WARD_ID = 1;
const MAX_WARD_ID = 12;

// Returns true when an unknown value is a valid Language.
export function isLanguage(value: unknown): value is Language {
  return value === 'en' || value === 'hi';
}

// Returns true when an unknown value is a valid Category.
export function isCategory(value: unknown): value is Category {
  return typeof value === 'string' && VALID_CATEGORIES.includes(value);
}

// Returns true when an unknown value is a valid Status.
export function isStatus(value: unknown): value is Status {
  return typeof value === 'string' && VALID_STATUSES.includes(value);
}

// Returns true when an unknown value has the exact shape of a Complaint.
export function isComplaint(value: unknown): value is Complaint {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    typeof value.id === 'string' &&
    value.id.length > 0 &&
    'wardId' in value &&
    typeof value.wardId === 'number' &&
    Number.isInteger(value.wardId) &&
    value.wardId >= MIN_WARD_ID &&
    value.wardId <= MAX_WARD_ID &&
    'category' in value &&
    isCategory(value.category) &&
    'note' in value &&
    typeof value.note === 'string' &&
    value.note.length <= 200 &&
    'date' in value &&
    typeof value.date === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(value.date) &&
    'status' in value &&
    isStatus(value.status)
  );
}

// Returns true when an unknown value is a non-empty array of valid Complaints.
export function isComplaintArray(value: unknown): value is Complaint[] {
  return Array.isArray(value) && value.every((item: unknown): boolean => isComplaint(item));
}
