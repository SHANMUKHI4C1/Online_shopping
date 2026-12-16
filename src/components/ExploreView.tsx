import React, { useState } from 'react';
import {
  ArrowLeft,
  Bike,
  Compass,
  FilterX,
  Plus,
  Search,
  SlidersHorizontal,
  Tag,
  X,
} from 'lucide-react';
import {
  DEPARTMENTS,
  MATERIALS_FILTER,
  PRICE_RANGES,
  PRODUCTS,
  type DepartmentId,
  type MaterialId,
  type PriceRangeId,
  type Product,
  type SortMode,
} from '../data/catalog';
import { ProductImage } from './ProductImage';

export type PresetId = 'commute' | 'desk' | 'under-75' | null;

export interface ExploreFilters {
  query: string;
  departments: DepartmentId[];
  materials: MaterialId[];
  priceRange: PriceRangeId;
  inStockOnly: boolean;
  sortMode: SortMode;
  activePreset: PresetId;
}

interface ExploreViewProps {
  filters: ExploreFilters;
  onChangeFilters: React.Dispatch<React.SetStateAction<ExploreFilters>>;
  onResetFilters: () => void;
  onApplyPreset: (preset: Exclude<PresetId, null>) => void;
  onAddToBag: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  onGoStorefront: () => void;
}

export function ExploreView({
  filters,
  onChangeFilters,
  onResetFilters,
  onApplyPreset,
  onAddToBag,
  onSelectProduct,
  onGoStorefront,
}: ExploreViewProps) {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const toggleDepartment = (dept: DepartmentId) => {
    onChangeFilters((prev) => {
      const exists = prev.departments.includes(dept);
      return {
        ...prev,
        activePreset: null,
        departments: exists
          ? prev.departments.filter((d) => d !== dept)
          : [...prev.departments, dept],
      };
    });
  };

  const toggleMaterial = (mat: MaterialId) => {
    onChangeFilters((prev) => {
      const exists = prev.materials.includes(mat);
      return {
        ...prev,
        activePreset: null,
        materials: exists
          ? prev.materials.filter((m) => m !== mat)
          : [...prev.materials, mat],
      };
    });
  };

  const filteredProducts = PRODUCTS.filter((product) => {
    const q = filters.query.trim().toLowerCase();
    const matchQuery =
      !q ||
      product.keywords.toLowerCase().includes(q) ||
      product.name.toLowerCase().includes(q) ||
      product.materialLabel.toLowerCase().includes(q) ||
      product.departmentLabel.toLowerCase().includes(q);

    const matchDept =
      filters.departments.length === 0 || filters.departments.includes(product.department);

    const matchMat =
      filters.materials.length === 0 || filters.materials.includes(product.material);

    const matchStock = !filters.inStockOnly || product.stockStatus === 'in';

    let matchPrice = true;
    if (filters.priceRange === 'under-75') matchPrice = product.price < 75;
    else if (filters.priceRange === '75-125') matchPrice = product.price >= 75 && product.price <= 125;
    else if (filters.priceRange === 'over-125') matchPrice = product.price > 125;

    return matchQuery && matchDept && matchMat && matchStock && matchPrice;
  }).sort((a, b) => {
    if (filters.sortMode === 'price-asc') return a.price - b.price;
    if (filters.sortMode === 'price-desc') return b.price - a.price;
    return 0;
  });

  const activeFilterCount =
    filters.departments.length +
    filters.materials.length +
    (filters.priceRange !== 'all' ? 1 : 0) +
    (filters.inStockOnly ? 1 : 0) +
    (filters.query.trim() ? 1 : 0);

  return (
    <div className="max-w-[1360px] w-full mx-auto px-4 md:px-6 py-6 md:py-8 grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8 items-start flex-1">
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden flex items-center justify-between">
        <button
          type="button"
          onClick={() => setMobileFiltersOpen((v) => !v)}
          className="inline-flex items-center gap-2 rounded-full bg-light-surface-container-low border border-light-outline-variant px-4 py-2 font-label text-[14px] font-semibold text-light-on-surface hover:bg-light-surface-container cursor-pointer"
        >
          <SlidersHorizontal className="w-4 h-4 text-light-primary" aria-hidden="true" />
          <span>{mobileFiltersOpen ? 'Hide Filters' : 'Filters'}</span>
          {activeFilterCount > 0 && (
            <span className="font-mono text-[12px] text-light-primary tabular-nums">
              ({activeFilterCount})
            </span>
          )}
        </button>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={onResetFilters}
            className="font-label text-[12px] font-semibold text-light-primary hover:underline cursor-pointer"
          >
            Reset all
          </button>
        )}
      </div>

      {/* Left-Hand Faceted Filter Rail */}
      <aside
        aria-label="Catalog Filters"
        className={`${
          mobileFiltersOpen ? 'flex' : 'hidden'
        } lg:flex rounded-xl bg-light-surface-container-low border border-light-outline-variant p-5 flex-col gap-6 lg:sticky lg:top-24`}
      >
        <div className="flex items-center justify-between pb-2 border-b border-light-outline-variant">
          <h2 className="font-title text-[16px] font-semibold text-light-on-surface">Filters</h2>
          <button
            type="button"
            onClick={onResetFilters}
            className="font-label text-[12px] font-semibold text-light-primary hover:underline cursor-pointer"
          >
            Reset all
          </button>
        </div>

        {/* Department Facet */}
        <fieldset className="flex flex-col gap-2.5">
          <legend className="font-label text-[14px] font-semibold text-light-on-surface mb-1">
            Department
          </legend>
          {DEPARTMENTS.map((dept) => {
            const checked = filters.departments.includes(dept.id);
            return (
              <label
                key={dept.id}
                className="flex items-center justify-between gap-2 cursor-pointer group"
              >
                <span className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleDepartment(dept.id)}
                    className="w-4 h-4 rounded-sm accent-light-primary border-light-outline-variant focus:ring-light-primary cursor-pointer"
                  />
                  <span className="font-body text-[14px] text-light-on-surface group-hover:text-light-primary transition-colors">
                    {dept.name}
                  </span>
                </span>
                <span className="font-mono text-[12px] text-light-on-surface-variant tabular-nums">
                  {dept.count}
                </span>
              </label>
            );
          })}
        </fieldset>

        {/* Material Facet */}
        <fieldset className="flex flex-col gap-2.5 pt-3 border-t border-light-outline-variant">
          <legend className="font-label text-[14px] font-semibold text-light-on-surface mb-1">
            Material
          </legend>
          {MATERIALS_FILTER.map((mat) => {
            const checked = filters.materials.includes(mat.id);
            return (
              <label key={mat.id} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleMaterial(mat.id)}
                  className="w-4 h-4 rounded-sm accent-light-primary border-light-outline-variant focus:ring-light-primary cursor-pointer"
                />
                <span className="font-body text-[14px] text-light-on-surface group-hover:text-light-primary transition-colors">
                  {mat.label}
                </span>
              </label>
            );
          })}
        </fieldset>

        {/* Price Range Facet */}
        <fieldset className="flex flex-col gap-2.5 pt-3 border-t border-light-outline-variant">
          <legend className="font-label text-[14px] font-semibold text-light-on-surface mb-1">
            Price Range
          </legend>
          {PRICE_RANGES.map((range) => {
            const checked = filters.priceRange === range.id;
            return (
              <label key={range.id} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="radio"
                  name="price-range"
                  value={range.id}
                  checked={checked}
                  onChange={() =>
                    onChangeFilters((prev) => ({
                      ...prev,
                      activePreset: null,
                      priceRange: range.id,
                    }))
                  }
                  className="w-4 h-4 accent-light-primary border-light-outline-variant focus:ring-light-primary cursor-pointer"
                />
                <span className="font-body text-[14px] text-light-on-surface group-hover:text-light-primary transition-colors">
                  {range.label}
                </span>
              </label>
            );
          })}
        </fieldset>

        {/* Availability */}
        <div className="pt-3 border-t border-light-outline-variant">
          <label className="flex items-center justify-between gap-2 cursor-pointer">
            <span className="font-label text-[14px] font-semibold text-light-on-surface">
              Ready to ship
            </span>
            <input
              type="checkbox"
              checked={filters.inStockOnly}
              onChange={(e) =>
                onChangeFilters((prev) => ({ ...prev, inStockOnly: e.target.checked }))
              }
              className="w-4 h-4 rounded-sm accent-light-primary border-light-outline-variant focus:ring-light-primary cursor-pointer"
            />
          </label>
        </div>
      </aside>

      {/* Right Explore & Search Results Column */}
      <main className="flex flex-col gap-8 min-w-0">
        {/* Search & Explore Header */}
        <section className="flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="font-headline text-[28px] md:text-[36px] leading-[1.16] tracking-[-0.4px] font-bold text-light-on-surface text-balance">
                Search &amp; Explore
              </h1>
              <p className="font-body text-[14px] text-light-on-surface-variant mt-1">
                Filter by material, price, or department—or explore curated studio setups.
              </p>
            </div>
            <button
              type="button"
              onClick={onGoStorefront}
              className="inline-flex items-center gap-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface px-4 py-2 font-label text-[14px] font-semibold hover:bg-light-surface-container transition-colors self-start whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Storefront</span>
            </button>
          </div>

          {/* Primary Search Input + Sort Control */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4">
            <form
              onSubmit={(e) => e.preventDefault()}
              role="search"
              className="flex-1 flex items-center rounded-full bg-light-surface-container-lowest border border-light-outline-variant pl-5 pr-2 py-2 focus-within:border-light-primary transition-colors duration-150"
            >
              <Search
                className="w-[18px] h-[18px] text-light-on-surface-variant mr-3 shrink-0"
                aria-hidden="true"
              />
              <input
                type="search"
                value={filters.query}
                onChange={(e) =>
                  onChangeFilters((prev) => ({ ...prev, query: e.target.value }))
                }
                aria-label="Search products by name, material, or collection"
                placeholder="Search waxed canvas, aluminum, 24L, merino..."
                className="w-full bg-transparent border-none focus:outline-none font-body text-[16px] text-light-on-surface placeholder:text-light-on-surface-variant"
              />
              {filters.query && (
                <button
                  type="button"
                  onClick={() => onChangeFilters((prev) => ({ ...prev, query: '' }))}
                  aria-label="Clear search text"
                  className="p-1.5 mr-1 text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-5 py-2 font-label text-[14px] font-semibold hover:bg-light-primary-container transition-colors shrink-0 whitespace-nowrap cursor-pointer"
              >
                Search
              </button>
            </form>

            <div className="flex items-center gap-2 shrink-0">
              <label
                htmlFor="sort-select"
                className="font-label text-[14px] font-semibold text-light-on-surface-variant whitespace-nowrap"
              >
                Sort:
              </label>
              <select
                id="sort-select"
                value={filters.sortMode}
                onChange={(e) =>
                  onChangeFilters((prev) => ({
                    ...prev,
                    sortMode: e.target.value as SortMode,
                  }))
                }
                className="rounded-full bg-light-surface-container-lowest border border-light-outline-variant px-4 py-2.5 font-label text-[14px] font-semibold text-light-on-surface focus:border-light-primary focus:outline-none cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Quick Explore Controls + Result Count */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-label text-[12px] font-semibold text-light-on-surface-variant">
                Quick Explore:
              </span>
              <button
                type="button"
                onClick={() => onApplyPreset('commute')}
                className={`rounded-full border px-3.5 py-1.5 font-label text-[12px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filters.activePreset === 'commute'
                    ? 'bg-light-secondary-container border-light-primary text-light-on-surface'
                    : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface hover:bg-light-secondary-container'
                }`}
              >
                Daily Commute
              </button>
              <button
                type="button"
                onClick={() => onApplyPreset('desk')}
                className={`rounded-full border px-3.5 py-1.5 font-label text-[12px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filters.activePreset === 'desk'
                    ? 'bg-light-secondary-container border-light-primary text-light-on-surface'
                    : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface hover:bg-light-secondary-container'
                }`}
              >
                Desk Setup
              </button>
              <button
                type="button"
                onClick={() => onApplyPreset('under-75')}
                className={`rounded-full border px-3.5 py-1.5 font-label text-[12px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filters.activePreset === 'under-75'
                    ? 'bg-light-secondary-container border-light-primary text-light-on-surface'
                    : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface hover:bg-light-secondary-container'
                }`}
              >
                Gifts Under $75
              </button>
              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="inline-flex items-center gap-1 font-label text-[12px] font-semibold text-light-primary hover:underline px-2 py-1 whitespace-nowrap cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                  Clear filters
                </button>
              )}
            </div>
            <span className="font-mono text-[14px] font-medium text-light-on-surface-variant tabular-nums">
              Showing {filteredProducts.length} of {PRODUCTS.length} goods
            </span>
          </div>
        </section>

        {/* Explore Collections Strip */}
        <section aria-label="Curated Collections" className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            type="button"
            onClick={() => onApplyPreset('commute')}
            className={`text-left rounded-xl border p-4 flex items-center gap-3.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer ${
              filters.activePreset === 'commute'
                ? 'bg-light-secondary-container border-light-primary'
                : 'bg-light-surface-container-low border-light-outline-variant hover:bg-light-secondary-container'
            }`}
          >
            <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-primary text-light-on-primary shrink-0">
              <Bike className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h3 className="font-title text-[16px] font-semibold text-light-on-surface">
                Field Commute
              </h3>
              <p className="font-body text-[14px] text-light-on-surface-variant">
                Weatherproof packs &amp; slings
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onApplyPreset('desk')}
            className={`text-left rounded-xl border p-4 flex items-center gap-3.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer ${
              filters.activePreset === 'desk'
                ? 'bg-light-secondary-container border-light-primary'
                : 'bg-light-surface-container-low border-light-outline-variant hover:bg-light-secondary-container'
            }`}
          >
            <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-primary text-light-on-primary shrink-0">
              <Compass className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h3 className="font-title text-[16px] font-semibold text-light-on-surface">
                Studio Desk
              </h3>
              <p className="font-body text-[14px] text-light-on-surface-variant">
                Trays, pouches &amp; sleeves
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onApplyPreset('under-75')}
            className={`text-left rounded-xl border p-4 flex items-center gap-3.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer ${
              filters.activePreset === 'under-75'
                ? 'bg-light-secondary-container border-light-primary'
                : 'bg-light-surface-container-low border-light-outline-variant hover:bg-light-secondary-container'
            }`}
          >
            <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-tertiary-container text-light-on-tertiary-container shrink-0">
              <Tag className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h3 className="font-title text-[16px] font-semibold text-light-on-surface">
                Under $75
              </h3>
              <p className="font-body text-[14px] text-light-on-surface-variant">
                Everyday carry essentials
              </p>
            </div>
          </button>
        </section>

        {/* Filtered Product Grid */}
        <section aria-label="Search Results">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch">
              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="h-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col justify-between gap-4 transition-all duration-150 hover:border-light-primary hover:-translate-y-0.5 hover:shadow-sm"
                >
                  <div className="flex flex-col gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="rounded-md bg-light-surface-container-low overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer group"
                    >
                      <ProductImage
                        src={product.imageUrl}
                        alt={product.imageAlt}
                        title={product.name}
                        className="w-full h-48 object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                      />
                    </button>
                    <header className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="text-left hover:text-light-primary transition-colors cursor-pointer"
                        >
                          <h3 className="font-title text-[18px] leading-[24px] font-bold text-light-on-surface text-balance">
                            {product.name}
                          </h3>
                        </button>
                        <p className="font-body text-[14px] text-light-on-surface-variant">
                          {product.materialLabel}
                        </p>
                      </div>
                      <span className="font-mono text-[14px] font-medium text-light-on-surface tabular-nums shrink-0">
                        ${product.price.toFixed(2)}
                      </span>
                    </header>
                  </div>

                  <footer className="flex items-center justify-between gap-3 pt-2 border-t border-light-outline-variant">
                    <span
                      className={`font-mono text-[12px] font-medium ${
                        product.stockStatus === 'low'
                          ? 'text-light-tertiary'
                          : 'text-light-primary'
                      }`}
                    >
                      {product.stockLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => onAddToBag(product)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-light-primary text-light-on-primary px-4 py-2 font-label text-[12px] font-semibold hover:bg-light-primary-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Add to Bag</span>
                    </button>
                  </footer>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-8 text-center flex flex-col items-center gap-3">
              <FilterX
                className="w-9 h-9 text-light-on-surface-variant"
                aria-hidden="true"
              />
              <p className="font-title text-[18px] font-bold text-light-on-surface">
                No items match those filters
              </p>
              <p className="font-body text-[14px] text-light-on-surface-variant max-w-md">
                Try clearing a material or price filter to see more CARRYWORKS goods.
              </p>
              <button
                type="button"
                onClick={onResetFilters}
                className="rounded-full bg-light-primary text-light-on-primary px-5 py-2 font-label text-[14px] font-semibold hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
