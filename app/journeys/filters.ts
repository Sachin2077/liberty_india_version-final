import type { Itinerary, ItineraryCategory } from '../itineraries/itineraries';

export type Region = 'Northern' | 'Southern' | 'Northeastern' | 'Western' | 'Central';
export type TravelStyle = 'Quick Escape' | 'Classic' | 'Extended';
export type WayToTravel = 'Private Group' | 'Small Group';

export type Filters = {
  q: string;
  regions: Region[];
  interests: ItineraryCategory[];
  travelStyles: TravelStyle[];
  waysToTravel: WayToTravel[];
};

export const EMPTY_FILTERS: Filters = {
  q: '',
  regions: [],
  interests: [],
  travelStyles: [],
  waysToTravel: [],
};

/** Manual slug → region map. Routes are too freeform to parse reliably. */
const REGION_BY_SLUG: Record<string, Region> = {
  'northeast-india-city-of-joy': 'Northeastern',
  'northeast-india-sojourn': 'Northeastern',
  'kairali-ayurvedic-healing-village': 'Southern',
  'unveiling-the-enchanting-south-tamil-nadu': 'Southern',
  'gems-of-south-india': 'Southern',
  'classical-golden-triangle': 'Northern',
  'taj-and-tigers': 'Northern',
  'colourful-rajasthan': 'Northern',
  'vibrant-gujarat-central-india': 'Western',
  // Added 2026-05-26: 9 new itineraries from Word docs
  'safari-and-heritage-trail': 'Northern',
  'incredible-north-east-india': 'Northeastern',
  'golden-triangle-with-ranthambore': 'Northern',
  'enchanting-central-india': 'Central',
  'enchanting-south-india-tamilnadu-kerala': 'Southern',
  'indias-natural-and-historical-treasures': 'Northern',
  'encounter-with-the-royal-bengal-tiger': 'Northern',
  'southern-splendour': 'Southern',
  'footsteps-of-lord-buddha': 'Northern',
};

export function getRegion(it: Itinerary): Region | undefined {
  return REGION_BY_SLUG[it.slug];
}

export function getTravelStyle(it: Itinerary): TravelStyle {
  if (it.durationDays <= 7) return 'Quick Escape';
  if (it.durationDays <= 13) return 'Classic';
  return 'Extended';
}

/** Mirrors the existing Journeys.tsx convention (durationDays > 10 = small group). */
export function getWayToTravel(it: Itinerary): WayToTravel {
  return it.durationDays > 10 ? 'Small Group' : 'Private Group';
}

export function getAvailableRegions(itineraries: Itinerary[]): Region[] {
  const set = new Set<Region>();
  for (const it of itineraries) {
    const r = getRegion(it);
    if (r) set.add(r);
  }
  return Array.from(set);
}

export function getAvailableInterests(itineraries: Itinerary[]): ItineraryCategory[] {
  const set = new Set<ItineraryCategory>();
  for (const it of itineraries) for (const c of it.categories) set.add(c);
  return Array.from(set);
}

export const ALL_TRAVEL_STYLES: TravelStyle[] = ['Quick Escape', 'Classic', 'Extended'];
export const ALL_WAYS_TO_TRAVEL: WayToTravel[] = ['Private Group', 'Small Group'];

export function applyFilters(itineraries: Itinerary[], f: Filters): Itinerary[] {
  const q = f.q.trim().toLowerCase();
  return itineraries.filter((it) => {
    if (q) {
      const hay = `${it.title} ${it.subtitle} ${it.route} ${it.categories.join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (f.regions.length) {
      const r = getRegion(it);
      if (!r || !f.regions.includes(r)) return false;
    }
    if (f.interests.length) {
      if (!f.interests.some((c) => it.categories.includes(c))) return false;
    }
    if (f.travelStyles.length) {
      if (!f.travelStyles.includes(getTravelStyle(it))) return false;
    }
    if (f.waysToTravel.length) {
      if (!f.waysToTravel.includes(getWayToTravel(it))) return false;
    }
    return true;
  });
}

/** Total number of active filters (for the "Showing N Results" counter / chips). */
export function countActiveFilters(f: Filters): number {
  return (
    (f.q ? 1 : 0) +
    f.regions.length +
    f.interests.length +
    f.travelStyles.length +
    f.waysToTravel.length
  );
}

/** Serialize filters to URL search params (omits empty fields for clean URLs). */
export function filtersToParams(f: Filters): URLSearchParams {
  const p = new URLSearchParams();
  if (f.q) p.set('q', f.q);
  if (f.regions.length) p.set('region', f.regions.join(','));
  if (f.interests.length) p.set('interest', f.interests.join(','));
  if (f.travelStyles.length) p.set('style', f.travelStyles.join(','));
  if (f.waysToTravel.length) p.set('way', f.waysToTravel.join(','));
  return p;
}

export function filtersFromParams(p: URLSearchParams): Filters {
  const split = (s: string | null) => (s ? s.split(',').filter(Boolean) : []);
  return {
    q: p.get('q') ?? '',
    regions: split(p.get('region')) as Region[],
    interests: split(p.get('interest')) as ItineraryCategory[],
    travelStyles: split(p.get('style')) as TravelStyle[],
    waysToTravel: split(p.get('way')) as WayToTravel[],
  };
}
