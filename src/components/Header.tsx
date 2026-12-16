import React, { useState, useEffect } from 'react';
import { Luggage, Search, ShoppingBag } from 'lucide-react';

export type ActivePage = 'explore' | 'storefront';

interface HeaderProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage, sectionId?: string) => void;
  searchQuery: string;
  onSearchSubmit: (query: string) => void;
  bagCount: number;
  onOpenBag: () => void;
}

export function Header({
  activePage,
  onNavigate,
  searchQuery,
  onSearchSubmit,
  bagCount,
  onOpenBag,
}: HeaderProps) {
  const [inputValue, setInputValue] = useState(searchQuery);

  useEffect(() => {
    setInputValue(searchQuery);
  }, [searchQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit(inputValue);
  };

  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest/95 backdrop-blur-sm border-b border-light-outline-variant shadow-sm">
      <div className="max-w-[1360px] mx-auto px-4 md:px-6 py-3 flex items-center justify-between gap-4 md:gap-8">
        {/* Brand Mark */}
        <button
          type="button"
          onClick={() => onNavigate('explore')}
          className="inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-full pr-2 shrink-0 cursor-pointer"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-primary text-light-on-primary shrink-0">
            <Luggage className="w-[18px] h-[18px]" aria-hidden="true" />
          </span>
          <span className="font-headline text-[18px] leading-[24px] font-bold tracking-tight text-light-on-surface whitespace-nowrap shrink-0">
            CARRYWORKS
          </span>
        </button>

        {/* Clear Section Navigation */}
        <nav aria-label="Storefront sections" className="hidden md:flex items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate('storefront', 'departments')}
            className={`px-3.5 py-1.5 rounded-full font-label text-[14px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              activePage === 'storefront'
                ? 'text-light-primary bg-light-surface-container-low'
                : 'text-light-on-surface hover:bg-light-surface-container-low'
            }`}
          >
            Departments
          </button>
          <button
            type="button"
            onClick={() => onNavigate('storefront', 'new-drops')}
            className="px-3.5 py-1.5 rounded-full font-label text-[14px] font-semibold text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            New Drops
          </button>
          <button
            type="button"
            onClick={() => onNavigate('explore')}
            className={`px-3.5 py-1.5 rounded-full font-label text-[14px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              activePage === 'explore'
                ? 'text-light-primary bg-light-secondary-container/70'
                : 'text-light-on-surface hover:bg-light-surface-container-low'
            }`}
          >
            Catalog
          </button>
          <button
            type="button"
            onClick={() => onNavigate('storefront', 'field-notes')}
            className="px-3.5 py-1.5 rounded-full font-label text-[14px] font-semibold text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Guides
          </button>
        </nav>

        {/* Search + Live Bag */}
        <div className="flex items-center gap-2 sm:gap-3 flex-1 md:flex-initial justify-end">
          <form
            onSubmit={handleSubmit}
            role="search"
            className="hidden sm:flex items-center w-full max-w-xs rounded-full bg-light-surface-container-low border border-light-outline-variant pl-4 pr-1.5 py-1 focus-within:border-light-primary focus-within:bg-light-surface-container-lowest transition-colors duration-150"
          >
            <input
              type="search"
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                if (activePage === 'explore') {
                  onSearchSubmit(e.target.value);
                }
              }}
              aria-label="Search CARRYWORKS catalog"
              placeholder="Search packs, trays, sleeves..."
              className="w-full bg-transparent border-none focus:outline-none font-body text-[14px] text-light-on-surface placeholder:text-light-on-surface-variant py-1"
            />
            <button
              type="submit"
              aria-label="Submit search"
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-primary text-light-on-primary shrink-0 transition-colors duration-150 hover:bg-light-primary-container cursor-pointer"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>

          <button
            type="button"
            onClick={onOpenBag}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-4 py-2 font-label text-[14px] font-semibold transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary shrink-0 whitespace-nowrap cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span className="tabular-nums">Bag ({bagCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
}
