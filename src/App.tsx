import { useEffect, useState } from 'react';
import { BagDrawer, type BagItem } from './components/BagDrawer';
import { ExploreView, type ExploreFilters, type PresetId } from './components/ExploreView';
import { Footer } from './components/Footer';
import { Header, type ActivePage } from './components/Header';
import { ProductModal } from './components/ProductModal';
import { StorefrontView } from './components/StorefrontView';
import { PRODUCTS, type DepartmentId, type Product } from './data/catalog';

const BAG_STORAGE_KEY = 'carryworks_bag_v1';

const DEFAULT_FILTERS: ExploreFilters = {
  query: '',
  departments: [],
  materials: [],
  priceRange: 'all',
  inStockOnly: false,
  sortMode: 'featured',
  activePreset: null,
};

function loadInitialBag(): BagItem[] {
  try {
    const raw = localStorage.getItem(BAG_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { id: string; qty: number }[];
      const hydrated = parsed
        .map((entry) => {
          const product = PRODUCTS.find((p) => p.id === entry.id);
          return product && entry.qty > 0 ? { product, qty: entry.qty } : null;
        })
        .filter((x): x is BagItem => x !== null);
      if (hydrated.length > 0 || parsed.length === 0) {
        return hydrated;
      }
    }
  } catch {
    // Fallback to initial Studio bag state
  }
  const initialProduct = PRODUCTS.find((p) => p.id === 'anodized-desk-tray') ?? PRODUCTS[1];
  return [{ product: initialProduct, qty: 1 }];
}

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('explore');
  const [filters, setFilters] = useState<ExploreFilters>(DEFAULT_FILTERS);
  const [bag, setBag] = useState<BagItem[]>(loadInitialBag);
  const [bagOpen, setBagOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    try {
      const serialized = bag.map((item) => ({ id: item.product.id, qty: item.qty }));
      localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(serialized));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [bag]);

  const bagCount = bag.reduce((sum, item) => sum + item.qty, 0);

  const handleAddToBag = (product: Product, qty = 1) => {
    setBag((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prev, { product, qty }];
    });
    setBagOpen(true);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((item) =>
          item.product.id === productId ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleClearBag = () => {
    setBag([]);
  };

  const handleResetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  const handleApplyPreset = (preset: Exclude<PresetId, null>) => {
    if (preset === 'commute') {
      setFilters({
        ...DEFAULT_FILTERS,
        departments: ['packs'],
        activePreset: 'commute',
      });
    } else if (preset === 'desk') {
      setFilters({
        ...DEFAULT_FILTERS,
        departments: ['desk', 'tech'],
        activePreset: 'desk',
      });
    } else if (preset === 'under-75') {
      setFilters({
        ...DEFAULT_FILTERS,
        priceRange: 'under-75',
        activePreset: 'under-75',
      });
    }
  };

  const handleNavigate = (page: ActivePage, sectionId?: string) => {
    setActivePage(page);
    if (sectionId) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleHeaderSearch = (query: string) => {
    setFilters((prev) => ({ ...prev, query }));
    if (activePage !== 'explore') {
      setActivePage('explore');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleExploreDepartment = (department?: DepartmentId) => {
    if (department) {
      setFilters({
        ...DEFAULT_FILTERS,
        departments: [department],
      });
    } else {
      setFilters(DEFAULT_FILTERS);
    }
    setActivePage('explore');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header
        activePage={activePage}
        onNavigate={handleNavigate}
        searchQuery={filters.query}
        onSearchSubmit={handleHeaderSearch}
        bagCount={bagCount}
        onOpenBag={() => setBagOpen(true)}
      />

      {activePage === 'explore' ? (
        <ExploreView
          filters={filters}
          onChangeFilters={setFilters}
          onResetFilters={handleResetFilters}
          onApplyPreset={handleApplyPreset}
          onAddToBag={(product) => handleAddToBag(product, 1)}
          onSelectProduct={setSelectedProduct}
          onGoStorefront={() => handleNavigate('storefront')}
        />
      ) : (
        <StorefrontView
          onExploreCatalog={handleExploreDepartment}
          onAddToBag={(product) => handleAddToBag(product, 1)}
          onSelectProduct={setSelectedProduct}
        />
      )}

      <Footer onNavigate={handleNavigate} />

      <BagDrawer
        open={bagOpen}
        items={bag}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onClearBag={handleClearBag}
      />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddToBag}
      />
    </div>
  );
}
