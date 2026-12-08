// Identifies the active interface language.
export type Language = 'en' | 'hi';

// Identifies the four waste complaint categories.
export type Category = 'overflowing-bin' | 'mixed-dumping' | 'missed-pickup' | 'market-waste';

// Identifies whether a complaint is still open or has been collected.
export type Status = 'open' | 'collected';

// Represents a geographic point using latitude and longitude.
export interface Coordinates {
  readonly latitude: number;
  readonly longitude: number;
}

// Represents one simulated Jabalpur ward.
export interface Ward {
  readonly id: number;
  readonly latitude: number;
  readonly longitude: number;
  readonly nameEn: string;
  readonly nameHi: string;
}

// Represents one waste spot complaint stored in state or localStorage.
export interface Complaint {
  readonly category: Category;
  readonly date: string;
  readonly id: string;
  readonly note: string;
  readonly status: Status;
  readonly wardId: number;
}

// Represents one ordered stop on the planned truck route.
export interface RouteStop {
  readonly legKm: number;
  readonly openCount: number;
  readonly stopNumber: number;
  readonly ward: Ward;
}

// Represents the computed route stops and comparison distances.
export interface RoutePlan {
  readonly plannedKm: number;
  readonly stops: readonly RouteStop[];
  readonly unplannedKm: number;
}
