import { carsBudget } from './cars-budget';
import { carsMidrange } from './cars-midrange';
import { motorcycles } from './motorcycles';
import { brands } from './brands';
import type { BrandInfo, CarModel, PowertrainType } from './types';

export type { BrandInfo, CarModel, CarVariant, BodyType, PowertrainType } from './types';
export { brands, motorcycles };

export const allCars: CarModel[] = [...carsBudget, ...carsMidrange, ...motorcycles].sort(
  (a, b) => a.startingPrice - b.startingPrice
);

export function formatBaht(amount: number): string {
  return `฿${amount.toLocaleString('th-TH')}`;
}

export function formatBahtCompact(amount: number): string {
  const k = Math.round(amount / 1000);
  if (amount >= 1_000_000) {
    const m = amount / 1_000_000;
    return `฿${m.toFixed(2).replace(/\.00$/, '')}M`;
  }
  return `฿${k.toLocaleString('th-TH')}K`;
}

export function resolveCarImage(imagePath: string): string {
  if (!imagePath) return '';
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath;
  }
  const clean = imagePath.replace(/^\.?\//, '');
  const base = import.meta.env.BASE_URL || './';
  return `${base.endsWith('/') ? base : `${base}/`}${clean}`;
}

export function getPowertrainMeta(powertrain: PowertrainType): {
  label: string;
  shortLabel: string;
  bgClass: string;
  textClass: string;
  dotColor: string;
} {
  switch (powertrain) {
    case 'BEV':
      return {
        label: 'ไฟฟ้าล้วน 100%',
        shortLabel: 'BEV',
        bgClass: 'bg-[#0F7B55]/10 border-[#0F7B55]/25',
        textClass: 'text-[#0B6143]',
        dotColor: '#0F7B55',
      };
    case 'HEV':
      return {
        label: 'ไฮบริด',
        shortLabel: 'HEV',
        bgClass: 'bg-[#1D5FB8]/10 border-[#1D5FB8]/25',
        textClass: 'text-[#164A91]',
        dotColor: '#1D5FB8',
      };
    case 'REEV':
      return {
        label: 'ไฟฟ้า+ปั่นไฟ',
        shortLabel: 'REEV',
        bgClass: 'bg-[#7C4DFF]/10 border-[#7C4DFF]/25',
        textClass: 'text-[#5A2ED6]',
        dotColor: '#7C4DFF',
      };
    case 'PHEV':
      return {
        label: 'ปลั๊กอินไฮบริด',
        shortLabel: 'PHEV',
        bgClass: 'bg-[#7C4DFF]/10 border-[#7C4DFF]/25',
        textClass: 'text-[#5A2ED6]',
        dotColor: '#7C4DFF',
      };
  }
}

export function getBrandById(brandId: string): BrandInfo | undefined {
  return brands.find((b) => b.id === brandId);
}
