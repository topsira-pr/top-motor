import { Sparkles, Zap, Fuel, LayoutGrid } from 'lucide-react';
import { formatBaht } from '../data';

export type QuickPreset = 'all' | 'sweetspot' | 'bev' | 'hybrid';

interface HeroSpotlightProps {
  activePreset: QuickPreset;
  onSelectPreset: (preset: QuickPreset) => void;
  totalModels: number;
  totalBrands: number;
  sweetSpotCount: number;
  lowestPrice: number;
  bevCount: number;
  hybridCount: number;
}

export function HeroSpotlight({
  activePreset,
  onSelectPreset,
  totalModels,
  totalBrands,
  sweetSpotCount,
  lowestPrice,
  bevCount,
  hybridCount,
}: HeroSpotlightProps) {
  const presets: {
    id: QuickPreset;
    label: string;
    count: number;
    icon: typeof LayoutGrid;
  }[] = [
    { id: 'all', label: 'ทั้งหมด', count: totalModels, icon: LayoutGrid },
    { id: 'sweetspot', label: 'งบ ~500K สุดคุ้ม (≤ 600K)', count: sweetSpotCount, icon: Sparkles },
    { id: 'bev', label: 'EV ล้วน (BEV)', count: bevCount, icon: Zap },
    { id: 'hybrid', label: 'Hybrid / REEV', count: hybridCount, icon: Fuel },
  ];

  return (
    <section className="border-b border-[#E6E2D8] bg-[#F7F5F0]">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-6 sm:pb-10 sm:pt-12 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="text-balance text-3xl font-bold tracking-[-0.025em] text-[#141518] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
            รถไฟฟ้า &amp; ไฮบริด งบไม่เกิน 1 ล้าน สำหรับเดินงาน Motor Show
          </h1>
          <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[#5A606B] sm:text-lg">
            รวมราคาอย่างเป็นทางการในไทยทุกค่าย ทั้ง BEV, HEV, REEV และ PHEV
            เปรียบเทียบความต่างรุ่นย่อย ข้อดี-ข้อเสีย และจุดที่ควรเช็คหน้าบูธในที่เดียว
          </p>
        </div>

        {/* One-tap quick presets */}
        <div className="mt-7 flex flex-wrap gap-2.5" role="group" aria-label="ตัวกรองด่วน">
          {presets.map((preset) => {
            const Icon = preset.icon;
            const isActive = activePreset === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onSelectPreset(preset.id)}
                aria-pressed={isActive}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-all ${
                  isActive
                    ? 'border-[#D9441E] bg-[#D9441E] text-white shadow-card'
                    : 'border-[#E6E2D8] bg-white text-[#141518] hover:border-[#D5CFC1] hover:bg-[#FAF8F4]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" strokeWidth={1.85} />
                <span>{preset.label}</span>
                <span
                  className={`tabular-nums rounded-full px-2 py-0.5 text-xs font-semibold ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-[#F1EDE4] text-[#5A606B]'
                  }`}
                >
                  {preset.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Editorial live stats ledger */}
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#E6E2D8] pt-5 text-sm text-[#5A606B]">
          <div className="flex items-baseline gap-1.5">
            <span className="tabular-nums font-semibold text-[#141518]">{totalModels}</span>
            <span>รุ่นในงบ ≤ 1 ล้าน</span>
          </div>
          <span className="hidden h-3.5 w-px bg-[#E6E2D8] sm:inline-block" aria-hidden="true" />
          <div className="flex items-baseline gap-1.5">
            <span className="tabular-nums font-semibold text-[#141518]">{totalBrands}</span>
            <span>แบรนด์ในตลาดไทย</span>
          </div>
          <span className="hidden h-3.5 w-px bg-[#E6E2D8] sm:inline-block" aria-hidden="true" />
          <div className="flex items-baseline gap-1.5">
            <span>เริ่มต้นเพียง</span>
            <span className="tabular-nums font-semibold text-[#D9441E]">
              {lowestPrice > 0 ? formatBaht(lowestPrice) : '—'}
            </span>
          </div>
          <span className="hidden h-3.5 w-px bg-[#E6E2D8] sm:inline-block" aria-hidden="true" />
          <div className="flex items-baseline gap-1.5">
            <span className="tabular-nums font-semibold text-[#141518]">{sweetSpotCount}</span>
            <span>รุ่นงบ ~500K สุดคุ้ม</span>
          </div>
        </div>
      </div>
    </section>
  );
}
