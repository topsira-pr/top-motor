export type PowertrainType = 'BEV' | 'HEV' | 'REEV' | 'PHEV';

export type BodyType = 'City Car' | 'Hatchback' | 'Sedan' | 'SUV' | 'MPV' | 'Motorcycle';

export interface CarVariant {
  name: string;
  officialPrice: number;
  priceDisplayLabel?: string;
  promoPrice?: number;
  rangeKm?: number;
  rangeStandard?: string;
  fuelEconomyKmL?: number;
  batteryKwh?: number;
  powerHp: number;
  dcFastChargeKw?: number;
  dcChargeNote?: string;
  keyDifferences: string[];
}

export interface CarModel {
  id: string;
  brandId: string;
  brandName: string;
  modelName: string;
  fullName: string;
  powertrain: PowertrainType;
  powertrainLabel: string;
  bodyType: BodyType;
  vehicleCategory?: 'car' | 'motorcycle' | 'spotlight';
  isConcept?: boolean;
  priceDisplayLabel?: string;
  seats: number;
  startingPrice: number;
  maxPrice: number;
  is500kSweetSpot: boolean;
  tagline: string;
  image: string;
  imageSourceUrl: string;
  specsSummary: {
    rangeOrEconomy: string;
    batteryOrEngine: string;
    chargeOrTank: string;
    dimensionsMm: string;
    warranty: string;
  };
  variants: CarVariant[];
  variantDiffSummary: string;
  pros: string[];
  cons: string[];
  bestFor: string;
  boothCheckTip: string;
  priceAsOf: string;
}

export interface BrandInfo {
  id: string;
  name: string;
  country: string;
  accentColor: string;
  summary: string;
  serviceNetworkNote: string;
}
