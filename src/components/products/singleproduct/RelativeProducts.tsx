import React from "react";
import ProductCard from "../ProductCard";
import { bannerProductApi } from "@/api/bannerProductApi";

const RelativeProducts = () => {
  return (
    <div className="mt-20">
      <h2 className="text-center pb-12 font-[Georgia,serif] md:text-5xl text-2xl text-[#2A1A14]">
        You may also like
      </h2>

      <div className="grid grid-cols-2 gap-x-3 gap-y-9 sm:grid-cols-2 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-7">
        {bannerProductApi?.slice(4, 8)?.map((product, index) => (
          <ProductCard
            key={product.id}
            product={{ ...product, photo: product.photo.src }}
            index={index}
          />
        ))}
      </div>
    </div>
  );
};

export default RelativeProducts;
