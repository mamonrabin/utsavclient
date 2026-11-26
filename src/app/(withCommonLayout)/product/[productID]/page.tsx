"use client";

import { useState } from "react";
import ProductGallery from "@/components/products/singleproduct/ProductGallery";
import ProductInformation from "@/components/products/singleproduct/ProductInformation";
import RelativeProducts from "@/components/products/singleproduct/RelativeProducts";

const productImages = [
  {
    color: "Wine",
    src: "https://utsav-demo-moxhpwxg.myshopify.com/cdn/shop/files/10b-twin-daughter-wine.webp?v=1795198390&width=1400",
    swatch: "#7C1D32",
  },
  {
    color: "Emerald",
    src: "https://utsav-demo-moxhpwxg.myshopify.com/cdn/shop/files/10b-twin-daughter-emerald.webp?v=1795198390&width=1400",
    swatch: "#146B45",
  },
  {
    color: "Blush",
    src: "https://utsav-demo-moxhpwxg.myshopify.com/cdn/shop/files/10b-twin-daughter-blush.webp?v=1795198390&width=1400",
    swatch: "#E8A7B6",
  },
];

const Page = () => {
  const [selectedColor, setSelectedColor] = useState("Wine");

  return (
    <main className="site_container mt-10 mb-20 sm:mt-14">
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <ProductGallery images={productImages} selectedColor={selectedColor} />

        <ProductInformation
          selectedColor={selectedColor}
          onColorChange={setSelectedColor}
        />
      </div>

      <RelativeProducts />
    </main>
  );
};

export default Page;
