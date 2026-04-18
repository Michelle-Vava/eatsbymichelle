export type VarietyLevel = 'repeat' | 'mixed' | 'full';
export type DeliveryType = 'single' | 'split';

export interface AddOns {
  deliveryDropOff: boolean;
  extraProtein: boolean;
  spiceLoverPack: boolean;
  packagingUpgrade: boolean;
}

export const VARIETY_PRICES: Record<VarietyLevel, number> = {
  repeat: 20,
  mixed: 23,
  full: 26,
};

export function getTotalMeals(days: number, mealsPerDay: number): number {
  return days * mealsPerDay;
}

export function calculateTotal(
  days: number,
  mealsPerDay: number,
  variety: VarietyLevel,
  delivery: DeliveryType,
  addOns: AddOns,
): number {
  const totalMeals = getTotalMeals(days, mealsPerDay);
  let total = totalMeals * VARIETY_PRICES[variety];

  if (addOns.deliveryDropOff) total += 15;
  if (delivery === 'split') total += 20;
  if (addOns.extraProtein) total += 30;
  if (addOns.spiceLoverPack) total += 10;
  if (addOns.packagingUpgrade) total += 8;

  return total;
}

export function getDeposit(total: number): number {
  return Math.round(total * 0.2);
}

export function getBalance(total: number): number {
  return total - getDeposit(total);
}
