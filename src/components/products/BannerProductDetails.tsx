"use client";

import { bannerProductApi } from "@/api/bannerProductApi";
import { motion } from "framer-motion";
import { Check, ShoppingBag, X } from "lucide-react";
import Link from "next/link";

const BannerProductDetails = ({
  product,
  onClose,
  selectedColor,
  setSelectedColor,
  selectedSize,
  setSelectedSize,
}: {
  product: (typeof bannerProductApi)[number];
  onClose: () => void;
  selectedColor: string;
  setSelectedColor: (color: string) => void;
  selectedSize: string;
  setSelectedSize: (size: string) => void;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 35, scale: 0.97 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 25, scale: 0.98 }}
      transition={{
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="absolute right-5 top-90 z-[60] hidden w-[290px] -translate-y-1/2 overflow-hidden rounded-[5px] bg-[#FFFCF7] p-5 shadow-[0_15px_60px_rgba(45,27,17,0.15)] md:block lg:right-10 lg:w-[310px]"
    >
      {/* Close button */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close product details"
        className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-[#F4EDE3] text-[#321C16] transition hover:bg-[#321C16] hover:text-white"
      >
        <X size={16} />
      </button>

      {/* Product category */}
      <p className="text-[9px] font-medium uppercase tracking-[2px] text-[#A18A73]">
        {product.productName}
      </p>

      {/* Product title */}
      <h2 className="mt-2 max-w-[220px] font-serif text-[27px] leading-[1.05] text-[#321C16]">
        {product.title}
      </h2>

      {/* Price */}
      <div className="mt-3 flex items-center gap-2">
        <span className="text-[14px] font-semibold text-[#321C16]">
          ৳{product.price.toLocaleString("en-BD")}
        </span>

        <span className="text-[10px] text-[#9B8978]">
          Inclusive of all taxes
        </span>
      </div>

      {/* Color selection */}
      <div className="mt-5">
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-semibold uppercase tracking-[1.5px] text-[#574439]">
            Select colour
          </p>

          <span className="text-[10px] text-[#9B8978]">{selectedColor}</span>
        </div>

        <div className="mt-3 flex items-center gap-3">
          {product.colors.map((color) => (
            <button
              key={color}
              type="button"
              onClick={() => setSelectedColor(color)}
              aria-label={`Select color ${color}`}
              className={`flex h-7 w-7 items-center justify-center rounded-full transition ${
                selectedColor === color
                  ? "ring-1 ring-[#321C16] ring-offset-2"
                  : "hover:ring-1 hover:ring-[#BDAA94] hover:ring-offset-2"
              }`}
            >
              <span
                className="h-[22px] w-[22px] rounded-full border border-black/10"
                style={{ backgroundColor: color }}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Size selection */}
      <div className="mt-5">
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-semibold uppercase tracking-[1.5px] text-[#574439]">
            Select size
          </p>

          <button
            type="button"
            className="text-[10px] text-[#9B8978] underline underline-offset-2"
          >
            Size guide
          </button>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {product.sizes.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => setSelectedSize(size)}
              className={`min-w-[42px] rounded-[3px] border px-2 py-2 text-[10px] transition ${
                selectedSize === size
                  ? "border-[#321C16] bg-[#321C16] text-white"
                  : "border-[#E6DCCF] bg-transparent text-[#574439] hover:border-[#321C16]"
              }`}
            >
              {size} Y
            </button>
          ))}
        </div>
      </div>

      {/* Add to bag */}
      <Link
        href="/shop"
        className="mt-6 flex w-full items-center justify-between rounded-[3px] bg-[#321C16] px-4 py-3.5 text-[11px] font-semibold uppercase tracking-[1px] text-white transition hover:bg-[#A56A27]"
      >
        <span className="flex items-center gap-2">
          <ShoppingBag size={15} />
          Add to bag
        </span>

        <span>৳{product.price.toLocaleString("en-BD")}</span>
      </Link>

      {/* Delivery information */}
      <div className="mt-4 space-y-2 border-t border-[#EDE3D8] pt-4">
        <p className="flex items-center gap-2 text-[10px] text-[#817064]">
          <Check size={13} className="text-[#A77B35]" />
          Premium festive collection
        </p>

        <p className="flex items-center gap-2 text-[10px] text-[#817064]">
          <Check size={13} className="text-[#A77B35]" />
          Easy exchange available
        </p>
      </div>
    </motion.div>
  );
};

export default BannerProductDetails;
