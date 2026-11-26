"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import p1 from "@/assets/products/03-sharara-lilac.png";

const product = {
  name: "Chanderi Sharara Set",
  category: "Sharara sets",
  price: 2790,
  description:
    "A short kurti over flared sharara pants, edged in gold gota lace, with a sheer organza dupatta. Easy to sit, run and dance in.",
  fabric: "Chanderi · gota lace · organza dupatta",
  sizes: ["1–2 Y", "2–3 Y", "3–4 Y", "4–5 Y", "5–6 Y", "6–7 Y", "7–8 Y"],
  colors: [
    {
      name: "Lilac",
      value: "#c4b2d9",
      image: "/products/03-sharara-lilac.webp",
    },
    {
      name: "Sage",
      value: "#a8b89a",
      image: "/products/03-sharara-sage.webp",
    },
    {
      name: "Coral",
      value: "#ea8d78",
      image: "/products/03-sharara-coral.webp",
    },
  ],
};

const ProductQuiclView = () => {
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState("2–3 Y");

  const activeColor = product.colors[selectedColor];

  return (
    <Sheet>
      <SheetTrigger>
        <div className="rounded-sm cursor-pointer bg-[#3B1118] px-5 py-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-white shadow-lg transition-colors duration-300 hover:bg-[#5A2029] sm:text-[10px]">
          Quick View
        </div>
      </SheetTrigger>

      <SheetContent
        side="right"
        className="w-full z-[999] overflow-y-auto border-none bg-[#FAF4E9] p-0 sm:max-w-[560px]! w-full!"
      >
        <div className="pt-12 md:px-12 px-6">
          {/* Product Image */}
          <div className="border md:p-30 p-18 rounded-t-full bg-[#F7E7D7] flex items-center justify-center overflow-hidden h-[420px]">
            <Image
              src={p1}
              alt={product.name}
              width={300}
              height={300}
              className="object-contain"
            />
          </div>
        </div>

        {/* Product Information */}
        <div className="flex flex-col px-6  sm:px-9 md:justify-center">
          <SheetHeader className="space-y-3 text-left">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#927B70]">
              {product.category}
            </p>

            <SheetTitle className="font-serif text-2xl font-normal text-[#3B1118]">
              {product.name}
            </SheetTitle>

            <SheetDescription className="text-base font-medium text-[#3B1118]">
              ৳{product.price.toLocaleString("en-IN")}
            </SheetDescription>
          </SheetHeader>

          {/* Shipping */}
          <div className="mt-5 flex items-center gap-2 text-[11px] text-green-700">
            <span className="h-2 w-2 rounded-full bg-green-600" />
            Ready to ship
          </div>

          {/* Description */}
          <p className="mt-5 text-[12px] leading-7 text-[#71645F]">
            {product.description}
          </p>

          <p className="mt-3 text-[10px] uppercase tracking-wider text-[#927B70]">
            {product.fabric}
          </p>

          {/* Colors */}
          <div className="mt-7">
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#3B1118]">
              Color · <span className="font-normal">{activeColor.name}</span>
            </p>

            <div className="flex items-center gap-3">
              {product.colors.map((color, index) => (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => setSelectedColor(index)}
                  aria-label={color.name}
                  aria-pressed={selectedColor === index}
                  className={`h-7 w-7 rounded-full border border-white outline outline-1 transition-all duration-300 ${
                    selectedColor === index
                      ? "outline-[#3B1118]"
                      : "outline-transparent hover:outline-[#927B70]"
                  }`}
                  style={{ backgroundColor: color.value }}
                />
              ))}
            </div>
          </div>

          {/* Sizes */}
          <div className="mt-7">
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#3B1118]">
              Size
            </p>

            <div className="grid grid-cols-4 gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  aria-pressed={selectedSize === size}
                  className={`border px-2 py-3 text-[10px] transition-all duration-300 ${
                    selectedSize === size
                      ? "border-[#3B1118] bg-[#3B1118] text-white"
                      : "border-[#E9E1DC] text-[#3B1118] hover:border-[#3B1118]"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Size Chart */}
          <button
            type="button"
            className="mt-5 w-fit border-b border-[#927B70] pb-1 text-[10px] uppercase tracking-wider text-[#71645F] hover:text-[#3B1118]"
          >
            Size chart
          </button>

          {/* Add to Bag */}
          <button
            type="button"
            disabled={!selectedSize}
            className="mt-7 flex w-full items-center justify-between bg-[#3B1118] px-5 py-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:bg-[#5A2029]"
          >
            <span>Add to bag</span>
            <span>৳{product.price.toLocaleString("en-IN")}</span>
          </button>

          {/* COD */}
          <p className="mt-5 text-center text-[10px] tracking-wide text-[#71645F]">
            Cash on delivery available
          </p>

          {/* Full Details */}
          <a
            href="/products/chanderi-sharara-set"
            className="mt-5 text-center text-[10px] uppercase tracking-[0.16em] text-[#3B1118] underline underline-offset-4"
          >
            Full details ↗
          </a>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default ProductQuiclView;
