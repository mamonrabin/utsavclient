
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import p1 from "@/assets/products/08-romper-sky.webp";
import p2 from "@/assets/products/07-jacket-olive.webp";

import {
  ArrowLeft,
  ArrowRight,
  Truck,
  CreditCard,
  ShieldCheck,
  Sparkles,
  MapPin,
  Mail,
  Tag,
  Check,
  type LucideIcon,
} from "lucide-react";

const products = [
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
  },
  {
    id: 3,
    name: "Bandi Jacket Set",
    image: p2,
    color: "Navy",
    size: "4–5 Y",
    price: 2990,
    quantity: 1,
  },
];

const InputField = ({
  label,
  placeholder,
  type = "text",
  required = true,
}: {
  label: string;
  placeholder: string;
  type?: string;
  required?: boolean;
}) => (
  <div className="group">
    <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#3B1118]/70 transition-colors group-focus-within:text-[#9B6651]">
      {label}
    </label>

    <input
      type={type}
      placeholder={placeholder}
      required={required}
      className="h-12 w-full border border-[#3B1118]/15 bg-[#FBF8F2]/70 px-4 text-sm outline-none transition-all duration-300 placeholder:text-[#3B1118]/30 hover:border-[#3B1118]/40 focus:border-[#3B1118] focus:bg-white"
    />
  </div>
);

const SectionHeading = ({
  number,
  title,
  subtitle,
  icon: Icon,
}: {
  number: number;
  title: string;
  subtitle: string;
  icon: LucideIcon;
}) => (
  <div className="mb-7 flex items-center gap-4 border-b border-[#3B1118]/15 pb-5">
    <div className="relative flex h-11 w-11 shrink-0 items-center justify-center border border-[#3B1118]/20 bg-[#FBF8F2]">
      <Icon size={18} strokeWidth={1.3} />

      <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center bg-[#3B1118] text-[8px] text-[#F5E8D0]">
        {number}
      </span>
    </div>

    <div>
      <h2 className="font-serif text-xl sm:text-2xl">{title}</h2>
      <p className="mt-1 text-[11px] text-[#3B1118]/50">{subtitle}</p>
    </div>
  </div>
);

const Checkout = () => {
  const [payment, setPayment] = useState("cod");
  const [shipping, setShipping] = useState("standard");
  const [coupon, setCoupon] = useState("");

  const subtotal = products.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const standardShipping = subtotal >= 5000 ? 0 : 150;
  const shippingFee =
    shipping === "express" ? 250 : standardShipping;

  const total = subtotal + shippingFee;

  const formatPrice = (price: number) =>
    `৳${price.toLocaleString("en-IN")}`;

  const handleSubmit = (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    // Connect your order API here.
    console.log({
      products,
      subtotal,
      shipping,
      shippingFee,
      payment,
      total,
      coupon,
    });
  };

  return (
    <main className="relative -mt-20 min-h-screen overflow-hidden text-[#3B1118]">

      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-32 top-48 h-96 w-96 rounded-full border border-[#3B1118]/[0.04]" />
      <div className="pointer-events-none absolute -right-20 top-56 h-72 w-72 rounded-full border border-[#3B1118]/[0.04]" />

      <div className="site_container relative py-10 md:py-16">

        {/* Breadcrumb */}
        <Link
          href="/cart"
          className="group mb-8 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#3B1118]/55 transition-colors hover:text-[#3B1118]"
        >
          <ArrowLeft
            size={14}
            className="transition-transform group-hover:-translate-x-1"
          />
          Back to bag
        </Link>

        {/* Page Header */}
        <div className="mb-10 flex flex-col justify-between gap-7 border-b border-[#3B1118]/15 pb-9 md:flex-row md:items-end">

          <div>
            <div className="mb-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[#9B6651]">
              <Sparkles size={13} />
              A little more to celebrate
            </div>

            <h1 className="font-serif text-4xl tracking-tight sm:text-5xl md:text-6xl">
              Almost yours<span className="text-[#9B6651]">.</span>
            </h1>

            <p className="mt-4 max-w-md text-sm leading-7 text-[#3B1118]/55">
              Your little one&lsquo;s next celebration starts here.
              Complete your order and let us take care of the rest.
            </p>
          </div>

          {/* Progress */}
          <div className="flex items-center gap-3 self-start md:self-auto">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center bg-[#3B1118] text-[#F5E8D0]">
                <Check size={13} />
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-wider">
                Bag
              </span>
            </div>

            <div className="h-px w-7 bg-[#3B1118]/30" />

            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center bg-[#3B1118] text-[10px] text-[#F5E8D0]">
                02
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-wider">
                Details
              </span>
            </div>

            <div className="h-px w-7 bg-[#3B1118]/20" />

            <div className="flex items-center gap-2 opacity-40">
              <span className="flex h-7 w-7 items-center justify-center border border-[#3B1118]/30 text-[10px]">
                03
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-wider">
                Done
              </span>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14"
        >

          {/* LEFT SIDE */}
          <div className="space-y-12 lg:col-span-7">

            {/* Contact */}
            <section>
              <SectionHeading
                number={1}
                title="Contact information"
                subtitle="Your details, so we can keep you updated."
                icon={Mail}
              />

              <div className="space-y-5">
                <InputField
                  label="Email address"
                  placeholder="you@example.com"
                  type="email"
                />

                <InputField
                  label="Phone number"
                  placeholder="+880 1XXX-XXXXXX"
                  type="tel"
                />
              </div>
            </section>

            {/* Address */}
            <section>
              <SectionHeading
                number={2}
                title="Where to deliver?"
                subtitle="A little information to get your order home."
                icon={MapPin}
              />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <InputField
                  label="First name"
                  placeholder="First name"
                />

                <InputField
                  label="Last name"
                  placeholder="Last name"
                />

                <div className="sm:col-span-2">
                  <InputField
                    label="Full address"
                    placeholder="House number, street, area"
                  />
                </div>

                <div className="sm:col-span-2">
                  <InputField
                    label="Apartment / Landmark (Optional)"
                    placeholder="Apartment, floor, nearby landmark"
                    required={false}
                  />
                </div>

                <InputField
                  label="City / District"
                  placeholder="Dhaka"
                />

                <InputField
                  label="Postal code"
                  placeholder="Postal code"
                />
              </div>
            </section>

       

            {/* Payment */}
            <section>
              <SectionHeading
                number={3}
                title="Payment method"
                subtitle="Choose a convenient way to pay."
                icon={CreditCard}
              />

              <div className="space-y-3">

                {[
                  {
                    id: "cod",
                    name: "Cash on delivery",
                    description: "Pay when your order arrives.",
                    icon: Truck,
                  },
                  {
                    id: "upi",
                    name: "bKash / Online payment",
                    description: "Pay securely using bKash.",
                    icon: CreditCard,
                  },
                  {
                    id: "card",
                    name: "Credit / Debit card",
                    description: "Visa, Mastercard and more.",
                    icon: CreditCard,
                  },
                ].map((method) => {
                  const Icon = method.icon;

                  return (
                    <label
                      key={method.id}
                      className={`flex cursor-pointer items-center gap-4 border p-4 transition-all duration-300 ${
                        payment === method.id
                          ? "border-[#3B1118] bg-[#3B1118]/[0.035]"
                          : "border-[#3B1118]/15 hover:border-[#3B1118]/45"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={method.id}
                        checked={payment === method.id}
                        onChange={() => setPayment(method.id)}
                        className="h-4 w-4 accent-[#3B1118]"
                      />

                      <div className="flex h-10 w-10 items-center justify-center bg-[#3B1118]/5">
                        <Icon size={19} strokeWidth={1.4} />
                      </div>

                      <div>
                        <p className="text-sm font-medium">
                          {method.name}
                        </p>
                        <p className="mt-1 text-[10px] text-[#3B1118]/50">
                          {method.description}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </section>

            {/* Notes */}
            <section>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-serif text-2xl">A special note</h2>
                <span className="text-[9px] uppercase tracking-wider text-[#3B1118]/40">
                  Optional
                </span>
              </div>

              <textarea
                rows={4}
                placeholder="Any special instructions for your order?"
                className="w-full resize-none border border-[#3B1118]/15 bg-[#FBF8F2]/70 p-4 text-sm outline-none transition-all placeholder:text-[#3B1118]/30 focus:border-[#3B1118] focus:bg-white"
              />
            </section>

            {/* Mobile Submit */}
            <button
              type="submit"
              className="group flex w-full items-center justify-between bg-[#3B1118] px-6 py-5 text-xs font-semibold uppercase tracking-[0.15em] text-[#F5E8D0] transition-all duration-300 hover:bg-[#57202A] lg:hidden"
            >
              Place my order
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </div>

          {/* RIGHT SIDE: ORDER SUMMARY */}
          <aside className="lg:sticky lg:top-8 lg:col-span-5">
            <div className="overflow-hidden border border-[#3B1118]/15 bg-[#FBF8F2] shadow-[0_15px_50px_rgba(59,17,24,0.045)]">

           

              <div className="p-5 sm:p-7">

                {/* Products */}
                <div className="space-y-6">
                  {products.map((item) => (
                    <div key={item.id} className="group flex gap-4">

                      <div className="relative h-[100px] w-[82px] shrink-0 overflow-hidden bg-[#EFE6D9]">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="82px"
                          className="object-contain p-1 transition-transform duration-500 group-hover:scale-105"
                        />

                        <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center bg-[#3B1118] text-[9px] text-white">
                          {item.quantity}
                        </span>
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col justify-center">
                        <h3 className="font-serif text-[15px] leading-6">
                          {item.name}
                        </h3>

                        <p className="mt-1 text-[10px] tracking-wide text-[#3B1118]/50">
                          {item.color} · {item.size}
                        </p>

                        <p className="mt-3 text-xs font-medium">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Free Shipping Message */}
                <div className="my-7 border-y border-[#3B1118]/15 py-5">
                  <div className="mb-3 flex items-center gap-2">
                    <Truck size={15} strokeWidth={1.4} />

                    <p className="text-[10px] font-semibold uppercase tracking-[0.12em]">
                      {standardShipping === 0
                        ? "You've unlocked free shipping!"
                        : `Add ${formatPrice(5000 - subtotal)} for free shipping`}
                    </p>
                  </div>

                  <div className="h-[3px] overflow-hidden bg-[#3B1118]/10">
                    <div
                      className="h-full bg-[#9B6651] transition-all duration-700"
                      style={{
                        width: `${Math.min((subtotal / 5000) * 100, 100)}%`,
                      }}
                    />
                  </div>
                </div>

                {/* Coupon */}
                <div className="mb-7">
                  <label className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em]">
                    <Tag size={13} />
                    Have a promo code?
                  </label>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value)}
                      placeholder="Enter coupon code"
                      className="h-11 min-w-0 flex-1 border border-[#3B1118]/15 bg-transparent px-3 text-xs outline-none transition-colors placeholder:text-[#3B1118]/35 focus:border-[#3B1118]"
                    />

                    <button
                      type="button"
                      className="border border-[#3B1118] bg-[#3B1118] px-5 text-[10px] font-semibold uppercase tracking-wider text-[#F5E8D0] transition-colors hover:bg-[#57202A]"
                    >
                      Apply
                    </button>
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="space-y-4 border-t border-[#3B1118]/15 pt-6 text-sm">

                  <div className="flex justify-between">
                    <span className="text-[#3B1118]/55">Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-[#3B1118]/55">
                      Shipping
                    </span>

                    <span>
                      {shippingFee === 0 ? (
                        <span className="font-medium text-[#59734E]">
                          FREE
                        </span>
                      ) : (
                        formatPrice(shippingFee)
                      )}
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#3B1118]/15 pt-5">
                    <div>
                      <h3 className="font-serif text-xl">Total</h3>
                      <p className="mt-1 text-[9px] uppercase tracking-wider text-[#3B1118]/45">
                        Including applicable taxes
                      </p>
                    </div>

                    <span className="font-serif text-2xl">
                      {formatPrice(total)}
                    </span>
                  </div>
                </div>

                {/* Desktop Submit */}
                <button
                  type="submit"
                  className="group mt-7 hidden w-full items-center justify-between bg-[#3B1118] px-6 py-5 text-xs font-semibold uppercase tracking-[0.15em] text-[#F5E8D0] transition-all duration-300 hover:bg-[#57202A] lg:flex"
                >
                  <span>Place my order</span>

                  <ArrowRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>

                {/* Secure Checkout */}
                <div className="mt-6 flex items-center justify-center gap-2 text-[10px] text-[#3B1118]/50">
                  <ShieldCheck size={15} strokeWidth={1.5} />
                  Secure & protected checkout
                </div>

                <div className="mt-6 flex justify-center gap-5 border-t border-[#3B1118]/15 pt-5">
                  <Link
                    href="/"
                    className="text-[9px] uppercase tracking-wider text-[#3B1118]/55 transition-colors hover:text-[#3B1118]"
                  >
                    Continue shopping
                  </Link>

                  <Link
                    href="/cart"
                    className="text-[9px] uppercase tracking-wider text-[#3B1118]/55 transition-colors hover:text-[#3B1118]"
                  >
                    Edit bag
                  </Link>
                </div>
              </div>
            </div>

            {/* Small Brand Message */}
            <div className="mt-6 flex items-center justify-center gap-3 py-3">
              <span className="h-px flex-1 bg-[#3B1118]/15" />
              <p className="font-serif text-sm italic text-[#9B6651]">
                Made with love, stitched with care.
              </p>
              <span className="h-px flex-1 bg-[#3B1118]/15" />
            </div>
          </aside>
        </form>

      </div>
    </main>
  );
};

export default Checkout;
