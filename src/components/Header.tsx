import { Compass, Heart } from 'lucide-react';

interface HeaderProps {
  showBrandGuide: boolean;
  onToggleBrandGuide: () => void;
  shortlistCount: number;
  onOpenShortlist: () => void;
  onResetAll: () => void;
}

export function Header({
  showBrandGuide,
  onToggleBrandGuide,
  shortlistCount,
  onOpenShortlist,
  onResetAll,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E6E2D8] bg-[#F7F5F0]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3.5 py-3 sm:gap-3 sm:px-6 sm:py-3.5 lg:px-8">
        <button
          type="button"
          onClick={onResetAll}
          className="group flex shrink-0 items-baseline gap-2.5 whitespace-nowrap text-left transition-opacity hover:opacity-80"
        >
          <span className="font-display text-base font-bold tracking-tight text-[#141518] sm:text-xl">
            TOP MOTOR
          </span>
          <span className="hidden h-1 w-1 rounded-full bg-[#D9441E] sm:inline-block" aria-hidden="true" />
          <span className="hidden text-sm font-medium text-[#5A606B] sm:inline">
            Motor Show Guide
          </span>
        </button>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={onToggleBrandGuide}
            aria-expanded={showBrandGuide}
            className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1.5 text-xs font-medium transition-colors sm:px-3.5 sm:py-2 sm:text-sm ${
              showBrandGuide
                ? 'border-[#141518] bg-[#141518] text-[#F7F5F0]'
                : 'border-[#E6E2D8] bg-white text-[#141518] hover:border-[#D5CFC1] hover:bg-[#F1EDE4]/60'
            }`}
          >
            <Compass className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" strokeWidth={1.75} />
            <span>รู้จักทุกค่าย</span>
          </button>

          <button
            type="button"
            onClick={onOpenShortlist}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#E6E2D8] bg-white px-2.5 py-1.5 text-xs font-medium text-[#141518] transition-colors hover:border-[#D9441E]/50 hover:bg-[#FFF9F7] sm:gap-2 sm:px-3.5 sm:py-2 sm:text-sm"
          >
            <Heart
              className={`h-3.5 w-3.5 shrink-0 transition-colors sm:h-4 sm:w-4 ${
                shortlistCount > 0 ? 'fill-[#D9441E] text-[#D9441E]' : 'text-[#5A606B]'
              }`}
              strokeWidth={1.75}
            />
            <span className="hidden sm:inline">คันที่เล็งไว้</span>
            <span className="sm:hidden">ที่เล็งไว้</span>
            <span
              className={`tabular-nums inline-flex min-w-4.5 items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-semibold leading-none sm:min-w-5 sm:text-xs ${
                shortlistCount > 0
                  ? 'bg-[#D9441E] text-white'
                  : 'bg-[#F1EDE4] text-[#5A606B]'
              }`}
            >
              {shortlistCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
