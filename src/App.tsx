import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  User,
  X,
} from 'lucide-react';
import {
  FeaturedEventsSection,
  WATERS_PRODUCTS,
  type ProductSlide,
} from './components/FeaturedEventsSection';
import { Navbar } from './components/Navbar';
import type { Odoo20ModalMode } from './components/Odoo20HeaderModal';
import { OverviewHeroSection } from './components/OverviewHeroSection';

interface CartEntry {
  product: ProductSlide;
  quantity: number;
}

type PaymentMethod = 'cod' | 'installment';

export default function App() {
  const [activeModelIdx, setActiveModelIdx] = useState(0);
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'details' | 'confirmed'>(
    'cart'
  );
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [checkoutError, setCheckoutError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderNo: string;
    total: number;
    method: PaymentMethod;
    recipient: string;
    address: string;
  } | null>(null);

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [accountOpen, setAccountOpen] = useState(false);
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [memberName, setMemberName] = useState('');
  const [accountInputName, setAccountInputName] = useState('');
  const [accountInputEmail, setAccountInputEmail] = useState('');
  const [accountError, setAccountError] = useState('');
  const [headerModalMode, setHeaderModalMode] = useState<Odoo20ModalMode>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCartOpen(false);
        setSearchOpen(false);
        setAccountOpen(false);
        setHeaderModalMode(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const bagCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () =>
      cart.reduce(
        (sum, item) => sum + item.product.pricePhp * item.quantity,
        0
      ),
    [cart]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return WATERS_PRODUCTS;
    return WATERS_PRODUCTS.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.sub.toLowerCase().includes(q) ||
        item.spec.toLowerCase().includes(q) ||
        item.priceLabel.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const handleAddToCart = (product: ProductSlide) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setCheckoutStep('cart');
    setCartOpen(true);
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.product.id === id ? { ...i, quantity: i.quantity + delta } : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setCheckoutError('Please enter your full name.');
      return;
    }
    if (!customerPhone.trim()) {
      setCheckoutError('Please enter your mobile number.');
      return;
    }
    if (!customerAddress.trim()) {
      setCheckoutError('Please enter your delivery address.');
      return;
    }
    setCheckoutError('');
    setConfirmedOrder({
      orderNo: `WPH-2026-${Math.floor(1000 + Math.random() * 8999)}`,
      total: subtotal,
      method: paymentMethod,
      recipient: customerName.trim(),
      address: customerAddress.trim(),
    });
    setCart([]);
    setCheckoutStep('confirmed');
  };

  const handleAccountSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!accountInputName.trim()) {
      setAccountError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(accountInputEmail.trim())) {
      setAccountError('Please enter a valid email address.');
      return;
    }
    setAccountError('');
    setMemberName(accountInputName.trim());
    setCustomerName(accountInputName.trim());
    setIsSignedIn(true);
    setAccountOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F7FAFF] text-slate-900">
      <Navbar
        onSelectCategory={() => {}}
        onOpenAccount={() => setAccountOpen(true)}
        onOpenCart={() => {
          setCheckoutStep('cart');
          setCartOpen(true);
        }}
        onOpenPrivacy={() => {}}
        onOpenSearch={() => {
          setSearchQuery('');
          setSearchOpen(true);
        }}
        bagCount={bagCount}
        isSignedIn={isSignedIn}
        memberName={memberName}
        modalMode={headerModalMode}
        onModalModeChange={setHeaderModalMode}
      />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <OverviewHeroSection
          onApplyInstallment={() => setHeaderModalMode('credit')}
          onExploreModels={() => {
            setActiveModelIdx(0);
            document
              .getElementById('hero-3d-showcase-section')
              ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
        />
        <FeaturedEventsSection
          onAddToCart={handleAddToCart}
          activeIndex={activeModelIdx}
          onActiveIndexChange={setActiveModelIdx}
        />
      </main>

      {/* Catalog Search Modal */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search Waters lineup"
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/50 p-4 pt-20 backdrop-blur-sm"
        >
          <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-3.5">
              <Search className="h-4.5 w-4.5 shrink-0 text-[#0F5DBB]" />
              <input
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search BMP 1000 Noah+, 1100 Noah, 2000 Noah+, 1100S / 1100A H/C..."
                className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-96 divide-y divide-slate-100 overflow-y-auto p-2">
              {filteredProducts.length === 0 ? (
                <p className="px-4 py-8 text-center text-sm text-slate-500">
                  No Waters models matched &ldquo;{searchQuery}&rdquo;.
                </p>
              ) : (
                filteredProducts.map((item) => {
                  const idx = WATERS_PRODUCTS.findIndex((p) => p.id === item.id);
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-xl px-3.5 py-3 transition hover:bg-sky-50/70"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          if (idx >= 0) setActiveModelIdx(idx);
                          setSearchOpen(false);
                          document
                            .getElementById('hero-3d-showcase-section')
                            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }}
                        className="flex min-w-0 flex-1 items-center gap-3.5 text-left cursor-pointer"
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#F4F8FF] p-1">
                          <img
                            src={item.image}
                            alt={item.title}
                            referrerPolicy="no-referrer"
                            className="h-full w-auto object-contain"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-slate-900">
                            {item.title}
                          </p>
                          <p className="truncate text-xs text-slate-500">
                            {item.sub} · {item.priceLabel}
                          </p>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          handleAddToCart(item);
                        }}
                        className="inline-flex h-9 shrink-0 items-center gap-1 rounded-lg bg-[#0F5DBB] px-3 text-xs font-semibold text-white hover:bg-[#0B4B98] cursor-pointer"
                      >
                        <span>Add</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* Customer Account Modal */}
      {accountOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Customer account"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="grid h-9 w-9 place-items-center rounded-xl bg-sky-50 text-[#0F5DBB]">
                  <User className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    {isSignedIn ? `Welcome, ${memberName}` : 'Customer Sign In'}
                  </h2>
                  <p className="text-xs text-slate-500">
                    Waters Philippines member portal
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setAccountOpen(false)}
                aria-label="Close account dialog"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {isSignedIn ? (
              <div className="mt-5 space-y-4">
                <div className="rounded-xl border border-slate-200 bg-[#F8FBFF] p-4 text-sm">
                  <p className="font-semibold text-slate-900">{memberName}</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {accountInputEmail || 'Member verified for faster checkout'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsSignedIn(false);
                    setMemberName('');
                    setAccountOpen(false);
                  }}
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <form onSubmit={handleAccountSubmit} className="mt-5 space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={accountInputName}
                    onChange={(e) => setAccountInputName(e.target.value)}
                    placeholder="e.g. Maria Santos"
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0F5DBB] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={accountInputEmail}
                    onChange={(e) => setAccountInputEmail(e.target.value)}
                    placeholder="maria@example.com"
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0F5DBB] focus:outline-none"
                  />
                </div>
                {accountError && (
                  <p className="text-xs font-medium text-rose-600">
                    {accountError}
                  </p>
                )}
                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#0F5DBB] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0B4B98] cursor-pointer"
                >
                  Continue as Member
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Slide-over E-Commerce Cart & Checkout Drawer */}
      {cartOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart"
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-sm"
        >
          <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-[#0F5DBB]" />
                <h2 className="text-lg font-bold text-slate-900">
                  {checkoutStep === 'details'
                    ? 'Delivery & Payment'
                    : checkoutStep === 'confirmed'
                      ? 'Order Confirmation'
                      : `Your Cart (${bagCount})`}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {checkoutStep === 'confirmed' && confirmedOrder ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="grid h-14 w-14 place-items-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <p className="mt-4 text-xs font-semibold tracking-wide text-emerald-700">
                    Order #{confirmedOrder.orderNo} Confirmed — Preparing Shipment
                  </p>
                  <h3 className="mt-1.5 text-xl font-bold text-slate-900">
                    Thank you, {confirmedOrder.recipient}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    Our Waters Philippines delivery team will reach out shortly to confirm dispatch to{' '}
                    <span className="font-medium text-slate-800">
                      {confirmedOrder.address}
                    </span>
                    .
                  </p>
                  <div className="mt-6 w-full divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-[#F8FBFF] px-4 text-left text-sm">
                    <div className="flex items-center justify-between py-3">
                      <span className="text-slate-500">Payment</span>
                      <span className="font-semibold text-slate-900">
                        {confirmedOrder.method === 'cod'
                          ? 'Cash on Delivery (COD)'
                          : 'Monthly Installment'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-3">
                      <span className="text-slate-500">Total</span>
                      <span className="tabular-nums font-bold text-[#0F5DBB]">
                        ₱{confirmedOrder.total.toLocaleString('en-PH')}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setCartOpen(false);
                      setCheckoutStep('cart');
                    }}
                    className="mt-6 w-full rounded-xl bg-[#0F5DBB] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0B4B98] cursor-pointer"
                  >
                    Continue Browsing
                  </button>
                </div>
              ) : checkoutStep === 'details' ? (
                <form
                  id="checkout-form"
                  onSubmit={handlePlaceOrder}
                  className="space-y-4"
                >
                  <div>
                    <p className="text-xs font-semibold text-slate-700">
                      Payment Option
                    </p>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('cod')}
                        className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition cursor-pointer ${
                          paymentMethod === 'cod'
                            ? 'border-[#0F5DBB] bg-sky-50 text-[#0F5DBB]'
                            : 'border-slate-200 text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        Cash on Delivery
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('installment')}
                        className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition cursor-pointer ${
                          paymentMethod === 'installment'
                            ? 'border-[#0F5DBB] bg-sky-50 text-[#0F5DBB]'
                            : 'border-slate-200 text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        Monthly Installment
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Juan Dela Cruz"
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0F5DBB] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="0917 000 0000"
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0F5DBB] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Delivery Address &amp; Postal Code
                    </label>
                    <textarea
                      rows={3}
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      placeholder="House/Unit No., Street, Barangay, City"
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0F5DBB] focus:outline-none"
                    />
                  </div>
                  {checkoutError && (
                    <p className="text-xs font-medium text-rose-600">
                      {checkoutError}
                    </p>
                  )}
                </form>
              ) : cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag className="h-10 w-10 text-slate-300" />
                  <p className="mt-3 font-semibold text-slate-900">
                    Your cart is empty
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Select any Bio-Mineral Pot or Dispenser from the 3D showcase to get started.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map(({ product, quantity }) => (
                    <div
                      key={product.id}
                      className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-[#F8FBFF] p-3.5"
                    >
                      <div className="flex h-20 w-16 shrink-0 items-center justify-center rounded-xl bg-white p-1.5">
                        <img
                          src={product.image}
                          alt={product.title}
                          referrerPolicy="no-referrer"
                          className="cf-product-img h-full w-auto object-contain"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold text-slate-900">
                          {product.title}
                        </p>
                        <p className="tabular-nums text-xs text-slate-500">
                          {product.priceLabel} · or {product.monthly}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => updateQty(product.id, -1)}
                            aria-label="Decrease quantity"
                            className="rounded-md border border-slate-200 bg-white p-1 text-slate-700 hover:bg-slate-100 cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="tabular-nums min-w-[1.5rem] text-center text-sm font-semibold text-slate-900">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(product.id, 1)}
                            aria-label="Increase quantity"
                            className="rounded-md border border-slate-200 bg-white p-1 text-slate-700 hover:bg-slate-100 cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => updateQty(product.id, -quantity)}
                        aria-label={`Remove ${product.title}`}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && checkoutStep !== 'confirmed' && (
              <div className="border-t border-slate-200 bg-[#F8FBFF] p-6">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Nationwide Delivery</span>
                  <span className="font-semibold text-emerald-700">Free</span>
                </div>
                <div className="mt-2 flex items-center justify-between text-sm">
                  <span className="text-slate-600">Estimated Total</span>
                  <span className="tabular-nums text-xl font-bold text-slate-900">
                    ₱{subtotal.toLocaleString('en-PH')}
                  </span>
                </div>

                {checkoutStep === 'cart' ? (
                  <button
                    type="button"
                    onClick={() => setCheckoutStep('details')}
                    className="mt-4 w-full rounded-xl bg-[#0F5DBB] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#0B4B98] cursor-pointer"
                  >
                    Proceed to Checkout
                  </button>
                ) : (
                  <div className="mt-4 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setCheckoutStep('cart')}
                      className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      form="checkout-form"
                      className="flex-1 rounded-xl bg-[#0F5DBB] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#0B4B98] cursor-pointer"
                    >
                      Confirm Order
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
