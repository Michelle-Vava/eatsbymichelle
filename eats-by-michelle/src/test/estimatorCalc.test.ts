import { describe, it, expect } from 'vitest';
import {
  getTotalMeals,
  calculateTotal,
  getDeposit,
  getBalance,
} from '../utils/estimatorCalc';

const noAddOns = {
  deliveryDropOff: false,
  extraProtein: false,
  spiceLoverPack: false,
  packagingUpgrade: false,
};

const allAddOns = {
  deliveryDropOff: true,
  extraProtein: true,
  spiceLoverPack: true,
  packagingUpgrade: true,
};

describe('getTotalMeals', () => {
  it('multiplies days by meals per day', () => {
    expect(getTotalMeals(7, 1)).toBe(7);
    expect(getTotalMeals(7, 2)).toBe(14);
    expect(getTotalMeals(2, 3)).toBe(6);
  });
});

describe('calculateTotal', () => {
  it('applies correct rate per variety level', () => {
    expect(calculateTotal(7, 1, 'repeat', 'single', noAddOns)).toBe(140); // 7 × $20
    expect(calculateTotal(7, 1, 'mixed',  'single', noAddOns)).toBe(161); // 7 × $23
    expect(calculateTotal(7, 1, 'full',   'single', noAddOns)).toBe(182); // 7 × $26
  });

  it('scales correctly with more meals per day', () => {
    expect(calculateTotal(7, 2, 'mixed', 'single', noAddOns)).toBe(322); // 14 × $23
    expect(calculateTotal(7, 3, 'mixed', 'single', noAddOns)).toBe(483); // 21 × $23
  });

  it('adds $15 for delivery drop-off', () => {
    expect(calculateTotal(7, 1, 'mixed', 'single', { ...noAddOns, deliveryDropOff: true })).toBe(176);
  });

  it('adds $20 for split delivery', () => {
    expect(calculateTotal(7, 1, 'mixed', 'split', noAddOns)).toBe(181);
  });

  it('adds $30 for extra protein', () => {
    expect(calculateTotal(7, 1, 'mixed', 'single', { ...noAddOns, extraProtein: true })).toBe(191);
  });

  it('adds $10 for spice lover pack', () => {
    expect(calculateTotal(7, 1, 'mixed', 'single', { ...noAddOns, spiceLoverPack: true })).toBe(171);
  });

  it('adds $8 for packaging upgrade', () => {
    expect(calculateTotal(7, 1, 'mixed', 'single', { ...noAddOns, packagingUpgrade: true })).toBe(169);
  });

  it('stacks all add-ons correctly', () => {
    // 161 + 15 + 30 + 10 + 8 = 224
    expect(calculateTotal(7, 1, 'mixed', 'single', allAddOns)).toBe(224);
  });

  it('stacks add-ons and split delivery', () => {
    // 161 + 15 + 20 + 30 + 10 + 8 = 244
    expect(calculateTotal(7, 1, 'mixed', 'split', allAddOns)).toBe(244);
  });
});

describe('getDeposit', () => {
  it('is 20% of total, rounded', () => {
    expect(getDeposit(100)).toBe(20);
    expect(getDeposit(140)).toBe(28);
    expect(getDeposit(161)).toBe(32); // Math.round(32.2) = 32
    expect(getDeposit(182)).toBe(36);
  });
});

describe('getBalance', () => {
  it('is total minus deposit', () => {
    expect(getBalance(100)).toBe(80);
    expect(getBalance(140)).toBe(112);
    expect(getBalance(161)).toBe(129);
  });
});
