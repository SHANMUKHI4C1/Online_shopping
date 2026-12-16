import { useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import type { Product } from '../data/catalog';
import { ProductImage } from './ProductImage';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (product: Product, qty: number) => void;
}

export function ProductModal({ product, onClose, onAddToBag }: ProductModalProps) {
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-light-inverse-surface/45 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        className="w-full max-w-3xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden shadow-xl grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="md:col-span-6 bg-light-surface-container-low min-h-[260px]">
          <ProductImage
            src={product.imageUrl}
            alt={product.imageAlt}
            title={product.name}
            className="w-full h-full object-cover min-h-[260px]"
          />
        </div>

        <div className="md:col-span-6 p-6 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[12px] text-light-on-surface-variant">
                  {product.departmentLabel} · {product.materialLabel}
                </p>
                <h2
                  id="product-modal-title"
                  className="font-headline text-[24px] font-bold text-light-on-surface mt-1 text-balance"
                >
                  {product.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close product details"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container shrink-0 cursor-pointer"
              >
                <X className="w-[18px] h-[18px]" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center justify-between pb-3 border-b border-light-outline-variant">
              <span className="font-mono text-[18px] font-bold text-light-on-surface tabular-nums">
                ${product.price.toFixed(2)}
              </span>
              <span
                className={`font-mono text-[12px] font-medium ${
                  product.stockStatus === 'low' ? 'text-light-tertiary' : 'text-light-primary'
                }`}
              >
                {product.stockLabel}
              </span>
            </div>

            <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
              {product.description}
            </p>

            <dl className="grid grid-cols-2 gap-3 pt-2 text-[13px]">
              <div>
                <dt className="font-label font-semibold text-light-on-surface">Dimensions</dt>
                <dd className="font-mono text-[12px] text-light-on-surface-variant tabular-nums">
                  {product.dimensions}
                </dd>
              </div>
              <div>
                <dt className="font-label font-semibold text-light-on-surface">Weight</dt>
                <dd className="font-mono text-[12px] text-light-on-surface-variant tabular-nums">
                  {product.weight}
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="font-label font-semibold text-light-on-surface">Origin &amp; Care</dt>
                <dd className="font-body text-[13px] text-light-on-surface-variant">
                  {product.origin} — {product.careNote}
                </dd>
              </div>
            </dl>
          </div>

          <div className="pt-4 border-t border-light-outline-variant flex items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-light-surface-container-low border border-light-outline-variant px-3 py-1.5">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-light-surface-container cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <span className="font-mono text-[13px] w-5 text-center tabular-nums">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
                className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-light-surface-container cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onAddToBag(product, qty);
                onClose();
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-5 py-2.5 font-label text-[14px] font-semibold hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Add to Bag · ${(product.price * qty).toFixed(2)}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
