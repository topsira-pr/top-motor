import { ArrowUpDown, RotateCcw, Search, X } from 'lucide-react';
import type { BodyType } from '../data';

export type VehicleCategoryFilter = 'all' | 'car' | 'motorcycle' | 'spotlight';
export type BudgetFilter = 'all' | 'under550' | '550to750' | '750to1000';
export type PowertrainFilter = 'all' | 'BEV' | 'HEV' | 'REEV_PHEV';
export type SortOption = 'price-asc' | 'price-desc' | 'brand-asc';

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  vehicleCategory: VehicleCategoryFilter;
  onVehicleCategoryChange: (value: VehicleCategoryFilter) => void;
  budget: BudgetFilter;
  onBudgetChange: (value: BudgetFilter) => void;
  powertrain: PowertrainFilter;
  onPowertrainChange: (value: PowertrainFilter) => void;
  bodyType: BodyType | 'all';
  onBodyTypeChange: (value: BodyType | 'all') => void;
  availableBodyTypes: BodyType[];
  sortBy: SortOption;
  onSortChange: (value: SortOption) => void;
  resultCount: number;
  totalCount: number;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
}

const CATEGORY_OPTIONS: { id: VehicleCategoryFilter; label: string }[] = [
  { id: 'all', label: 'ทั้งหมด' },
  { id: 'car', label: 'รถยนต์ ≤ 1 ล้าน' },
  { id: 'motorcycle', label: 'มอเตอร์ไซค์ไฟฟ้า' },
  { id: 'spotlight', label: 'ไฮไลต์ & Concept' },
];

const BUDGET_OPTIONS: { id: BudgetFilter; label: string }[] = [
  { id: 'all', label: 'ทั้งหมด' },
  { id: 'under550', label: '≤ 550K' },
  { id: '550to750', label: '550K–750K' },
  { id: '750to1000', label: '750K–1M' },
];

const POWERTRAIN_OPTIONS: { id: PowertrainFilter; label: string }[] = [
  { id: 'all', label: 'ทั้งหมด' },
  { id: 'BEV', label: 'BEV' },
  { id: 'HEV', label: 'HEV' },
  { id: 'REEV_PHEV', label: 'REEV/PHEV' },
];

const BODY_TYPE_LABELS: Record<BodyType, string> = {
  'City Car': 'City Car',
  Hatchback: 'Hatchback',
  Sedan: 'Sedan',
  SUV: 'SUV',
  MPV: 'MPV',
  Motorcycle: 'มอเตอร์ไซค์',
};

export function FilterBar({
  searchQuery,
  onSearchChange,
  vehicleCategory,
  onVehicleCategoryChange,
  budget,
  onBudgetChange,
  powertrain,
  onPowertrainChange,
  bodyType,
  onBodyTypeChange,
  availableBodyTypes,
  sortBy,
  onSortChange,
  resultCount,
  totalCount,
  hasActiveFilters,
  onResetFilters,
}: FilterBarProps) {
  const isMotorcycleMode = vehicleCategory === 'motorcycle';
  const isSpotlightMode = vehicleCategory === 'spotlight';
  const showCarFilters = !isMotorcycleMode && !isSpotlightMode;

  return (
    <section
      aria-label="ค้นหาและกรองรุ่นรถ"
      className="mx-auto max-w-7xl px-4 pt-7 sm:px-6 lg:px-8"
    >
      <div className="rounded-2xl border border-[#E6E2D8] bg-white p-4 shadow-card sm:p-5">
        {/* Top row: Search + Sort */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A606B]"
              strokeWidth={1.8}
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="ค้นหาชื่อรุ่น ยี่ห้อ หรือจุดเด่น เช่น firefly, Dolphin, Yaris, SLEEK, ZEEHO..."
              aria-label="ค้นหารุ่นรถ"
              className="w-full rounded-xl border border-[#E6E2D8] bg-[#F7F5F0]/70 py-2.5 pl-10 pr-9 text-sm text-[#141518] placeholder:text-[#5A606B] transition-colors focus:border-[#D9441E] focus:bg-white focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="ล้างคำค้นหา"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#5A606B] hover:bg-[#E6E2D8]/60 hover:text-[#141518]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 sm:shrink-0">
            <ArrowUpDown className="h-4 w-4 shrink-0 text-[#5A606B]" strokeWidth={1.75} />
            <label htmlFor="sort-select" className="sr-only">
              เรียงลำดับ
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="rounded-xl border border-[#E6E2D8] bg-[#F7F5F0]/70 px-3 py-2.5 text-sm font-medium text-[#141518] transition-colors focus:border-[#D9441E] focus:bg-white focus:outline-none"
            >
              <option value="price-asc">ราคาต่ำ → สูง</option>
              <option value="price-desc">ราคาสูง → ต่ำ</option>
              <option value="brand-asc">ชื่อยี่ห้อ A–Z</option>
            </select>
          </div>
        </div>

        {/* Filter rows */}
        <div className="mt-4 flex flex-col gap-3 border-t border-[#E6E2D8] pt-4 lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-6 lg:gap-y-3">
          {/* Vehicle Category */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-semibold text-[#5A606B]">ประเภท</span>
            {CATEGORY_OPTIONS.map((opt) => {
              const active = vehicleCategory === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onVehicleCategoryChange(opt.id)}
                  aria-pressed={active}
                  className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-[#D9441E] bg-[#D9441E] text-white'
                      : 'border-[#E6E2D8] bg-[#F7F5F0]/60 text-[#141518] hover:border-[#D5CFC1] hover:bg-[#F1EDE4]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Budget (for cars / all) */}
          {showCarFilters && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-semibold text-[#5A606B]">งบประมาณ</span>
              {BUDGET_OPTIONS.map((opt) => {
                const active = budget === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onBudgetChange(opt.id)}
                    aria-pressed={active}
                    className={`tabular-nums rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                      active
                        ? 'border-[#141518] bg-[#141518] text-white'
                        : 'border-[#E6E2D8] bg-[#F7F5F0]/60 text-[#141518] hover:border-[#D5CFC1] hover:bg-[#F1EDE4]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          )}

          {/* Powertrain */}
          {showCarFilters && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-semibold text-[#5A606B]">ระบบขับเคลื่อน</span>
              {POWERTRAIN_OPTIONS.map((opt) => {
                const active = powertrain === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onPowertrainChange(opt.id)}
                    aria-pressed={active}
                    className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                      active
                        ? 'border-[#141518] bg-[#141518] text-white'
                        : 'border-[#E6E2D8] bg-[#F7F5F0]/60 text-[#141518] hover:border-[#D5CFC1] hover:bg-[#F1EDE4]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          )}

          {/* Body type */}
          {showCarFilters && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-semibold text-[#5A606B]">ตัวถัง</span>
              <button
                type="button"
                onClick={() => onBodyTypeChange('all')}
                aria-pressed={bodyType === 'all'}
                className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                  bodyType === 'all'
                    ? 'border-[#141518] bg-[#141518] text-white'
                    : 'border-[#E6E2D8] bg-[#F7F5F0]/60 text-[#141518] hover:border-[#D5CFC1] hover:bg-[#F1EDE4]'
                }`}
              >
                ทั้งหมด
              </button>
              {availableBodyTypes.map((bt) => {
                const active = bodyType === bt;
                return (
                  <button
                    key={bt}
                    type="button"
                    onClick={() => onBodyTypeChange(bt)}
                    aria-pressed={active}
                    className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                      active
                        ? 'border-[#141518] bg-[#141518] text-white'
                        : 'border-[#E6E2D8] bg-[#F7F5F0]/60 text-[#141518] hover:border-[#D5CFC1] hover:bg-[#F1EDE4]'
                    }`}
                  >
                    {BODY_TYPE_LABELS[bt]}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Results count & reset line */}
      <div className="mt-4 flex items-center justify-between gap-3 px-1">
        <p className="text-sm text-[#5A606B]">
          แสดง{' '}
          <span className="tabular-nums font-semibold text-[#141518]">{resultCount}</span> จาก{' '}
          <span className="tabular-nums font-semibold text-[#141518]">{totalCount}</span> รุ่น
        </p>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D9441E] hover:text-[#BE3715]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>ล้างตัวกรองทั้งหมด</span>
          </button>
        )}
      </div>
    </section>
  );
}
