import { useEffect, useMemo, useState } from 'react';
import { RotateCcw, SearchX } from 'lucide-react';
import { allCars, brands, isPricedVehicle } from './data';
import type { BodyType, CarModel } from './data';
import { Header } from './components/Header';
import { HeroSpotlight, type QuickPreset } from './components/HeroSpotlight';
import { BrandGuide } from './components/BrandGuide';
import {
  FilterBar,
  type BudgetFilter,
  type PowertrainFilter,
  type SortOption,
  type VehicleCategoryFilter,
} from './components/FilterBar';
import { CarCard } from './components/CarCard';
import { CarDetailModal } from './components/CarDetailModal';
import { CompareDrawer } from './components/CompareDrawer';
import { ShortlistModal } from './components/ShortlistModal';

const SHORTLIST_STORAGE_KEY = 'top-motor-shortlist-v1';

const BODY_TYPE_ORDER: BodyType[] = [
  'City Car',
  'Hatchback',
  'Sedan',
  'SUV',
  'MPV',
  'Motorcycle',
];

function isMotorcycle(car: CarModel): boolean {
  return car.vehicleCategory === 'motorcycle' || car.bodyType === 'Motorcycle';
}

function isSpotlight(car: CarModel): boolean {
  return car.vehicleCategory === 'spotlight';
}

function isUnder1MCar(car: CarModel): boolean {
  return !isMotorcycle(car) && !isSpotlight(car);
}

export default function App() {
  const [showBrandGuide, setShowBrandGuide] = useState(false);
  const [selectedBrandId, setSelectedBrandId] = useState<string | null>(null);
  const [activePreset, setActivePreset] = useState<QuickPreset>('all');

  const [searchQuery, setSearchQuery] = useState('');
  const [vehicleCategory, setVehicleCategory] = useState<VehicleCategoryFilter>('all');
  const [budget, setBudget] = useState<BudgetFilter>('all');
  const [powertrain, setPowertrain] = useState<PowertrainFilter>('all');
  const [bodyType, setBodyType] = useState<BodyType | 'all'>('all');
  const [sortBy, setSortBy] = useState<SortOption>('price-asc');

  const [activeCar, setActiveCar] = useState<CarModel | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isShortlistOpen, setIsShortlistOpen] = useState(false);

  const [shortlistIds, setShortlistIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(SHORTLIST_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(SHORTLIST_STORAGE_KEY, JSON.stringify(shortlistIds));
    } catch {
      // ignore storage quota / privacy mode errors
    }
  }, [shortlistIds]);

  const stats = useMemo(() => {
    const brandSet = new Set(allCars.map((c) => c.brandId));
    const carsOnly = allCars.filter((c) => isUnder1MCar(c));
    const motosOnly = allCars.filter((c) => isMotorcycle(c));
    const spotlightsOnly = allCars.filter((c) => isSpotlight(c));
    const pricedCars = carsOnly.filter((c) => isPricedVehicle(c));
    const lowestCarPrice =
      pricedCars.length > 0 ? Math.min(...pricedCars.map((c) => c.startingPrice)) : 0;
    const sweetSpotCount = carsOnly.filter((c) => c.is500kSweetSpot).length;
    const bevCount = allCars.filter((c) => c.powertrain === 'BEV').length;
    const hybridCount = allCars.filter((c) => c.powertrain !== 'BEV').length;

    return {
      totalModels: allCars.length,
      totalCars: carsOnly.length,
      totalMotorcycles: motosOnly.length,
      totalSpotlights: spotlightsOnly.length,
      totalBrands: brandSet.size,
      lowestCarPrice,
      sweetSpotCount,
      bevCount,
      hybridCount,
    };
  }, []);

  const availableBodyTypes = useMemo(() => {
    const present = new Set(allCars.map((c) => c.bodyType));
    return BODY_TYPE_ORDER.filter((bt) => present.has(bt));
  }, []);

  const handleSelectPreset = (preset: QuickPreset) => {
    setActivePreset(preset);
    setSelectedBrandId(null);
    setBodyType('all');
    setSearchQuery('');
    setBudget('all');

    if (preset === 'all') {
      setVehicleCategory('all');
      setPowertrain('all');
    } else if (preset === 'sweetspot') {
      setVehicleCategory('car');
      setPowertrain('all');
    } else if (preset === 'bev') {
      setVehicleCategory('all');
      setPowertrain('BEV');
    } else if (preset === 'hybrid') {
      setVehicleCategory('car');
      setPowertrain('all');
    } else if (preset === 'motorcycle') {
      setVehicleCategory('motorcycle');
      setPowertrain('all');
    } else if (preset === 'spotlight') {
      setVehicleCategory('spotlight');
      setPowertrain('all');
    }
  };

  const handleResetFilters = () => {
    setActivePreset('all');
    setSelectedBrandId(null);
    setSearchQuery('');
    setVehicleCategory('all');
    setBudget('all');
    setPowertrain('all');
    setBodyType('all');
    setSortBy('price-asc');
  };

  const handleVehicleCategoryChange = (val: VehicleCategoryFilter) => {
    setVehicleCategory(val);
    if (val === 'motorcycle') {
      setActivePreset('motorcycle');
      setBudget('all');
      setPowertrain('all');
      setBodyType('all');
    } else if (val === 'spotlight') {
      setActivePreset('spotlight');
      setBudget('all');
      setPowertrain('all');
      setBodyType('all');
    } else {
      if (activePreset === 'motorcycle' || activePreset === 'spotlight') {
        setActivePreset('all');
      }
      if (val === 'car' && bodyType === 'Motorcycle') setBodyType('all');
    }
  };

  const handleBudgetChange = (val: BudgetFilter) => {
    setBudget(val);
    if (
      activePreset === 'sweetspot' ||
      activePreset === 'motorcycle' ||
      activePreset === 'spotlight'
    ) {
      setActivePreset('all');
    }
  };

  const handlePowertrainChange = (val: PowertrainFilter) => {
    setPowertrain(val);
    if (val === 'BEV') setActivePreset('bev');
    else if (
      val === 'all' &&
      activePreset !== 'sweetspot' &&
      activePreset !== 'motorcycle' &&
      activePreset !== 'spotlight'
    ) {
      setActivePreset('all');
    } else if (activePreset === 'hybrid' || activePreset === 'bev') {
      setActivePreset('all');
    }
  };

  const handleBodyTypeChange = (val: BodyType | 'all') => {
    setBodyType(val);
    if (val === 'Motorcycle') {
      setVehicleCategory('motorcycle');
      setActivePreset('motorcycle');
      setBudget('all');
      setPowertrain('all');
    }
  };

  const filteredCars = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = allCars.filter((car) => {
      const moto = isMotorcycle(car);
      const spotlight = isSpotlight(car);
      const priced = isPricedVehicle(car);

      if (selectedBrandId && car.brandId !== selectedBrandId) return false;

      if (vehicleCategory === 'car' && !isUnder1MCar(car)) return false;
      if (vehicleCategory === 'motorcycle' && !moto) return false;
      if (vehicleCategory === 'spotlight' && !spotlight) return false;

      if (activePreset === 'sweetspot' && (!isUnder1MCar(car) || !car.is500kSweetSpot)) {
        return false;
      }
      if (activePreset === 'hybrid' && (!isUnder1MCar(car) || car.powertrain === 'BEV')) {
        return false;
      }

      if (vehicleCategory !== 'motorcycle' && vehicleCategory !== 'spotlight') {
        if (budget === 'under550' && (!priced || car.startingPrice > 550_000)) return false;
        if (
          budget === '550to750' &&
          (!priced || car.startingPrice <= 550_000 || car.startingPrice > 750_000)
        ) {
          return false;
        }
        if (
          budget === '750to1000' &&
          (!priced || car.startingPrice <= 750_000 || car.startingPrice > 1_000_000)
        ) {
          return false;
        }

        if (powertrain === 'BEV' && car.powertrain !== 'BEV') return false;
        if (powertrain === 'HEV' && car.powertrain !== 'HEV') return false;
        if (powertrain === 'REEV_PHEV' && car.powertrain !== 'REEV' && car.powertrain !== 'PHEV') {
          return false;
        }

        if (bodyType !== 'all' && car.bodyType !== bodyType) return false;
      }

      if (q) {
        const haystack = [
          car.fullName,
          car.brandName,
          car.modelName,
          car.powertrain,
          car.powertrainLabel,
          car.bodyType,
          car.priceDisplayLabel ?? '',
          moto ? 'มอเตอร์ไซค์ไฟฟ้า motorcycle scooter' : '',
          spotlight ? 'ไฮไลต์ concept รถต้นแบบ spotlight น่าแวะดู' : '',
          !moto && !spotlight ? 'รถยนต์ car' : '',
          car.tagline,
          car.bestFor,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'brand-asc') {
        return a.brandName.localeCompare(b.brandName) || a.startingPrice - b.startingPrice;
      }

      const aPriced = isPricedVehicle(a);
      const bPriced = isPricedVehicle(b);
      if (!aPriced && !bPriced) return a.brandName.localeCompare(b.brandName);
      if (!aPriced) return 1;
      if (!bPriced) return -1;

      if (sortBy === 'price-asc') return a.startingPrice - b.startingPrice;
      return b.startingPrice - a.startingPrice;
    });
  }, [
    activePreset,
    selectedBrandId,
    vehicleCategory,
    budget,
    powertrain,
    bodyType,
    searchQuery,
    sortBy,
  ]);

  const hasActiveFilters =
    activePreset !== 'all' ||
    selectedBrandId !== null ||
    vehicleCategory !== 'all' ||
    searchQuery.trim() !== '' ||
    budget !== 'all' ||
    powertrain !== 'all' ||
    bodyType !== 'all';

  const toggleShortlist = (carId: string) => {
    setShortlistIds((prev) =>
      prev.includes(carId) ? prev.filter((id) => id !== carId) : [...prev, carId]
    );
  };

  const toggleCompare = (carId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(carId)) {
        const next = prev.filter((id) => id !== carId);
        if (next.length === 0) setIsCompareOpen(false);
        return next;
      }
      if (prev.length >= 3) return prev;
      return [...prev, carId];
    });
  };

  const comparedCars = useMemo(
    () =>
      compareIds
        .map((id) => allCars.find((c) => c.id === id))
        .filter((c): c is CarModel => Boolean(c)),
    [compareIds]
  );

  const shortlistedCars = useMemo(
    () =>
      shortlistIds
        .map((id) => allCars.find((c) => c.id === id))
        .filter((c): c is CarModel => Boolean(c)),
    [shortlistIds]
  );

  return (
    <div className="min-h-dvh bg-[#F7F5F0] text-[#141518]">
      <Header
        showBrandGuide={showBrandGuide}
        onToggleBrandGuide={() => setShowBrandGuide((prev) => !prev)}
        shortlistCount={shortlistedCars.length}
        onOpenShortlist={() => setIsShortlistOpen(true)}
        onResetAll={handleResetFilters}
      />

      <main className={comparedCars.length > 0 ? 'pb-28' : 'pb-16'}>
        <HeroSpotlight
          activePreset={activePreset}
          onSelectPreset={handleSelectPreset}
          totalModels={stats.totalModels}
          totalCars={stats.totalCars}
          totalMotorcycles={stats.totalMotorcycles}
          totalSpotlights={stats.totalSpotlights}
          totalBrands={stats.totalBrands}
          sweetSpotCount={stats.sweetSpotCount}
          lowestCarPrice={stats.lowestCarPrice}
          bevCount={stats.bevCount}
          hybridCount={stats.hybridCount}
        />

        <BrandGuide
          brands={brands}
          cars={allCars}
          isOpen={showBrandGuide}
          onToggleOpen={() => setShowBrandGuide((prev) => !prev)}
          selectedBrandId={selectedBrandId}
          onSelectBrand={setSelectedBrandId}
        />

        <FilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          vehicleCategory={vehicleCategory}
          onVehicleCategoryChange={handleVehicleCategoryChange}
          budget={budget}
          onBudgetChange={handleBudgetChange}
          powertrain={powertrain}
          onPowertrainChange={handlePowertrainChange}
          bodyType={bodyType}
          onBodyTypeChange={handleBodyTypeChange}
          availableBodyTypes={availableBodyTypes}
          sortBy={sortBy}
          onSortChange={setSortBy}
          resultCount={filteredCars.length}
          totalCount={allCars.length}
          hasActiveFilters={hasActiveFilters}
          onResetFilters={handleResetFilters}
        />

        {/* Showroom Grid */}
        <section
          aria-label="รายการรุ่นรถ"
          className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 lg:px-8"
        >
          {filteredCars.length === 0 ? (
            <div className="rounded-2xl border border-[#E6E2D8] bg-white px-6 py-16 text-center shadow-card">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F7F5F0] text-[#5A606B]">
                <SearchX className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-lg font-bold text-[#141518]">
                ไม่พบรุ่นรถที่ตรงกับตัวกรองนี้
              </h2>
              <p className="mt-1.5 text-sm text-[#5A606B]">
                ลองปรับช่วงงบประมาณ ระบบขับเคลื่อน หรือล้างคำค้นหาเพื่อดูรุ่นรถทั้งหมด
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#141518] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#D9441E]"
              >
                <RotateCcw className="h-4 w-4" />
                <span>ดูรถทั้งหมด ({allCars.length} รุ่น)</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCars.map((car) => (
                <CarCard
                  key={car.id}
                  car={car}
                  isShortlisted={shortlistIds.includes(car.id)}
                  isCompared={compareIds.includes(car.id)}
                  compareDisabled={compareIds.length >= 3}
                  onToggleShortlist={toggleShortlist}
                  onToggleCompare={toggleCompare}
                  onOpenDetail={setActiveCar}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="border-t border-[#E6E2D8] bg-white/60">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-8 text-xs text-[#5A606B] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="font-display font-semibold text-[#141518]">
            TOP MOTOR · Motor Show Guide
          </div>
          <p>
            ราคาและสเปกอ้างอิงจากประกาศอย่างเป็นทางการในประเทศไทย โปรดตรวจสอบโปรโมชันหน้างาน Motor Show
            อีกครั้ง
          </p>
        </div>
      </footer>

      <CarDetailModal
        car={activeCar}
        isShortlisted={activeCar ? shortlistIds.includes(activeCar.id) : false}
        isCompared={activeCar ? compareIds.includes(activeCar.id) : false}
        compareDisabled={compareIds.length >= 3}
        onClose={() => setActiveCar(null)}
        onToggleShortlist={toggleShortlist}
        onToggleCompare={toggleCompare}
      />

      <CompareDrawer
        selectedCars={comparedCars}
        isMatrixOpen={isCompareOpen}
        onOpenMatrix={() => setIsCompareOpen(true)}
        onCloseMatrix={() => setIsCompareOpen(false)}
        onRemoveCar={(carId) => toggleCompare(carId)}
        onClearAll={() => {
          setCompareIds([]);
          setIsCompareOpen(false);
        }}
      />

      <ShortlistModal
        isOpen={isShortlistOpen}
        cars={shortlistedCars}
        onClose={() => setIsShortlistOpen(false)}
        onRemove={toggleShortlist}
        onClearAll={() => setShortlistIds([])}
        onSelectCar={(car) => setActiveCar(car)}
      />
    </div>
  );
}
