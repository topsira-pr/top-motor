import { useEffect, useState } from 'react';
import {
  AlertCircle,
  Car,
  Check,
  ClipboardCheck,
  Heart,
  Layers,
  Scale,
  Sparkles,
  Star,
  UserCheck,
  X,
} from 'lucide-react';
import type { CarModel } from '../data';
import {
  formatBaht,
  getCarPriceDisplay,
  getPowertrainMeta,
  getVariantPriceDisplay,
  isPricedVehicle,
  resolveCarImage,
} from '../data';

interface CarDetailModalProps {
  car: CarModel | null;
  isShortlisted: boolean;
  isCompared: boolean;
  compareDisabled: boolean;
  onClose: () => void;
  onToggleShortlist: (carId: string) => void;
  onToggleCompare: (carId: string) => void;
}

export function CarDetailModal({
  car,
  isShortlisted,
  isCompared,
  compareDisabled,
  onClose,
  onToggleShortlist,
  onToggleCompare,
}: CarDetailModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [car?.id]);

  useEffect(() => {
    if (!car) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [car, onClose]);

  if (!car) return null;

  const ptMeta = getPowertrainMeta(car.powertrain);
  const imageSrc = resolveCarImage(car.image);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="car-detail-title"
    >
      {/* Backdrop */}
      <div
        className="animate-backdrop-enter fixed inset-0 bg-[#141518]/55 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Sheet */}
      <div className="animate-modal-enter relative z-10 flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl border border-[#E6E2D8] bg-[#F7F5F0] shadow-sheet sm:rounded-3xl">
        {/* Sticky modal header */}
        <div className="flex items-center justify-between gap-3 border-b border-[#E6E2D8] bg-white px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-[#5A606B]">{car.brandName}</span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${ptMeta.bgClass} ${ptMeta.textClass}`}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: ptMeta.dotColor }}
                />
                {car.powertrainLabel}
              </span>
              {car.is500kSweetSpot && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#D9441E] px-2.5 py-0.5 text-xs font-semibold text-white">
                  <Sparkles className="h-3 w-3" />
                  งบ 500K!
                </span>
              )}
              {car.vehicleCategory === 'spotlight' &&
                (car.isConcept ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#5A2ED6] px-2.5 py-0.5 text-xs font-semibold text-white">
                    <Star className="h-3 w-3" />
                    CONCEPT
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#9A5B13] px-2.5 py-0.5 text-xs font-semibold text-white">
                    <Star className="h-3 w-3" />
                    เกินงบ 1M · น่าแวะดู
                  </span>
                ))}
            </div>
            <h2
              id="car-detail-title"
              className="mt-1 truncate font-display text-xl font-bold tracking-tight text-[#141518] sm:text-2xl"
            >
              {car.fullName}
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleCompare(car.id)}
              disabled={compareDisabled && !isCompared}
              className={`hidden items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors sm:inline-flex ${
                isCompared
                  ? 'border-[#141518] bg-[#141518] text-white'
                  : compareDisabled
                  ? 'cursor-not-allowed border-[#E6E2D8] bg-[#F7F5F0] text-[#5A606B]/50'
                  : 'border-[#E6E2D8] bg-white text-[#141518] hover:border-[#141518]'
              }`}
            >
              {isCompared ? <Check className="h-3.5 w-3.5" /> : <Scale className="h-3.5 w-3.5" />}
              <span>{isCompared ? 'เลือกเทียบแล้ว' : 'เทียบรถ'}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleShortlist(car.id)}
              aria-label={isShortlisted ? 'เอาออกจากคันที่เล็งไว้' : 'บันทึกไว้ในคันที่เล็งไว้'}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                isShortlisted
                  ? 'border-[#D9441E] bg-[#D9441E] text-white'
                  : 'border-[#E6E2D8] bg-white text-[#5A606B] hover:border-[#D9441E] hover:text-[#D9441E]'
              }`}
            >
              <Heart className={`h-4 w-4 ${isShortlisted ? 'fill-white' : ''}`} />
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="ปิดหน้าต่างรายละเอียด"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E6E2D8] bg-white text-[#141518] transition-colors hover:bg-[#F1EDE4]"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto px-5 py-6 sm:px-6">
          {/* Hero image + price summary */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="overflow-hidden rounded-2xl border border-[#E6E2D8] bg-[#F1EDE4] md:col-span-7">
              <div className="aspect-[16/10] w-full">
                {!imgError && imageSrc ? (
                  <img
                    src={imageSrc}
                    alt={car.fullName}
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#5A606B]">
                    <Car className="h-10 w-10" strokeWidth={1.5} />
                    <span className="font-display text-sm font-semibold">{car.fullName}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#E6E2D8] bg-white p-5 md:col-span-5">
              <div>
                <p className="text-xs font-semibold text-[#5A606B]">
                  {isPricedVehicle(car) ? 'ราคาอย่างเป็นทางการในไทย' : 'สถานะรุ่นรถ'}
                </p>
                <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  {isPricedVehicle(car) ? (
                    <>
                      <span className="tabular-nums font-display text-3xl font-bold tracking-tight text-[#141518]">
                        {formatBaht(car.startingPrice)}
                      </span>
                      {car.maxPrice > car.startingPrice && (
                        <span className="tabular-nums text-sm font-medium text-[#5A606B]">
                          – {formatBaht(car.maxPrice)}
                        </span>
                      )}
                    </>
                  ) : (
                    <span className="font-display text-2xl font-bold tracking-tight text-[#5A2ED6]">
                      {getCarPriceDisplay(car)}
                    </span>
                  )}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#141518]/90">{car.tagline}</p>
              </div>

              <div className="mt-5 space-y-2 border-t border-[#E6E2D8] pt-4 text-xs text-[#5A606B]">
                <div className="flex justify-between">
                  <span>ประเภทตัวถัง</span>
                  <span className="font-semibold text-[#141518]">
                    {car.bodyType} · {car.seats} ที่นั่ง
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>จำนวนรุ่นย่อย</span>
                  <span className="tabular-nums font-semibold text-[#141518]">
                    {car.variants.length} รุ่นย่อย
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>อัปเดตราคา</span>
                  <span className="font-semibold text-[#141518]">{car.priceAsOf}</span>
                </div>
              </div>

              {/* Mobile compare button */}
              <button
                type="button"
                onClick={() => onToggleCompare(car.id)}
                disabled={compareDisabled && !isCompared}
                className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors sm:hidden ${
                  isCompared
                    ? 'border-[#141518] bg-[#141518] text-white'
                    : compareDisabled
                    ? 'cursor-not-allowed border-[#E6E2D8] bg-[#F7F5F0] text-[#5A606B]/50'
                    : 'border-[#141518] bg-white text-[#141518]'
                }`}
              >
                {isCompared ? <Check className="h-4 w-4" /> : <Scale className="h-4 w-4" />}
                <span>{isCompared ? 'เลือกเทียบแล้ว' : 'เพิ่มเข้าตารางเทียบรถ'}</span>
              </button>
            </div>
          </div>

          {/* Official Price Table by Trim/Variant */}
          <section className="mt-8">
            <h3 className="text-lg font-bold text-[#141518]">ตารางราคาทางการแยกตามรุ่นย่อย</h3>
            <div className="mt-3 overflow-x-auto rounded-2xl border border-[#E6E2D8] bg-white">
              <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E6E2D8] bg-[#F7F5F0]/80 text-xs font-semibold text-[#5A606B]">
                    <th className="px-4 py-3">รุ่นย่อย</th>
                    <th className="px-4 py-3 text-right">ราคาทางการ</th>
                    <th className="px-4 py-3 text-right">พละกำลัง</th>
                    <th className="px-4 py-3 text-right">ระยะวิ่ง / สิ้นเปลือง</th>
                    <th className="px-4 py-3 text-right">แบต / ชาร์จไว</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6E2D8]">
                  {car.variants.map((v) => (
                    <tr key={v.name} className="align-top transition-colors hover:bg-[#FAF8F4]">
                      <td className="px-4 py-3.5 font-semibold text-[#141518]">{v.name}</td>
                      <td className="tabular-nums px-4 py-3.5 text-right">
                        <div className="font-bold text-[#141518]">
                          {getVariantPriceDisplay(v, car)}
                        </div>
                        {v.officialPrice > 0 && v.promoPrice && v.promoPrice < v.officialPrice && (
                          <div className="mt-0.5 text-xs font-semibold text-[#D9441E]">
                            โปรฯ {formatBaht(v.promoPrice)}
                          </div>
                        )}
                      </td>
                      <td className="tabular-nums px-4 py-3.5 text-right text-[#141518]">
                        {v.powerHp > 0 ? `${v.powerHp} แรงม้า` : 'ยังไม่เปิดเผย'}
                      </td>
                      <td className="tabular-nums px-4 py-3.5 text-right text-[#141518]">
                        {v.rangeKm
                          ? `${v.rangeKm} กม.${v.rangeStandard ? ` (${v.rangeStandard})` : ''}`
                          : v.fuelEconomyKmL
                          ? `${v.fuelEconomyKmL} กม./ลิตร`
                          : '—'}
                      </td>
                      <td className="tabular-nums px-4 py-3.5 text-right text-xs text-[#5A606B]">
                        {v.batteryKwh ? <div>{v.batteryKwh} kWh</div> : null}
                        {v.dcFastChargeKw ? (
                          <div>DC {v.dcFastChargeKw} kW</div>
                        ) : v.dcChargeNote ? (
                          <div>{v.dcChargeNote}</div>
                        ) : !v.batteryKwh ? (
                          '—'
                        ) : null}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Prominent "รุ่นย่อยต่างกันยังไง?" section */}
          <section className="mt-8 rounded-2xl border border-[#E6E2D8] bg-white p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <Layers className="h-5 w-5 text-[#D9441E]" strokeWidth={1.85} />
              <h3 className="text-lg font-bold text-[#141518]">รุ่นย่อยต่างกันยังไง?</h3>
            </div>
            <p className="mt-2 max-w-[70ch] text-sm leading-relaxed text-[#5A606B]">
              {car.variantDiffSummary}
            </p>

            <div className="mt-4 divide-y divide-[#E6E2D8] border-t border-[#E6E2D8]">
              {car.variants.map((v) => (
                <div key={v.name} className="py-4 first:pt-4 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-semibold text-[#141518]">{v.name}</h4>
                    <span className="tabular-nums text-sm font-bold text-[#D9441E]">
                      {getVariantPriceDisplay(v, car)}
                    </span>
                  </div>
                  <ul className="mt-2 space-y-1.5">
                    {v.keyDifferences.map((diff, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-sm leading-relaxed text-[#141518]/90"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D9441E]"
                          aria-hidden="true"
                        />
                        <span>{diff}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Full specs grid */}
          <section className="mt-8">
            <h3 className="text-lg font-bold text-[#141518]">สเปกหลักโดยสรุป</h3>
            <dl className="mt-3 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#E6E2D8] bg-[#E6E2D8] sm:grid-cols-2 lg:grid-cols-3">
              <div className="bg-white p-4">
                <dt className="text-xs font-medium text-[#5A606B]">ระยะทาง / อัตราสิ้นเปลือง</dt>
                <dd className="tabular-nums mt-1 text-sm font-semibold text-[#141518]">
                  {car.specsSummary.rangeOrEconomy}
                </dd>
              </div>
              <div className="bg-white p-4">
                <dt className="text-xs font-medium text-[#5A606B]">แบตเตอรี่ / เครื่องยนต์</dt>
                <dd className="tabular-nums mt-1 text-sm font-semibold text-[#141518]">
                  {car.specsSummary.batteryOrEngine}
                </dd>
              </div>
              <div className="bg-white p-4">
                <dt className="text-xs font-medium text-[#5A606B]">การชาร์จ / ถังน้ำมัน</dt>
                <dd className="tabular-nums mt-1 text-sm font-semibold text-[#141518]">
                  {car.specsSummary.chargeOrTank}
                </dd>
              </div>
              <div className="bg-white p-4">
                <dt className="text-xs font-medium text-[#5A606B]">มิติตัวถัง (ยาว×กว้าง×สูง)</dt>
                <dd className="tabular-nums mt-1 text-sm font-semibold text-[#141518]">
                  {car.specsSummary.dimensionsMm}
                </dd>
              </div>
              <div className="bg-white p-4 sm:col-span-2">
                <dt className="text-xs font-medium text-[#5A606B]">การรับประกัน</dt>
                <dd className="mt-1 text-sm font-semibold text-[#141518]">
                  {car.specsSummary.warranty}
                </dd>
              </div>
            </dl>
          </section>

          {/* Pros & Cons side by side */}
          <section className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-[#0F7B55]/25 bg-[#0F7B55]/[0.04] p-5">
              <h3 className="flex items-center gap-2 text-base font-bold text-[#0B6143]">
                <Check className="h-4.5 w-4.5" strokeWidth={2.2} />
                <span>ข้อดี (Pros)</span>
              </h3>
              <ul className="mt-3 space-y-2">
                {car.pros.map((pro, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#141518]">
                    <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[#0F7B55]" strokeWidth={2.2} />
                    <span>{pro}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#D9441E]/25 bg-[#D9441E]/[0.04] p-5">
              <h3 className="flex items-center gap-2 text-base font-bold text-[#B03414]">
                <AlertCircle className="h-4.5 w-4.5" strokeWidth={2} />
                <span>ข้อควรพิจารณา (Cons)</span>
              </h3>
              <ul className="mt-3 space-y-2">
                {car.cons.map((con, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#141518]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D9441E]" aria-hidden="true" />
                    <span>{con}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Best for + Booth check tip */}
          <section className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-[#E6E2D8] bg-white p-5">
              <h3 className="flex items-center gap-2 text-base font-bold text-[#141518]">
                <UserCheck className="h-4.5 w-4.5 text-[#1D5FB8]" strokeWidth={1.9} />
                <span>เหมาะกับใคร</span>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#141518]/90">{car.bestFor}</p>
            </div>

            <div className="rounded-2xl border border-[#D9441E]/30 bg-[#FFF8F5] p-5">
              <h3 className="flex items-center gap-2 text-base font-bold text-[#B03414]">
                <ClipboardCheck className="h-4.5 w-4.5 text-[#D9441E]" strokeWidth={1.9} />
                <span>เช็คอะไรที่บูธพรุ่งนี้</span>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#141518]/90">{car.boothCheckTip}</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
