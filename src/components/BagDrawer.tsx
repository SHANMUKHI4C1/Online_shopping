import React, { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Minus, Plus, X } from 'lucide-react';
import type { Product } from '../data/catalog';
import { ProductImage } from './ProductImage';

export interface BagItem {
  product: Product;
  qty: number;
}

interface BagDrawerProps {
  open: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onClearBag: () => void;
}

type DrawerStep = 'bag' | 'checkout' | 'confirmed';

export function BagDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onClearBag,
}: BagDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('bag');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [orderNumber, setOrderNumber] = useState('CW-1042');
  const [confirmedTotal, setConfirmedTotal] = useState(0);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (open && step === 'confirmed') {
      // Allow user to view receipt or return to bag cleanly when reopening later
    }
  }, [open, step]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  const shipping = subtotal >= 125 || subtotal === 0 ? 0 : 8;
  const total = subtotal + shipping;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomNum = 1040 + Math.floor(Math.random() * 890);
    setOrderNumber(`CW-${randomNum}`);
    setConfirmedTotal(total);
    onClearBag();
    setStep('confirmed');
  };

  const handleCloseDrawer = () => {
    if (step === 'confirmed') {
      setStep('bag');
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-light-inverse-surface/40"
      onClick={handleCloseDrawer}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="bag-drawer-title"
        className="h-full max-h-screen w-full max-w-md bg-light-surface-container-lowest text-light-on-surface border-l border-light-outline-variant p-6 shadow-xl flex flex-col justify-between gap-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Section */}
        <div className="flex flex-col gap-4 overflow-y-auto flex-1 pr-1">
          <header className="flex items-center justify-between pb-4 border-b border-light-outline-variant">
            <div className="flex items-center gap-2">
              {step === 'checkout' && (
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  aria-label="Back to bag"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
              <h2 id="bag-drawer-title" className="font-headline text-[24px] font-semibold text-light-on-surface">
                {step === 'bag' && 'Your Bag'}
                {step === 'checkout' && 'Checkout'}
                {step === 'confirmed' && 'Order Confirmed'}
              </h2>
            </div>
            <button
              type="button"
              onClick={handleCloseDrawer}
              aria-label="Close bag"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container cursor-pointer"
            >
              <X className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>
          </header>

          {step === 'bag' && (
            <>
              {items.length === 0 ? (
                <div className="py-8 flex flex-col gap-2">
                  <p className="font-body text-[14px] text-light-on-surface-variant">
                    Your bag is empty.
                  </p>
                  <p className="font-body text-[13px] text-light-on-surface-variant">
                    Add carry packs, desk trays, or sleeves from the catalog to get started.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {items.map(({ product, qty }) => (
                    <div
                      key={product.id}
                      className="flex items-center justify-between gap-3 rounded-xl bg-light-surface-container-low border border-light-outline-variant p-3"
                    >
                      <ProductImage
                        src={product.imageUrl}
                        alt={product.name}
                        title={product.name}
                        className="w-14 h-14 rounded-md object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-title text-[16px] font-semibold text-light-on-surface truncate">
                          {product.name}
                        </p>
                        <p className="font-mono text-[12px] text-light-on-surface-variant tabular-nums">
                          ${(product.price * qty).toFixed(2)}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, -1)}
                          aria-label={`Decrease ${product.name} quantity`}
                          className="w-7 h-7 rounded-full bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-center hover:border-light-primary transition-colors cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="font-mono text-[12px] w-5 text-center tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, 1)}
                          aria-label={`Increase ${product.name} quantity`}
                          className="w-7 h-7 rounded-full bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-center hover:border-light-primary transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {step === 'checkout' && (
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="flex flex-col gap-4">
              <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col gap-2">
                <div className="flex items-center justify-between text-[13px] font-body text-light-on-surface-variant">
                  <span>Items subtotal</span>
                  <span className="font-mono tabular-nums">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-[13px] font-body text-light-on-surface-variant">
                  <span>Portland Studio Shipping</span>
                  <span className="font-mono tabular-nums">
                    {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant font-title text-[15px] font-semibold text-light-on-surface">
                  <span>Total</span>
                  <span className="font-mono text-light-primary tabular-nums">${total.toFixed(2)}</span>
                </div>
              </div>

              <label className="flex flex-col gap-1">
                <span className="font-label text-[13px] font-semibold text-light-on-surface">
                  Full Name
                </span>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="rounded-lg bg-light-surface-container-low border border-light-outline-variant px-3.5 py-2.5 font-body text-[14px] text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-[13px] font-semibold text-light-on-surface">
                  Email for Dispatch Updates
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@example.com"
                  className="rounded-lg bg-light-surface-container-low border border-light-outline-variant px-3.5 py-2.5 font-body text-[14px] text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-[13px] font-semibold text-light-on-surface">
                  Shipping Address
                </span>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="742 NW Flanders St, Portland, OR"
                  className="rounded-lg bg-light-surface-container-low border border-light-outline-variant px-3.5 py-2.5 font-body text-[14px] text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-[13px] font-semibold text-light-on-surface">
                  Postal Code
                </span>
                <input
                  type="text"
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="97209"
                  className="rounded-lg bg-light-surface-container-low border border-light-outline-variant px-3.5 py-2.5 font-body text-[14px] text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </label>
            </form>
          )}

          {step === 'confirmed' && (
            <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-6 flex flex-col gap-4">
              <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-primary text-light-on-primary">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1">
                <p className="font-mono text-[12px] text-light-primary">
                  Order #{orderNumber} Confirmed
                </p>
                <h3 className="font-title text-[18px] font-bold text-light-on-surface">
                  Preparing shipment from Portland, Oregon
                </h3>
                <p className="font-body text-[14px] text-light-on-surface-variant mt-1">
                  Confirmation sent to {email || 'your email'}. Total charged:{' '}
                  <span className="font-mono text-light-on-surface tabular-nums">
                    ${confirmedTotal.toFixed(2)}
                  </span>
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer Action */}
        <footer className="pt-4 border-t border-light-outline-variant flex flex-col gap-4">
          {step === 'bag' && (
            <>
              <div className="flex items-center justify-between">
                <span className="font-title text-[16px] font-semibold text-light-on-surface">
                  Subtotal
                </span>
                <span className="font-mono text-[18px] font-bold text-light-primary tabular-nums">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <button
                type="button"
                disabled={items.length === 0}
                onClick={() => setStep('checkout')}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-label text-[14px] font-semibold hover:bg-light-primary-container disabled:opacity-45 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <span>Proceed to Checkout</span>
              </button>
            </>
          )}

          {step === 'checkout' && (
            <button
              type="submit"
              form="checkout-form"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-label text-[14px] font-semibold hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              <span>Place Order · ${total.toFixed(2)}</span>
            </button>
          )}

          {step === 'confirmed' && (
            <button
              type="button"
              onClick={handleCloseDrawer}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-label text-[14px] font-semibold hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              <span>Continue Exploring</span>
            </button>
          )}
        </footer>
      </div>
    </div>
  );
}
