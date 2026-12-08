import type {Complaint, Coordinates, RoutePlan, RouteStop, Ward} from '../types';

// Stores Earth radius in kilometers for haversine distance math.
const EARTH_RADIUS_KM = 6371;

// Stores the maximum number of priority wards visited in one route.
const MAX_ROUTE_STOPS = 5;

// Converts degrees to radians.
function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

// Computes straight-line haversine distance in kilometers between two points.
export function haversineKm(from: Coordinates, to: Coordinates): number {
  const deltaLat: number = toRadians(to.latitude - from.latitude);
  const deltaLon: number = toRadians(to.longitude - from.longitude);
  const lat1: number = toRadians(from.latitude);
  const lat2: number = toRadians(to.latitude);
  const halfChord: number =
    Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(deltaLon / 2) * Math.sin(deltaLon / 2);
  const angularDistance: number = 2 * Math.atan2(Math.sqrt(halfChord), Math.sqrt(1 - halfChord));

  return EARTH_RADIUS_KM * angularDistance;
}

// Counts open complaints for each ward id.
export function countOpenByWard(complaints: readonly Complaint[]): Map<number, number> {
  const counts: Map<number, number> = new Map<number, number>();

  for (const complaint of complaints) {
    if (complaint.status === 'open') {
      const current: number = counts.get(complaint.wardId) ?? 0;
      counts.set(complaint.wardId, current + 1);
    }
  }

  return counts;
}

// Computes total straight-line distance starting from the depot through ordered wards.
export function calculateRouteLengthKm(depot: Coordinates, orderedWards: readonly Ward[]): number {
  let totalKm: number = 0;
  let current: Coordinates = depot;

  for (const ward of orderedWards) {
    totalKm += haversineKm(current, ward);
    current = ward;
  }

  return totalKm;
}

// Builds the nearest-neighbor route for up to 5 wards with the most open complaints.
export function planRoute(
  depot: Coordinates,
  wards: readonly Ward[],
  complaints: readonly Complaint[],
): RoutePlan {
  const openCounts: Map<number, number> = countOpenByWard(complaints);
  const activeWards: Ward[] = wards.filter(
    (ward: Ward): boolean => (openCounts.get(ward.id) ?? 0) > 0,
  );
  const sortedByOpen: Ward[] = [...activeWards].sort((a: Ward, b: Ward): number => {
    const countDiff: number = (openCounts.get(b.id) ?? 0) - (openCounts.get(a.id) ?? 0);

    if (countDiff !== 0) {
      return countDiff;
    }

    return a.id - b.id;
  });
  const selectedWards: Ward[] = sortedByOpen.slice(0, MAX_ROUTE_STOPS);
  const unplannedOrder: Ward[] = [...selectedWards].sort((a: Ward, b: Ward): number => a.id - b.id);
  const unplannedKm: number = calculateRouteLengthKm(depot, unplannedOrder);
  const remaining: Ward[] = [...selectedWards];
  const stops: RouteStop[] = [];
  let current: Coordinates = depot;
  let plannedKm: number = 0;

  while (remaining.length > 0) {
    let bestIndex: number = 0;
    let bestDistance: number = Number.POSITIVE_INFINITY;

    for (let i: number = 0; i < remaining.length; i += 1) {
      const candidate: Ward | undefined = remaining[i];

      if (candidate === undefined) {
        continue;
      }

      const distance: number = haversineKm(current, candidate);

      if (
        distance < bestDistance ||
        (distance === bestDistance && candidate.id < (remaining[bestIndex]?.id ?? Infinity))
      ) {
        bestDistance = distance;
        bestIndex = i;
      }
    }

    const chosen: Ward | undefined = remaining.splice(bestIndex, 1)[0];

    if (chosen === undefined) {
      break;
    }

    plannedKm += bestDistance;
    stops.push({
      legKm: bestDistance,
      openCount: openCounts.get(chosen.id) ?? 0,
      stopNumber: stops.length + 1,
      ward: chosen,
    });
    current = chosen;
  }

  return {
    plannedKm,
    stops,
    unplannedKm,
  };
}
