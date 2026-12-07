import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Car,
  Check,
  ClipboardCheck,
  Copy,
  Heart,
  Trash2,
  X,
} from 'lucide-react';
import type { CarModel } from '../data';
import {
  formatBaht,
  getCarPriceDisplay,
  getPowertrainMeta,
  isPricedVehicle,
  resolveCarImage,
} from '../data';

interface ShortlistModalProps {
  isOpen: boolean;
  cars: CarModel[];
  onClose: () => void;
  onRemove: (carId: string) => void;
  onClearAll: () => void;
  onSelectCar: (car: CarModel) => void;
}

export function ShortlistModal({
  isOpen,
  cars,
  onClose,
  onRemove,
  onClearAll,
  onSelectCar,
}: ShortlistModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyForLine = async () => {
    if (cars.length === 0) return;

    const lines = [
      'เช็กลิสต์รถที่เล็งไว้ไปดูงาน Motor Show (TOP MOTOR)',
      '--------------------------------',
      ...cars.map((car, index) => {
        const priceText = !isPricedVehicle(car)
          ? getCarPriceDisplay(car)
          : car.maxPrice > car.startingPrice
          ? `${formatBaht(car.startingPrice)} – ${formatBaht(car.maxPrice)}`
          : formatBaht(car.startingPrice);
        return [
          `${index + 1}. ${car.fullName} (${car.powertrain})`,
          `   ราคาทางการ: ${priceText} (${car.variants.length} รุ่นย่อย)`,
          `   สเปกเด่น: ${car.specsSummary.rangeOrEconomy} | ${car.specsSummary.batteryOrEngine}`,
          `   เช็คที่บูธ: ${car.boothCheckTip}`,
        ].join('\n');
      }),
      '--------------------------------',
      `รวมทั้งหมด ${cars.length} รุ่น`,
    ];

    const text = lines.join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="shortlist-title"
    >
      <div
        className="animate-backdrop-enter fixed inset-0 bg-[#141518]/55 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="animate-modal-enter relative z-10 flex h-full w-full max-w-lg flex-col border-l border-[#E6E2D8] bg-[#F7F5F0] shadow-sheet">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[#E6E2D8] bg-white px-5 py-4">
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5 fill-[#D9441E] text-[#D9441E]" />
            <h2 id="shortlist-title" className="font-display text-lg font-bold text-[#141518]">
              คันที่เล็งไว้ ({cars.length})
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดรายการคันที่เล็งไว้"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E6E2D8] bg-white text-[#141518] hover:bg-[#F1EDE4]"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {cars.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center px-6 py-12 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E6E2D8] bg-white text-[#5A606B]">
                <Heart className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-bold text-[#141518]">ยังไม่มีรุ่นที่บันทึกไว้</h3>
              <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-[#5A606B]">
                กดปุ่มหัวใจที่การ์ดรถรุ่นที่สนใจ เพื่อเก็บไว้เป็นเช็กลิสต์เดินงาน Motor Show
                แล้วคัดลอกส่งเข้า LINE ได้ในปุ่มเดียว
              </p>
            </div>
          ) : (
            <div className="space-y-3.5">
              {cars.map((car) => {
                const pt = getPowertrainMeta(car.powertrain);
                return (
                  <div
                    key={car.id}
                    className="rounded-2xl border border-[#E6E2D8] bg-white p-4 shadow-card"
                  >
                    <div className="flex gap-3.5">
                      <div className="h-20 w-28 shrink-0 overflow-hidden rounded-xl bg-[#F1EDE4]">
                        {car.image ? (
                          <img
                            src={resolveCarImage(car.image)}
                            alt={car.fullName}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-[#5A606B]">
                            <Car className="h-6 w-6" />
                          </div>
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <span
                              className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold ${pt.bgClass} ${pt.textClass}`}
                            >
                              {pt.shortLabel}
                            </span>
                            <h3 className="mt-1 truncate font-display text-base font-bold text-[#141518]">
                              {car.fullName}
                            </h3>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemove(car.id)}
                            aria-label={`เอา ${car.fullName} ออก`}
                            className="rounded-full p-1.5 text-[#5A606B] hover:bg-[#F1EDE4] hover:text-[#D9441E]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="tabular-nums mt-1 text-sm font-bold text-[#141518]">
                          {isPricedVehicle(car) ? (
                            <>
                              {formatBaht(car.startingPrice)}
                              {car.maxPrice > car.startingPrice && (
                                <span className="font-normal text-[#5A606B]">
                                  {' '}
                                  – {formatBaht(car.maxPrice)}
                                </span>
                              )}
                            </>
                          ) : (
                            <span className="text-[#5A2ED6]">{getCarPriceDisplay(car)}</span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 flex items-start gap-2 border-t border-[#E6E2D8] pt-3 text-xs leading-relaxed text-[#5A606B]">
                      <ClipboardCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D9441E]" />
                      <span>{car.boothCheckTip}</span>
                    </div>

                    <div className="mt-3 flex justify-end">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectCar(car);
                        }}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#141518] hover:text-[#D9441E]"
                      >
                        <span>ดูรุ่นย่อยและสเปก</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer actions */}
        {cars.length > 0 && (
          <div className="border-t border-[#E6E2D8] bg-white p-4 sm:p-5">
            {copied && (
              <div
                role="status"
                aria-live="polite"
                className="mb-3 flex items-center justify-center gap-1.5 rounded-xl border border-[#0F7B55]/25 bg-[#0F7B55]/10 px-3 py-2 text-xs font-semibold text-[#0B6143]"
              >
                <Check className="h-4 w-4" />
                <span>คัดลอกสรุปเช็กลิสต์เรียบร้อย พร้อมวางส่งใน LINE!</span>
              </div>
            )}

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyForLine}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#D9441E] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#BE3715]"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                <span>{copied ? 'คัดลอกแล้ว!' : 'คัดลอกสรุปส่ง LINE'}</span>
              </button>

              <button
                type="button"
                onClick={onClearAll}
                className="inline-flex items-center justify-center rounded-xl border border-[#E6E2D8] bg-white px-3.5 py-3 text-sm font-medium text-[#5A606B] transition-colors hover:border-[#D9441E]/40 hover:text-[#D9441E]"
              >
                ล้างทั้งหมด
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
