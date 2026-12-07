import { useEffect } from 'react';
import { Award, Car, Check, Scale, Trash2, X } from 'lucide-react';
import type { CarModel } from '../data';
import {
  formatBaht,
  getCarPriceDisplay,
  getPowertrainMeta,
  isPricedVehicle,
  resolveCarImage,
} from '../data';

interface CompareDrawerProps {
  selectedCars: CarModel[];
  isMatrixOpen: boolean;
  onOpenMatrix: () => void;
  onCloseMatrix: () => void;
  onRemoveCar: (carId: string) => void;
  onClearAll: () => void;
}

export function CompareDrawer({
  selectedCars,
  isMatrixOpen,
  onOpenMatrix,
  onCloseMatrix,
  onRemoveCar,
  onClearAll,
}: CompareDrawerProps) {
  useEffect(() => {
    if (!isMatrixOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseMatrix();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isMatrixOpen, onCloseMatrix]);

  if (selectedCars.length === 0) return null;

  const pricedSelected = selectedCars.filter((c) => isPricedVehicle(c));
  const lowestStartingPrice =
    pricedSelected.length >= 2
      ? Math.min(...pricedSelected.map((c) => c.startingPrice))
      : null;

  return (
    <>
      {/* Sticky bottom floating compare tray */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-4 pb-4 sm:px-6 sm:pb-6">
        <div className="animate-tray-enter pointer-events-auto mx-auto flex max-w-4xl flex-col gap-3 rounded-2xl border border-[#2C2E33] bg-[#141518] px-4 py-3.5 text-[#F7F5F0] shadow-tray sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F7F5F0]/80">
              <Scale className="h-4 w-4 text-[#D9441E]" />
              <span>เทียบรถ ({selectedCars.length}/3)</span>
            </span>

            <div className="flex flex-wrap items-center gap-1.5">
              {selectedCars.map((car) => (
                <span
                  key={car.id}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 py-1 pl-2.5 pr-1.5 text-xs font-medium text-white"
                >
                  <span className="max-w-[130px] truncate">{car.fullName}</span>
                  <button
                    type="button"
                    onClick={() => onRemoveCar(car.id)}
                    aria-label={`เอา ${car.fullName} ออกจากการเปรียบเทียบ`}
                    className="rounded-full p-0.5 text-white/70 hover:bg-white/15 hover:text-white"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="flex shrink-0 items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClearAll}
              className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-xs font-medium text-white/75 transition-colors hover:bg-white/10 hover:text-white"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>ล้าง</span>
            </button>
            <button
              type="button"
              onClick={onOpenMatrix}
              className="inline-flex items-center gap-2 rounded-full bg-[#D9441E] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#BE3715]"
            >
              <Scale className="h-4 w-4" />
              <span>เปิดตารางเทียบ ({selectedCars.length} คัน)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Full Side-by-Side Comparison Matrix Modal */}
      {isMatrixOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="compare-matrix-title"
        >
          <div
            className="animate-backdrop-enter fixed inset-0 bg-[#141518]/60 backdrop-blur-xs"
            onClick={onCloseMatrix}
            aria-hidden="true"
          />

          <div className="animate-modal-enter relative z-10 flex max-h-[92dvh] w-full max-w-6xl flex-col overflow-hidden rounded-t-3xl border border-[#E6E2D8] bg-[#F7F5F0] shadow-sheet sm:rounded-3xl">
            <div className="flex items-center justify-between gap-3 border-b border-[#E6E2D8] bg-white px-5 py-4 sm:px-6">
              <div>
                <h2
                  id="compare-matrix-title"
                  className="font-display text-xl font-bold text-[#141518]"
                >
                  ตารางเปรียบเทียบแบบเคียงข้าง ({selectedCars.length} คัน)
                </h2>
                <p className="mt-0.5 text-xs text-[#5A606B]">
                  เปรียบเทียบราคาทางการ สเปกหลัก ความต่างรุ่นย่อย และข้อดี-ข้อเสีย
                </p>
              </div>
              <button
                type="button"
                onClick={onCloseMatrix}
                aria-label="ปิดตารางเปรียบเทียบ"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E6E2D8] bg-white text-[#141518] hover:bg-[#F1EDE4]"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="overflow-auto p-4 sm:p-6">
              <div className="overflow-x-auto rounded-2xl border border-[#E6E2D8] bg-white">
                <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E6E2D8] align-top">
                      <th className="w-40 bg-[#F7F5F0]/80 p-4 text-xs font-semibold text-[#5A606B]">
                        หัวข้อเปรียบเทียบ
                      </th>
                      {selectedCars.map((car) => (
                        <th key={car.id} className="min-w-[200px] border-l border-[#E6E2D8] p-4">
                          <div className="relative overflow-hidden rounded-xl bg-[#F1EDE4]">
                            <div className="aspect-[16/10] w-full">
                              {car.image ? (
                                <img
                                  src={resolveCarImage(car.image)}
                                  alt={car.fullName}
                                  className="h-full w-full object-cover"
                                />
                              ) : (
                                <div className="flex h-full w-full items-center justify-center text-[#5A606B]">
                                  <Car className="h-8 w-8" />
                                </div>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemoveCar(car.id)}
                              aria-label={`เอา ${car.fullName} ออก`}
                              className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-[#141518] shadow-sm hover:bg-[#D9441E] hover:text-white"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <div className="mt-3 text-xs font-semibold text-[#5A606B]">
                            {car.brandName}
                          </div>
                          <div className="font-display text-base font-bold text-[#141518]">
                            {car.modelName}
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#E6E2D8]">
                    {/* Official Price Range */}
                    <tr>
                      <th className="bg-[#F7F5F0]/80 p-4 text-xs font-semibold text-[#5A606B]">
                        ช่วงราคาทางการ
                      </th>
                      {selectedCars.map((car) => {
                        const priced = isPricedVehicle(car);
                        const isLowest =
                          priced &&
                          lowestStartingPrice !== null &&
                          car.startingPrice === lowestStartingPrice;
                        return (
                          <td
                            key={car.id}
                            className={`tabular-nums border-l border-[#E6E2D8] p-4 align-top ${
                              isLowest ? 'bg-[#0F7B55]/[0.05]' : ''
                            }`}
                          >
                            {priced ? (
                              <>
                                <div className="font-display text-lg font-bold text-[#141518]">
                                  {formatBaht(car.startingPrice)}
                                </div>
                                {car.maxPrice > car.startingPrice && (
                                  <div className="text-xs text-[#5A606B]">
                                    ถึง {formatBaht(car.maxPrice)}
                                  </div>
                                )}
                                {isLowest && (
                                  <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-[#0F7B55] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                                    <Award className="h-3 w-3" />
                                    ราคาเริ่มต้นต่ำสุด
                                  </span>
                                )}
                              </>
                            ) : (
                              <div className="font-display text-base font-bold text-[#5A2ED6]">
                                {getCarPriceDisplay(car)}
                              </div>
                            )}
                          </td>
                        );
                      })}
                    </tr>

                    {/* Powertrain */}
                    <tr>
                      <th className="bg-[#F7F5F0]/80 p-4 text-xs font-semibold text-[#5A606B]">
                        ระบบขับเคลื่อน
                      </th>
                      {selectedCars.map((car) => {
                        const pt = getPowertrainMeta(car.powertrain);
                        return (
                          <td key={car.id} className="border-l border-[#E6E2D8] p-4 align-top">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${pt.bgClass} ${pt.textClass}`}
                            >
                              <span
                                className="h-1.5 w-1.5 rounded-full"
                                style={{ backgroundColor: pt.dotColor }}
                              />
                              {car.powertrainLabel}
                            </span>
                            <div className="mt-1.5 text-xs text-[#5A606B]">
                              {car.bodyType} · {car.seats} ที่นั่ง
                            </div>
                          </td>
                        );
                      })}
                    </tr>

                    {/* Range / Fuel Economy */}
                    <tr>
                      <th className="bg-[#F7F5F0]/80 p-4 text-xs font-semibold text-[#5A606B]">
                        ระยะทาง / สิ้นเปลือง
                      </th>
                      {selectedCars.map((car) => (
                        <td
                          key={car.id}
                          className="tabular-nums border-l border-[#E6E2D8] p-4 align-top font-semibold text-[#141518]"
                        >
                          {car.specsSummary.rangeOrEconomy}
                        </td>
                      ))}
                    </tr>

                    {/* Battery / Engine */}
                    <tr>
                      <th className="bg-[#F7F5F0]/80 p-4 text-xs font-semibold text-[#5A606B]">
                        แบตเตอรี่ / เครื่องยนต์
                      </th>
                      {selectedCars.map((car) => (
                        <td
                          key={car.id}
                          className="tabular-nums border-l border-[#E6E2D8] p-4 align-top text-[#141518]"
                        >
                          {car.specsSummary.batteryOrEngine}
                        </td>
                      ))}
                    </tr>

                    {/* Charging / Tank */}
                    <tr>
                      <th className="bg-[#F7F5F0]/80 p-4 text-xs font-semibold text-[#5A606B]">
                        การชาร์จ / ถังน้ำมัน
                      </th>
                      {selectedCars.map((car) => (
                        <td
                          key={car.id}
                          className="tabular-nums border-l border-[#E6E2D8] p-4 align-top text-[#141518]"
                        >
                          {car.specsSummary.chargeOrTank}
                        </td>
                      ))}
                    </tr>

                    {/* Dimensions */}
                    <tr>
                      <th className="bg-[#F7F5F0]/80 p-4 text-xs font-semibold text-[#5A606B]">
                        มิติตัวถัง (มม.)
                      </th>
                      {selectedCars.map((car) => (
                        <td
                          key={car.id}
                          className="tabular-nums border-l border-[#E6E2D8] p-4 align-top text-xs text-[#141518]"
                        >
                          {car.specsSummary.dimensionsMm}
                        </td>
                      ))}
                    </tr>

                    {/* Warranty */}
                    <tr>
                      <th className="bg-[#F7F5F0]/80 p-4 text-xs font-semibold text-[#5A606B]">
                        การรับประกัน
                      </th>
                      {selectedCars.map((car) => (
                        <td
                          key={car.id}
                          className="border-l border-[#E6E2D8] p-4 align-top text-xs leading-relaxed text-[#141518]"
                        >
                          {car.specsSummary.warranty}
                        </td>
                      ))}
                    </tr>

                    {/* Variants */}
                    <tr>
                      <th className="bg-[#F7F5F0]/80 p-4 text-xs font-semibold text-[#5A606B]">
                        รุ่นย่อย ({selectedCars.map((c) => c.variants.length).join(' / ')})
                      </th>
                      {selectedCars.map((car) => (
                        <td
                          key={car.id}
                          className="border-l border-[#E6E2D8] p-4 align-top text-xs leading-relaxed text-[#141518]"
                        >
                          <div className="tabular-nums font-semibold text-[#141518]">
                            {car.variants.length} รุ่นย่อย
                          </div>
                          <p className="mt-1 text-[#5A606B]">{car.variantDiffSummary}</p>
                        </td>
                      ))}
                    </tr>

                    {/* Pros */}
                    <tr>
                      <th className="bg-[#F7F5F0]/80 p-4 text-xs font-semibold text-[#0B6143]">
                        ข้อดี (Pros)
                      </th>
                      {selectedCars.map((car) => (
                        <td key={car.id} className="border-l border-[#E6E2D8] p-4 align-top">
                          <ul className="space-y-1.5 text-xs leading-relaxed text-[#141518]">
                            {car.pros.map((pro, idx) => (
                              <li key={idx} className="flex items-start gap-1.5">
                                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F7B55]" />
                                <span>{pro}</span>
                              </li>
                            ))}
                          </ul>
                        </td>
                      ))}
                    </tr>

                    {/* Cons */}
                    <tr>
                      <th className="bg-[#F7F5F0]/80 p-4 text-xs font-semibold text-[#B03414]">
                        ข้อควรพิจารณา (Cons)
                      </th>
                      {selectedCars.map((car) => (
                        <td key={car.id} className="border-l border-[#E6E2D8] p-4 align-top">
                          <ul className="space-y-1.5 text-xs leading-relaxed text-[#141518]">
                            {car.cons.map((con, idx) => (
                              <li key={idx} className="flex items-start gap-1.5">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D9441E]" />
                                <span>{con}</span>
                              </li>
                            ))}
                          </ul>
                        </td>
                      ))}
                    </tr>

                    {/* Booth Check Tip */}
                    <tr>
                      <th className="bg-[#F7F5F0]/80 p-4 text-xs font-semibold text-[#5A606B]">
                        เช็คอะไรที่บูธ
                      </th>
                      {selectedCars.map((car) => (
                        <td
                          key={car.id}
                          className="border-l border-[#E6E2D8] bg-[#FFF8F5]/60 p-4 align-top text-xs leading-relaxed text-[#141518]"
                        >
                          {car.boothCheckTip}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
