import { useState } from 'react';
import { ArrowUpRight, Car, Check, Heart, Scale, Sparkles, Star } from 'lucide-react';
import type { CarModel } from '../data';
import {
  formatBaht,
  getCarPriceDisplay,
  getPowertrainMeta,
  isPricedVehicle,
  resolveCarImage,
} from '../data';

interface CarCardProps {
  car: CarModel;
  isShortlisted: boolean;
  isCompared: boolean;
  compareDisabled: boolean;
  onToggleShortlist: (carId: string) => void;
  onToggleCompare: (carId: string) => void;
  onOpenDetail: (car: CarModel) => void;
}

export function CarCard({
  car,
  isShortlisted,
  isCompared,
  compareDisabled,
  onToggleShortlist,
  onToggleCompare,
  onOpenDetail,
}: CarCardProps) {
  const [imgError, setImgError] = useState(false);
  const ptMeta = getPowertrainMeta(car.powertrain);
  const imageSrc = resolveCarImage(car.image);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E6E2D8] bg-white shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D5CFC1] hover:shadow-card-hover">
      {/* 16:10 Editorial Photo */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F1EDE4]">
        <button
          type="button"
          onClick={() => onOpenDetail(car)}
          className="block h-full w-full text-left focus-visible:outline-offset-[-2px]"
          aria-label={`ดูรายละเอียด ${car.fullName}`}
        >
          {!imgError && imageSrc ? (
            <img
              src={imageSrc}
              alt={car.fullName}
              loading="lazy"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#F1EDE4] px-4 text-center">
              <Car className="h-9 w-9 text-[#5A606B]/60" strokeWidth={1.5} />
              <span className="font-display text-sm font-semibold text-[#141518]">
                {car.fullName}
              </span>
            </div>
          )}
        </button>

        {/* Top-left badges */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
          <span
            className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-[#141518] shadow-sm backdrop-blur-xs"
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: ptMeta.dotColor }}
              aria-hidden="true"
            />
            <span>{ptMeta.shortLabel}</span>
          </span>

          {car.is500kSweetSpot && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#D9441E] px-2.5 py-1 text-xs font-semibold text-white shadow-sm">
              <Sparkles className="h-3 w-3" strokeWidth={2} />
              <span>งบ 500K!</span>
            </span>
          )}

          {car.vehicleCategory === 'spotlight' &&
            (car.isConcept ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#5A2ED6] px-2.5 py-1 text-xs font-semibold text-white shadow-sm">
                <Star className="h-3 w-3" strokeWidth={2} />
                <span>CONCEPT</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#9A5B13] px-2.5 py-1 text-xs font-semibold text-white shadow-sm">
                <Star className="h-3 w-3" strokeWidth={2} />
                <span>เกินงบ 1M · น่าแวะดู</span>
              </span>
            ))}
        </div>

        {/* Top-right Shortlist heart */}
        <button
          type="button"
          onClick={() => onToggleShortlist(car.id)}
          aria-label={isShortlisted ? `เอา ${car.fullName} ออกจากคันที่เล็งไว้` : `บันทึก ${car.fullName} ไว้ในคันที่เล็งไว้`}
          aria-pressed={isShortlisted}
          className={`absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border transition-all ${
            isShortlisted
              ? 'border-[#D9441E] bg-[#D9441E] text-white shadow-sm'
              : 'border-[#E6E2D8]/80 bg-white/95 text-[#5A606B] shadow-sm backdrop-blur-xs hover:border-[#D9441E]/40 hover:text-[#D9441E]'
          }`}
        >
          <Heart
            className={`h-4 w-4 ${isShortlisted ? 'fill-white' : ''}`}
            strokeWidth={1.9}
          />
        </button>
      </div>

      {/* Card content */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#5A606B]">
              <span>{car.brandName}</span>
              <span aria-hidden="true">·</span>
              <span>{car.bodyType}</span>
            </div>
            <button
              type="button"
              onClick={() => onOpenDetail(car)}
              className="mt-0.5 block truncate text-left font-display text-lg font-bold tracking-tight text-[#141518] transition-colors hover:text-[#D9441E]"
            >
              {car.modelName}
            </button>
          </div>

          <span className="tabular-nums shrink-0 rounded-full border border-[#E6E2D8] bg-[#F7F5F0] px-2.5 py-0.5 text-xs font-medium text-[#5A606B]">
            {car.variants.length} รุ่นย่อย
          </span>
        </div>

        {/* Official starting price or concept label */}
        <div className="mt-3 flex items-baseline gap-2">
          {isPricedVehicle(car) ? (
            <>
              <span className="tabular-nums font-display text-2xl font-bold tracking-tight text-[#141518]">
                {formatBaht(car.startingPrice)}
              </span>
              {car.maxPrice > car.startingPrice && (
                <span className="tabular-nums text-xs font-medium text-[#5A606B]">
                  – {formatBaht(car.maxPrice)}
                </span>
              )}
            </>
          ) : (
            <span className="font-display text-lg font-bold tracking-tight text-[#5A2ED6]">
              {getCarPriceDisplay(car)}
            </span>
          )}
        </div>

        {/* 1-line tagline */}
        <p className="mt-2 line-clamp-1 text-sm text-[#5A606B]" title={car.tagline}>
          {car.tagline}
        </p>

        {/* 3-column spec strip (clean hairlines, no nested cards) */}
        <dl className="mt-4 grid grid-cols-3 divide-x divide-[#E6E2D8] border-y border-[#E6E2D8] py-3 text-left">
          <div className="pr-2">
            <dt className="text-[11px] font-medium text-[#5A606B]">
              {car.powertrain === 'BEV' ? 'ระยะวิ่ง' : 'ประหยัด/วิ่ง'}
            </dt>
            <dd className="tabular-nums mt-0.5 truncate text-xs font-semibold text-[#141518]" title={car.specsSummary.rangeOrEconomy}>
              {car.specsSummary.rangeOrEconomy}
            </dd>
          </div>
          <div className="px-2">
            <dt className="text-[11px] font-medium text-[#5A606B]">
              {car.powertrain === 'BEV' ? 'แบตเตอรี่' : 'ขุมพลัง'}
            </dt>
            <dd className="tabular-nums mt-0.5 truncate text-xs font-semibold text-[#141518]" title={car.specsSummary.batteryOrEngine}>
              {car.specsSummary.batteryOrEngine}
            </dd>
          </div>
          <div className="pl-2">
            <dt className="text-[11px] font-medium text-[#5A606B]">
              {car.powertrain === 'BEV' ? 'ชาร์จไว' : 'ชาร์จ/ถัง'}
            </dt>
            <dd className="tabular-nums mt-0.5 truncate text-xs font-semibold text-[#141518]" title={car.specsSummary.chargeOrTank}>
              {car.specsSummary.chargeOrTank}
            </dd>
          </div>
        </dl>

        {/* Footer action row */}
        <div className="mt-4 flex items-center justify-between gap-2 pt-0.5">
          <button
            type="button"
            onClick={() => onOpenDetail(car)}
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#141518] transition-colors hover:text-[#D9441E]"
          >
            <span>ดูรุ่นย่อย &amp; ข้อดี-เสีย</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
          </button>

          <button
            type="button"
            onClick={() => onToggleCompare(car.id)}
            disabled={compareDisabled && !isCompared}
            aria-pressed={isCompared}
            title={
              compareDisabled && !isCompared
                ? 'เลือกเทียบได้สูงสุด 3 รุ่น'
                : isCompared
                ? 'เอาออกจากการเปรียบเทียบ'
                : 'เพิ่มเข้าตารางเทียบรถ'
            }
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
              isCompared
                ? 'border-[#141518] bg-[#141518] text-white'
                : compareDisabled
                ? 'cursor-not-allowed border-[#E6E2D8] bg-[#F7F5F0] text-[#5A606B]/50'
                : 'border-[#E6E2D8] bg-white text-[#141518] hover:border-[#141518]'
            }`}
          >
            {isCompared ? (
              <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
            ) : (
              <Scale className="h-3.5 w-3.5" strokeWidth={1.8} />
            )}
            <span>{isCompared ? 'เลือกเทียบแล้ว' : 'เทียบรถ'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
