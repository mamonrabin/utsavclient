"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import p1 from "@/assets/products/05-sherwani-bottle-green.webp";
import p2 from "@/assets/products/07-jacket-olive.webp";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

import { ShoppingBag, ArrowRight } from "lucide-react";

const initialCart = [
  {
    id: 1,
    name: "Phoolbagh Kurta Set",
    price: 2490,
    image: p1,
    color: "Teal",
    size: "2–3 Y",
    quantity: 1,
    href: "/products/phoolbagh-kurta-set",
  },
  {
    id: 2,
    name: "Phoolbagh Lehenga Set",
    price: 3490,
    image: p2,
    color: "Teal",
    size: "2–3 Y",
    quantity: 1,
    href: "/products/phoolbagh-lehenga-set",
  }
];

const SideCartBar = () => {
  const [cart, setCart] = useState(initialCart);

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shippingGoal = 5000;

  const shippingProgress = Math.min(
    (subtotal / shippingGoal) * 100,
    100
  );

  const formatPrice = (price: number) =>
    `৳${price.toLocaleString("en-IN")}`;

  const updateQuantity = (id: number, action: string) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id !== id) return item;

          return {
            ...item,
            quantity:
              action === "more"
                ? item.quantity + 1
                : item.quantity - 1,
          };
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <Sheet>
      {/* Cart Trigger */}
      <SheetTrigger>
        <p
          

          aria-label="Open shopping bag"
          className="relative flex items-center justify-center"
        >
          <ShoppingBag size={19} strokeWidth={1.5} />

          {totalItems > 0 && (
            <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#3B1118] text-[9px] text-[#F5E8D0]">
              {totalItems}
            </span>
          )}
        </p>
      </SheetTrigger>

      {/* Cart Drawer */}
      <SheetContent
        side="right"
        className="flex z-[999] h-full w-full! max-w-[440px] flex-col gap-0 border-l border-[#D9C2A7]/30 bg-[#F8F2E8] p-0 text-[#3B1118] [&>button]:hidden"
      >
        {/* Header */}
        <SheetHeader className="flex flex-row items-center justify-between border-b border-[#3B1118]/15 px-6 py-6">
          <div className="flex items-center gap-2">
            <SheetTitle className="font-serif text-2xl font-normal text-[#3B1118]">
              Your bag
            </SheetTitle>

            <span className="text-xs text-[#3B1118]/60">
              ({totalItems})
            </span>
          </div>

          <SheetDescription className="sr-only">
            Your shopping cart and checkout details.
          </SheetDescription>

          <SheetClose>
            <p
              
              className="text-[10px] font-medium uppercase tracking-[0.15em] underline underline-offset-4"
            >
              Close
            </p>
          </SheetClose>
        </SheetHeader>

        {/* Cart Products */}
        <div className="hide-scrollbar flex-1 overflow-y-auto px-6">
          {cart.length > 0 ? (
            <div>
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 border-b border-[#D9C2A7]/50 py-5"
                >
                  {/* Product Image */}
                  <Link
                    href={item.href}
                    className="relative h-[108px] w-[88px] shrink-0 overflow-hidden rounded-t-[45px] rounded-b-[8px] border border-[#D9C2A7]/60 bg-[#F1E7D8]"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="88px"
                      className="object-contain p-1"
                    />
                  </Link>

                  {/* Product Details */}
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    {/* Name + Price */}
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={item.href}
                        className="font-serif text-[17px] leading-[1.35] text-[#3B1118] transition-opacity hover:opacity-70"
                      >
                        {item.name}
                      </Link>

                      <p className="shrink-0 pt-0.5 text-[13px] font-medium">
                        {formatPrice(item.price)}
                      </p>
                    </div>

                    {/* Color + Size */}
                    <p className="mt-1 text-[12px] tracking-wide text-[#8B7460]">
                      {item.color} · {item.size}
                    </p>

                    {/* Quantity + Remove */}
                    <div className="mt-auto flex items-center justify-between pt-4">
                      {/* Quantity */}
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.id, "less")
                          }
                          aria-label="Decrease quantity"
                          className="flex h-[30px] w-[30px] items-center justify-center rounded-full border border-[#D9C2A7]/70 text-[#8B7460] transition-colors hover:border-[#3B1118] hover:text-[#3B1118]"
                        >
                          <span className="text-sm leading-none">
                            −
                          </span>
                        </button>

                        <span className="min-w-[12px] text-center text-[12px]">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.id, "more")
                          }
                          aria-label="Increase quantity"
                          className="flex h-[30px] w-[30px] items-center justify-center rounded-full border border-[#D9C2A7]/70 text-[#8B7460] transition-colors hover:border-[#3B1118] hover:text-[#3B1118]"
                        >
                          <span className="text-sm leading-none">
                            +
                          </span>
                        </button>
                      </div>

                      {/* Remove */}
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="text-[11px] text-[#8B7460] underline underline-offset-4 transition-colors hover:text-[#3B1118]"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Empty Cart */
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag size={35} strokeWidth={1} />

              <h3 className="mt-5 font-serif text-xl">
                Your bag is empty
              </h3>

              <p className="mt-2 text-xs text-[#3B1118]/60">
                Discover something beautiful for your little ones.
              </p>

              <Link
                href="/collections/all"
                className="mt-6 bg-[#3B1118] px-7 py-3 text-[10px] uppercase tracking-widest text-white"
              >
                Continue shopping
              </Link>
            </div>
          )}
        </div>

        {/* Cart Footer */}
        {cart.length > 0 && (
          <div className="border-t border-[#3B1118]/15 px-6 pb-6 pt-5">
            {/* Shipping Goal */}
            <div className="mb-6">
              <p className="mb-3 text-center text-xs">
                {subtotal >= shippingGoal
                  ? "Shipping is on us"
                  : `Add ${formatPrice(
                      shippingGoal - subtotal
                    )} more for free shipping`}
              </p>

              <div className="h-[6px] rounded w-full overflow-hidden bg-[#E2902F]/15">
                <div
                  className="h-full bg-[#E2902F] transition-all duration-500"
                  style={{ width: `${shippingProgress}%` }}
                />
              </div>
            </div>

            {/* Subtotal */}
            <div className="flex items-center justify-between border-t border-[#3B1118]/15 pt-5">
              <span className="text-sm">Subtotal</span>

              <span className="font-serif text-lg">
                {formatPrice(subtotal)}
              </span>
            </div>
{/* 
            <p className="mt-3 text-[10px] leading-5 text-[#3B1118]/60">
              Taxes and shipping worked out at checkout.
              <span className="block">
                Cash on delivery available.
              </span>
            </p> */}

            {/* Checkout */}
            <Link
              href="/checkout"
              className="mt-5 flex w-full items-center justify-between bg-[#3B1118] px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#F5E8D0] transition-colors hover:bg-[#57202A]"
            >
              <span>Checkout</span>
              <ArrowRight size={17} />
            </Link>

            {/* View Bag */}
            <div className="mt-5 text-center">
              <Link
                href="/cart"
                className="text-[11px] underline underline-offset-4"
              >
                View bag
              </Link>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default SideCartBar;