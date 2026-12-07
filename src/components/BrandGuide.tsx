import { Building2, ChevronDown, ChevronUp, MapPin, Wrench, X } from 'lucide-react';
import type { BrandInfo, CarModel } from '../data';
import { formatBahtCompact } from '../data';

interface BrandGuideProps {
  brands: BrandInfo[];
  cars: CarModel[];
  isOpen: boolean;
  onToggleOpen: () => void;
  selectedBrandId: string | null;
  onSelectBrand: (brandId: string | null) => void;
}

export function BrandGuide({
  brands,
  cars,
  isOpen,
  onToggleOpen,
  selectedBrandId,
  onSelectBrand,
}: BrandGuideProps) {
  const brandStats = brands
    .map((brand) => {
      const brandCars = cars.filter((c) => c.brandId === brand.id);
      const pricedCars = brandCars.filter((c) => !c.isConcept && c.startingPrice > 0);
      const minPrice =
        pricedCars.length > 0 ? Math.min(...pricedCars.map((c) => c.startingPrice)) : 0;
      return {
        brand,
        count: brandCars.length,
        minPrice,
      };
    })
    .filter((item) => item.count > 0);

  const selectedBrand = brands.find((b) => b.id === selectedBrandId);

  return (
    <section className="border-b border-[#E6E2D8] bg-[#F1EDE4]/55">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onToggleOpen}
            aria-expanded={isOpen}
            className="flex items-center gap-2.5 text-left"
          >
            <Building2 className="h-4.5 w-4.5 text-[#D9441E]" strokeWidth={1.8} />
            <span className="text-base font-semibold text-[#141518]">
              รู้จักทุกค่ายในงาน ({brandStats.length} แบรนด์)
            </span>
            <span className="hidden text-sm text-[#5A606B] md:inline">
              — กดเลือกค่ายเพื่อกรองดูเฉพาะรถแบรนด์นั้น
            </span>
            {isOpen ? (
              <ChevronUp className="h-4 w-4 text-[#5A606B]" />
            ) : (
              <ChevronDown className="h-4 w-4 text-[#5A606B]" />
            )}
          </button>

          <div className="flex items-center gap-2">
            {selectedBrand && (
              <button
                type="button"
                onClick={() => onSelectBrand(null)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D9441E]/30 bg-[#D9441E]/10 px-3 py-1 text-xs font-semibold text-[#B93514] transition-colors hover:bg-[#D9441E]/15"
              >
                <span>กำลังกรอง: {selectedBrand.name}</span>
                <X className="h-3.5 w-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={onToggleOpen}
              className="text-sm font-medium text-[#5A606B] underline decoration-[#D5CFC1] hover:text-[#141518]"
            >
              {isOpen ? 'ซ่อนคู่มือค่ายรถ' : 'เปิดดูคู่มือค่ายรถ'}
            </button>
          </div>
        </div>

        {/* Compact horizontal brand strip when collapsed */}
        {!isOpen && (
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
            {brandStats.map(({ brand, count }) => {
              const isSelected = selectedBrandId === brand.id;
              return (
                <button
                  key={brand.id}
                  type="button"
                  onClick={() => onSelectBrand(isSelected ? null : brand.id)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                    isSelected
                      ? 'border-[#141518] bg-[#141518] text-white'
                      : 'border-[#E6E2D8] bg-white text-[#141518] hover:border-[#D5CFC1]'
                  }`}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: brand.accentColor }}
                    aria-hidden="true"
                  />
                  <span>{brand.name}</span>
                  <span
                    className={`tabular-nums ${
                      isSelected ? 'text-white/75' : 'text-[#5A606B]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Expanded detailed brand guide */}
        {isOpen && (
          <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {brandStats.map(({ brand, count, minPrice }) => {
              const isSelected = selectedBrandId === brand.id;
              return (
                <button
                  key={brand.id}
                  type="button"
                  onClick={() => onSelectBrand(isSelected ? null : brand.id)}
                  aria-pressed={isSelected}
                  className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                    isSelected
                      ? 'border-[#D9441E] bg-white ring-1 ring-[#D9441E] shadow-card'
                      : 'border-[#E6E2D8] bg-white hover:border-[#D5CFC1] hover:shadow-card'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: brand.accentColor }}
                          aria-hidden="true"
                        />
                        <h3 className="font-display text-base font-bold text-[#141518]">
                          {brand.name}
                        </h3>
                      </div>
                      <span className="tabular-nums shrink-0 rounded-full bg-[#F7F5F0] px-2.5 py-0.5 text-xs font-semibold text-[#141518]">
                        {minPrice > 0
                          ? `${count} รุ่น · เริ่ม ${formatBahtCompact(minPrice)}`
                          : `${count} รุ่น · Concept`}
                      </span>
                    </div>

                    <div className="mt-1.5 flex items-center gap-1 text-xs text-[#5A606B]">
                      <MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                      <span>{brand.country}</span>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#141518]/90">
                      {brand.summary}
                    </p>
                  </div>

                  <div className="mt-3.5 flex items-start gap-1.5 border-t border-[#E6E2D8] pt-3 text-xs leading-relaxed text-[#5A606B]">
                    <Wrench className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5A606B]" strokeWidth={1.75} />
                    <span>{brand.serviceNetworkNote}</span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
