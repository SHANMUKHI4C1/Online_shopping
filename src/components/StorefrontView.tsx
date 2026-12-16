import { useState } from 'react';
import { ArrowRight, BookOpen, Plus, X } from 'lucide-react';
import {
  DEPARTMENTS,
  FIELD_GUIDES,
  PRODUCTS,
  type DepartmentId,
  type FieldGuide,
  type Product,
} from '../data/catalog';
import { ProductImage } from './ProductImage';

interface StorefrontViewProps {
  onExploreCatalog: (department?: DepartmentId) => void;
  onAddToBag: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export function StorefrontView({
  onExploreCatalog,
  onAddToBag,
  onSelectProduct,
}: StorefrontViewProps) {
  const [activeGuide, setActiveGuide] = useState<FieldGuide | null>(null);
  const newDrops = PRODUCTS.filter((p) => p.featuredDrop);
  const heroProduct = PRODUCTS[0];

  return (
    <main className="max-w-[1360px] w-full mx-auto px-4 md:px-6 py-8 md:py-12 flex flex-col gap-12 flex-1">
      {/* Storefront Hero Split */}
      <section className="rounded-xl bg-light-surface-container-low border border-light-outline-variant overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-6 p-7 md:p-10 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-4">
            <p className="font-mono text-[12px] font-medium text-light-primary">
              Portland Studio · Autumn Dispatch
            </p>
            <h1 className="font-headline text-[32px] md:text-[44px] leading-[1.12] tracking-[-0.5px] font-bold text-light-on-surface text-balance">
              Weatherproof carry and machined desk hardware.
            </h1>
            <p className="font-body text-[16px] leading-[24px] text-light-on-surface-variant max-w-xl">
              Designed in Portland using 18oz Martexin waxed canvas, CNC-milled 6061 aluminum,
              and 3mm German merino felt. Built to commute hard and sit quietly on your bench.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onExploreCatalog()}
              className="inline-flex items-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-label text-[14px] font-semibold hover:bg-light-primary-container transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Search &amp; Explore Catalog</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onSelectProduct(heroProduct)}
              className="inline-flex items-center gap-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface px-5 py-3 font-label text-[14px] font-semibold hover:bg-light-surface-container transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Inspect Field Rucksack 24L</span>
            </button>
          </div>
        </div>
        <div className="lg:col-span-6 bg-light-surface-container min-h-[260px] lg:min-h-[380px]">
          <ProductImage
            src={heroProduct.imageUrl}
            alt={heroProduct.imageAlt}
            title={heroProduct.name}
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Departments */}
      <section id="departments" className="scroll-mt-24 flex flex-col gap-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-headline text-[24px] md:text-[30px] font-bold text-light-on-surface">
              Departments
            </h2>
            <p className="font-body text-[14px] text-light-on-surface-variant mt-1">
              Jump directly into filtered studio collections by equipment type.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onExploreCatalog()}
            className="font-label text-[14px] font-semibold text-light-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            View all goods
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {DEPARTMENTS.map((dept) => (
            <button
              key={dept.id}
              type="button"
              onClick={() => onExploreCatalog(dept.id)}
              className="text-left rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col justify-between gap-4 hover:border-light-primary hover:bg-light-surface-container-low transition-colors cursor-pointer"
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-title text-[18px] font-bold text-light-on-surface">
                    {dept.name}
                  </h3>
                  <span className="font-mono text-[12px] text-light-primary tabular-nums">
                    {dept.count} items
                  </span>
                </div>
                <p className="font-body text-[14px] text-light-on-surface-variant">
                  {dept.description}
                </p>
              </div>
              <span className="font-mono text-[12px] text-light-on-surface-variant pt-2 border-t border-light-outline-variant">
                {dept.highlightMaterial}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* New Drops */}
      <section id="new-drops" className="scroll-mt-24 flex flex-col gap-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-headline text-[24px] md:text-[30px] font-bold text-light-on-surface">
              New Drops
            </h2>
            <p className="font-body text-[14px] text-light-on-surface-variant mt-1">
              Recent small-batch releases ready for immediate dispatch from Portland.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onExploreCatalog()}
            className="font-label text-[14px] font-semibold text-light-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            Explore catalog
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {newDrops.map((product) => (
            <article
              key={product.id}
              className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col justify-between gap-4 hover:border-light-primary transition-colors"
            >
              <div className="flex flex-col gap-4">
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="rounded-md bg-light-surface-container-low overflow-hidden text-left cursor-pointer"
                >
                  <ProductImage
                    src={product.imageUrl}
                    alt={product.imageAlt}
                    title={product.name}
                    className="w-full h-52 object-cover"
                  />
                </button>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-title text-[18px] font-bold text-light-on-surface">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="text-left hover:text-light-primary transition-colors cursor-pointer"
                      >
                        {product.name}
                      </button>
                    </h3>
                    <p className="font-body text-[14px] text-light-on-surface-variant">
                      {product.materialLabel}
                    </p>
                  </div>
                  <span className="font-mono text-[14px] font-medium text-light-on-surface tabular-nums shrink-0">
                    ${product.price.toFixed(2)}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 pt-2 border-t border-light-outline-variant">
                <span
                  className={`font-mono text-[12px] font-medium ${
                    product.stockStatus === 'low' ? 'text-light-tertiary' : 'text-light-primary'
                  }`}
                >
                  {product.stockLabel}
                </span>
                <button
                  type="button"
                  onClick={() => onAddToBag(product)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-light-primary text-light-on-primary px-4 py-2 font-label text-[12px] font-semibold hover:bg-light-primary-container transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add to Bag</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Field Notes / Guides */}
      <section id="field-notes" className="scroll-mt-24 flex flex-col gap-5">
        <div>
          <h2 className="font-headline text-[24px] md:text-[30px] font-bold text-light-on-surface">
            Field Notes &amp; Material Guides
          </h2>
          <p className="font-body text-[14px] text-light-on-surface-variant mt-1">
            Practical care notes and packing studies from the Portland workshop.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FIELD_GUIDES.map((guide) => (
            <article
              key={guide.id}
              className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-6 flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-2.5">
                <p className="font-mono text-[12px] text-light-primary">
                  {guide.category} · {guide.readTime}
                </p>
                <h3 className="font-title text-[18px] font-bold text-light-on-surface text-balance">
                  {guide.title}
                </h3>
                <p className="font-body text-[14px] text-light-on-surface-variant">
                  {guide.summary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveGuide(guide)}
                className="inline-flex items-center gap-2 font-label text-[14px] font-semibold text-light-primary hover:underline self-start cursor-pointer"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>Read guide</span>
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Field Guide Reader Modal */}
      {activeGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-light-inverse-surface/45 p-4"
          onClick={() => setActiveGuide(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="guide-modal-title"
            className="w-full max-w-xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-6 md:p-8 shadow-xl flex flex-col gap-5 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-light-outline-variant">
              <div>
                <p className="font-mono text-[12px] text-light-primary">
                  {activeGuide.category} · {activeGuide.readTime}
                </p>
                <h3
                  id="guide-modal-title"
                  className="font-headline text-[24px] font-bold text-light-on-surface mt-1 text-balance"
                >
                  {activeGuide.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveGuide(null)}
                aria-label="Close guide"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <p className="font-body text-[15px] text-light-on-surface-variant">
              {activeGuide.summary}
            </p>
            <div className="flex flex-col gap-4">
              {activeGuide.sections.map((sec) => (
                <div key={sec.heading} className="flex flex-col gap-1.5">
                  <h4 className="font-title text-[16px] font-semibold text-light-on-surface">
                    {sec.heading}
                  </h4>
                  <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
                    {sec.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
