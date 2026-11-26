
"use client";

import { useMemo, useState } from "react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Gift,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Tag,
  Trash2,
  Truck,
} from "lucide-react";

import p1 from "@/assets/products/08-romper-sky.webp";
import p2 from "@/assets/products/07-jacket-olive.webp";

type CartProduct = {
  id: number;
  name: string;
  image: StaticImageData;
  color: string;
  size: string;
  price: number;
  quantity: number;
};

const initialProducts: CartProduct[] = [
  {
    id: 1,
    name: "Phoolbagh Kurta Set",
    image: p1,
    color: "Teal",
    size: "2–3 Y",
    price: 2490,
    quantity: 1,
  },
  {
    id: 2,
    name: "Phoolbagh Lehenga Set",
    image: p2,
    color: "Teal",
    size: "2–3 Y",
    price: 3490,
    quantity: 1,
  }
];

const FREE_SHIPPING_LIMIT = 5000;

const formatPrice = (price: number) =>
  `৳${price.toLocaleString("en-BD")}`;

const CartPage = () => {
  const [products, setProducts] = useState(initialProducts);
  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState("");

  const subtotal = useMemo(
    () =>
      products.reduce(
        (total, product) => total + product.price * product.quantity,
        0
      ),
    [products]
  );

  const totalItems = products.reduce(
    (total, product) => total + product.quantity,
    0
  );

  const shipping = subtotal >= FREE_SHIPPING_LIMIT || subtotal === 0 ? 0 : 150;
  const remaining = Math.max(FREE_SHIPPING_LIMIT - subtotal, 0);
  const progress = Math.min(
    (subtotal / FREE_SHIPPING_LIMIT) * 100,
    100
  );

  const updateQuantity = (id: number, amount: number) => {
    setProducts((current) =>
      current
        .map((product) =>
          product.id === id
            ? {
                ...product,
                quantity: Math.max(1, product.quantity + amount),
              }
            : product
        )
    );
  };

  const removeProduct = (id: number) => {
    setProducts((current) =>
      current.filter((product) => product.id !== id)
    );
  };

  const applyCoupon = () => {
    if (!coupon.trim()) return;
    setAppliedCoupon(coupon.trim().toUpperCase());
  };

  return (
    <main className="min-h-screen bg-[#F8F2E8] pb-20 text-[#3B1118]">
     

      <div className="site_container pt-8 sm:pt-12">
        {products.length > 0 ? (
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_380px] lg:gap-14">
            {/* Cart items */}
            <section>
              {/* Shipping progress */}
              <div className="mb-8 border border-[#3B1118]/10 bg-[#FBF8F2] p-5 sm:p-6">
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#3B1118] text-[#F8F2E8]">
                    <Truck size={16} />
                  </div>

                  <div className="flex-1">
                    {remaining > 0 ? (
                      <p className="text-xs leading-relaxed text-[#654B44]">
                        You&lsquo;re just{" "}
                        <strong className="font-semibold text-[#3B1118]">
                          {formatPrice(remaining)}
                        </strong>{" "}
                        away from complimentary shipping!
                      </p>
                    ) : (
                      <p className="text-xs font-medium text-[#3B1118]">
                        Lovely! Your order qualifies for free shipping.
                      </p>
                    )}
                  </div>
                </div>

                <div className="h-[3px] overflow-hidden bg-[#E9DDD0]">
                  <div
                    className="h-full bg-[#3B1118] transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <div className="mt-2 flex justify-between text-[9px] uppercase tracking-[0.15em] text-[#9B8178]">
                  <span>Keep shopping</span>
                  <span>Free shipping at ৳5,000</span>
                </div>
              </div>

              <div className="mb-5 flex items-center justify-between border-b border-[#3B1118]/20 pb-4">
                <h2 className="font-serif text-2xl">Your selection</h2>
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#92766C]">
                  {totalItems} items
                </span>
              </div>

              <div className="divide-y divide-[#3B1118]/10">
                {products.map((product) => (
                  <article
                    key={product.id}
                    className="flex gap-4 py-6 sm:gap-6"
                  >
                    {/* Product image */}
                    <Link
                      href="/shop"
                      className="relative aspect-[3/4] w-[105px] shrink-0 overflow-hidden bg-[#EFE7DB] sm:w-[145px]"
                    >
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 105px, 145px"
                        className="object-contain p-2 transition-transform duration-700 hover:scale-105 sm:p-3"
                      />
                    </Link>

                    {/* Product details */}
                    <div className="flex min-w-0 flex-1 flex-col justify-between py-1">
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="mb-2 text-[9px] uppercase tracking-[0.2em] text-[#A17C70]">
                              Festive collection
                            </p>

                            <h3 className="font-serif text-base leading-snug sm:text-xl">
                              {product.name}
                            </h3>
                          </div>

                          <p className="shrink-0 text-sm font-medium">
                            {formatPrice(product.price * product.quantity)}
                          </p>
                        </div>

                        <div className="mt-3 space-y-1 text-[10px] text-[#846B62]">
                          <p>Colour: {product.color}</p>
                          <p>Size: {product.size}</p>
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between">
                        {/* Quantity */}
                        <div className="flex h-8 items-center border border-[#3B1118]/20">
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, -1)}
                            aria-label="Decrease quantity"
                            className="flex h-full w-8 items-center justify-center transition hover:bg-[#3B1118] hover:text-white"
                          >
                            <Minus size={12} />
                          </button>

                          <span className="w-8 text-center text-xs tabular-nums">
                            {product.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, 1)}
                            aria-label="Increase quantity"
                            className="flex h-full w-8 items-center justify-center transition hover:bg-[#3B1118] hover:text-white"
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeProduct(product.id)}
                          className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.15em] text-[#A17C70] transition hover:text-[#3B1118]"
                        >
                          <Trash2 size={12} />
                          <span className="hidden sm:inline">Remove</span>
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* Continue shopping */}
              <Link
                href="/shop"
                className="mt-6 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] transition hover:gap-4"
              >
                <ArrowLeft size={14} />
                Continue shopping
              </Link>

              {/* Gift message */}
              <div className="mt-10 flex gap-4 border border-[#3B1118]/10 bg-[#FBF8F2] p-5 sm:p-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EFE5D9]">
                  <Gift size={18} />
                </div>

                <div>
                  <h3 className="font-serif text-lg">A little extra love?</h3>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#876F65]">
                    Make their special day even sweeter. Add a gift message
                    or explore our gift packaging options at checkout.
                  </p>
                </div>
              </div>
            </section>

            {/* Order summary */}
            <aside className="lg:sticky lg:top-8">
              <div className="border border-[#3B1118]/15 bg-[#FBF8F2] p-5 sm:p-7">
                <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.25em] text-[#A17C70]">
                  Just one more step
                </p>

                <h2 className="font-serif text-3xl">
                  Order summary
                </h2>

                <div className="my-6 border-t border-[#3B1118]/15" />

                {/* Coupon */}
                <div>
                  <label className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em]">
                    <Tag size={13} />
                    Have a promo code?
                  </label>

                  <div className="flex border border-[#3B1118]/20">
                    <input
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value)}
                      placeholder="Enter your code"
                      className="min-w-0 flex-1 bg-transparent px-3 py-3 text-xs outline-none placeholder:text-[#B29C91]"
                    />

                    <button
                      type="button"
                      onClick={applyCoupon}
                      className="bg-[#3B1118] px-4 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#F8F2E8] transition hover:bg-[#63303A]"
                    >
                      Apply
                    </button>
                  </div>

                  {appliedCoupon && (
                    <p className="mt-2 text-[10px] text-[#6D8060]">
                      Code {appliedCoupon} entered. Discount validation will happen at checkout.
                    </p>
                  )}
                </div>

                <div className="my-6 border-t border-[#3B1118]/15" />

                {/* Totals */}
                <div className="space-y-4 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#80675D]">Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-[#80675D]">Shipping</span>
                    <span>
                      {shipping === 0 ? (
                        <span className="text-[#71815F]">Complimentary</span>
                      ) : (
                        formatPrice(shipping)
                      )}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-[#80675D]">Discount</span>
                    <span>—</span>
                  </div>
                </div>

                <div className="my-6 border-t border-[#3B1118]/20" />

                <div className="flex items-center justify-between">
                  <span className="font-serif text-xl">Estimated total</span>
                  <span className="text-xl font-medium tabular-nums">
                    {formatPrice(subtotal + shipping)}
                  </span>
                </div>

                <p className="mt-2 text-[9px] text-[#9A8177]">
                  Taxes and final delivery details are confirmed at checkout.
                </p>

                <Link
                  href="/checkout"
                  className="group mt-7 flex w-full items-center justify-center gap-3 bg-[#3B1118] px-5 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F8F2E8] transition hover:bg-[#63303A]"
                >
                  Proceed to checkout
                  <ArrowRight
                    size={15}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <div className="mt-5 flex items-center justify-center gap-2 text-[9px] uppercase tracking-[0.15em] text-[#9A8177]">
                  <ShoppingBag size={13} />
                  Secure & simple checkout
                </div>
              </div>

              {/* Brand note */}
              <div className="mt-6 text-center">
                <p className="font-serif text-lg italic text-[#9B756B]">
                  Made for their little moments.
                </p>
                <p className="mt-2 text-[9px] uppercase tracking-[0.2em] text-[#A58C80]">
                  With love, UTSAV
                </p>
              </div>
            </aside>
          </div>
        ) : (
          /* Empty cart */
          <div className="mx-auto max-w-xl py-16 text-center sm:py-24">
            <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-[#3B1118]/15">
              <ShoppingBag size={30} strokeWidth={1} />
            </div>

            <p className="mb-3 text-[10px] uppercase tracking-[0.25em] text-[#A17C70]">
              A little space for something lovely
            </p>

            <h2 className="font-serif text-4xl sm:text-5xl">
              Your bag is waiting.
            </h2>

            <p className="mx-auto mt-5 max-w-sm text-xs leading-7 text-[#80675D]">
              It looks like you haven&lsquo;t picked anything yet. Explore our
              festive collection and find something special for your little one.
            </p>

            <Link
              href="/shop"
              className="mt-8 inline-flex items-center gap-3 bg-[#3B1118] px-8 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F8F2E8] transition hover:bg-[#63303A]"
            >
              Explore collection
              <ArrowRight size={15} />
            </Link>
          </div>
        )}
      </div>
    </main>
  );
};

export default CartPage;
