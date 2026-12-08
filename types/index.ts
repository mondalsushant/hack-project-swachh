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

// Identifies one of the information pages.
export type PageKey = 'about' | 'contact' | 'privacy' | 'terms';

// Holds the active complaint table filters, where null means no filter.
export interface ComplaintFilters {
  readonly category: Category | null;
  readonly status: Status | null;
  readonly wardId: number | null;
}

// Represents one week of invented history for the charts.
export interface WeeklyStat {
  readonly collected: number;
  readonly reported: number;
  readonly weekStart: string;
}

// Holds invented monthly percentages for one ward's improvement scenario.
export interface Projection {
  readonly cleared: readonly number[];
  readonly onTime: readonly number[];
  readonly wardId: number;
}
