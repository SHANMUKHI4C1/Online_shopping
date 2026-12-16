import type { ActivePage } from './Header';

interface FooterProps {
  onNavigate: (page: ActivePage, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-light-outline-variant bg-light-surface-container-low mt-8">
      <div className="max-w-[1360px] mx-auto px-4 md:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-body text-[14px] text-light-on-surface-variant">
          CARRYWORKS Studio · Portland, Oregon
        </p>
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => onNavigate('storefront', 'departments')}
            className="font-label text-[12px] font-semibold text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap cursor-pointer"
          >
            Departments
          </button>
          <button
            type="button"
            onClick={() => onNavigate('storefront', 'new-drops')}
            className="font-label text-[12px] font-semibold text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap cursor-pointer"
          >
            New Drops
          </button>
          <button
            type="button"
            onClick={() => onNavigate('explore')}
            className="font-label text-[12px] font-semibold text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap cursor-pointer"
          >
            Catalog
          </button>
          <button
            type="button"
            onClick={() => onNavigate('storefront', 'field-notes')}
            className="font-label text-[12px] font-semibold text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap cursor-pointer"
          >
            Guides
          </button>
        </div>
      </div>
    </footer>
  );
}
