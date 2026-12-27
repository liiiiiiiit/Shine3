export type PricingCategory = 'apartment' | 'area' | 'furniture';
export type ApartmentTier = 'maintenance' | 'general';
export type RoomCount = 1 | 2 | 3 | 4;
export type AreaTier = 'maintenance' | 'general' | 'renovation';
export type AddonId = 'oven' | 'fridge' | 'microwave';
export type FurnitureItemId =
  | 'chair_seat'
  | 'chair_full'
  | 'armchair'
  | 'sofa_2'
  | 'sofa_3'
  | 'sofa_4'
  | 'sofa_corner';

export const APARTMENT_PRICES: Record<ApartmentTier, Record<RoomCount, number>> = {
  maintenance: {
    1: 14000,
    2: 17500,
    3: 22500,
    4: 31000,
  },
  general: {
    1: 55000,
    2: 68000,
    3: 86000,
    4: 98000,
  },
};

export const ADDON_PRICES: Record<AddonId, number> = {
  oven: 5000,
  fridge: 5000,
  microwave: 2000,
};

export const AREA_RATES_PER_M2: Record<AreaTier, number> = {
  maintenance: 310,
  general: 1000,
  renovation: 1000,
};

export const FURNITURE_MIN_ORDER = 10000;

export interface FurniturePriceRange {
  id: FurnitureItemId;
  min: number;
  max: number;
}

export const FURNITURE_ITEMS: FurniturePriceRange[] = [
  { id: 'chair_seat', min: 800, max: 1200 },
  { id: 'chair_full', min: 1200, max: 1800 },
  { id: 'armchair', min: 3500, max: 5000 },
  { id: 'sofa_2', min: 6000, max: 8000 },
  { id: 'sofa_3', min: 8000, max: 10000 },
  { id: 'sofa_4', min: 10000, max: 12000 },
  { id: 'sofa_corner', min: 12000, max: 15000 },
];

export function formatAmd(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `${safe.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} ֏`;
}

export function formatAmdRange(min: number, max: number): string {
  const safeMin = Math.max(0, Math.round(min));
  const safeMax = Math.max(safeMin, Math.round(max));
  if (safeMin === safeMax) return formatAmd(safeMin);
  const minStr = safeMin.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const maxStr = safeMax.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${minStr}–${maxStr} ֏`;
}

export function calculateApartmentEstimate(
  tier: ApartmentTier,
  rooms: RoomCount,
  addons: AddonId[] = [],
): number {
  const base = APARTMENT_PRICES[tier][rooms];
  const uniqueAddons = new Set(addons);
  let addonsTotal = 0;
  if (tier === 'maintenance') {
    for (const id of uniqueAddons) {
      addonsTotal += ADDON_PRICES[id];
    }
  }
  return base + addonsTotal;
}

export function calculateAreaEstimate(tier: AreaTier, areaM2: number): number {
  const clampedArea = Number.isFinite(areaM2) ? Math.max(10, Math.min(2000, Math.round(areaM2))) : 10;
  return clampedArea * AREA_RATES_PER_M2[tier];
}

export interface FurnitureEstimateResult {
  rawMin: number;
  rawMax: number;
  totalMin: number;
  totalMax: number;
  itemCount: number;
  belowMinimum: boolean;
}

export function calculateFurnitureEstimate(
  quantities: Partial<Record<FurnitureItemId, number>>,
): FurnitureEstimateResult {
  let rawMin = 0;
  let rawMax = 0;
  let itemCount = 0;

  for (const item of FURNITURE_ITEMS) {
    const qty = Math.max(0, Math.floor(quantities[item.id] ?? 0));
    if (qty > 0) {
      rawMin += item.min * qty;
      rawMax += item.max * qty;
      itemCount += qty;
    }
  }

  const belowMinimum = itemCount > 0 && rawMin < FURNITURE_MIN_ORDER;
  const totalMin = itemCount === 0 ? 0 : Math.max(rawMin, FURNITURE_MIN_ORDER);
  const totalMax = itemCount === 0 ? 0 : Math.max(rawMax, FURNITURE_MIN_ORDER);

  return {
    rawMin,
    rawMax,
    totalMin,
    totalMax,
    itemCount,
    belowMinimum,
  };
}
