"use client";
import Link from "next/link";
import SectionHeading from "@/utils/SectionHeading";
import { bannerProductApi } from "@/api/bannerProductApi";
import ProductCard from "../products/ProductCard";

const HomeShop = () => {
  return (
    <section className="overflow-hidden bg-[#FAF4E9]">
      <div className="site_container">
        <SectionHeading
          subTitle="my shop"
          title="Shop"
          description="Brothers and sisters, mothers and daughters: the same print and the same handwork, cut for each of them. Pick one colour for both and an age for each."
          className="mt-8 mb-12"
        />

        {/* Product Grid */}
        <div className="grid grid-cols-2 gap-x-3 gap-y-9 sm:grid-cols-2 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-7">
          {bannerProductApi.map((product, index) => (
            <ProductCard
              key={product.id}
              product={{ ...product, photo: product.photo.src }}
              index={index}
            />
          ))}
        </div>

        {/* View All */}
        <div className="mt-14 flex justify-center">
          <Link
            href="/collections/all"
            className="border border-[#3B1118] px-8 py-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#3B1118] transition-all duration-300 hover:bg-[#3B1118] hover:text-white"
          >
            Explore All Products
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomeShop;
