/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import ProductQuiclView from "./ProductQuiclView";
import Link from "next/link";

const ProductCard = ({
  product,
  index,
}: {
  product: {
    id: string | number;
    photo: string;
    title: string;
    productName: string;
    price: number;
    colors: string[];
  };
  index: number;
}) => {
  return (
    <motion.article
      key={product.id}
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.6,
        delay: (index % 4) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -5 }}
      className="group min-w-0"
    >
      {/* Product Image - Double Arch Border */}
      <div
        className="
          relative overflow-hidden
          rounded-t-[999px] rounded-b-[80px]
          border border-[#E5C99B]
          bg-[#F5EBDD]
          p-[7px]
          sm:p-2
        "
      >
        {/* Inner Arch */}

        <div
          className="
            relative aspect-[4/5]
            overflow-hidden
            rounded-t-[999px] rounded-b-[80px]
            border border-[#E5C99B]
            bg-gradient-to-b from-[#F1E5D1] to-[#F7F0E4]
          "
        >
          <Link href={`/product/${product.id}`}>
            {/* Product Image */}
            <Image
              src={product.photo}
              alt={product.title}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="
              object-contain object-bottom
              p-4
              transition-transform duration-700 ease-out
              group-hover:scale-105
              sm:p-8
            "
            />
          </Link>

          {/* Quick View */}
          <div
            className="
              absolute inset-x-0 bottom-4
              flex justify-center
              opacity-100
              transition-all duration-500
              sm:translate-y-3 sm:opacity-0
              sm:group-hover:translate-y-0
              sm:group-hover:opacity-100 cursor-pointer
            "
          >
            <ProductQuiclView />
          </div>
        </div>
      </div>

      {/* Product Details */}
      <div className="px-1 pt-3 text-center sm:pt-4">
        {/* Category */}
        <p className="mb-1 text-[9px] uppercase tracking-[0.16em] text-[#9A8067] sm:text-[10px]">
          {product.productName}
        </p>

        {/* Product Name */}
        <Link href={`/product/${product.id}`}>
          <h3 className="font-[Georgia,serif] text-sm leading-5 text-[#2A1A14] sm:text-base">
            {product.title}
          </h3>
        </Link>
        {/* Price */}
        <p className="mt-1.5 text-xs font-semibold tracking-wide text-[#3B1118] sm:text-sm">
          ৳{product.price.toLocaleString("en-BD")}
        </p>

        {/* Availability */}
        <div className="mt-2 flex items-center justify-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#668B55]" />

          <span className="text-[9px] text-[#668B55] sm:text-[10px]">
            Ready to ship
          </span>
        </div>

        {/* Color Options */}
        <div className="mt-3 flex items-center justify-center gap-2">
          {product.colors.map((color: any, colorIndex: number) => (
            <span
              key={`${product.id}-${colorIndex}`}
              title={`Color ${colorIndex + 1}`}
              className="
                h-3 w-3 rounded-full
                border border-black/10
                ring-1 ring-transparent
                transition-all duration-300
                hover:ring-[#3B1118]
                hover:ring-offset-2
                sm:h-3.5 sm:w-3.5
              "
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>
    </motion.article>
  );
};

export default ProductCard;
