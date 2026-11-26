import React from "react";
import Availability from "./Availability";
import PriceFilter from "./PriceFilter";
import SortProducts from "./SortProducts";
import ProductCard from "../ProductCard";
import { bannerProductApi } from "@/api/bannerProductApi";

const FilterQuiry = () => {
  return (
    <div>
      <div className="border-t border-b py-4 mt-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Availability />
          <PriceFilter />
        </div>

        <div>
          <SortProducts />
        </div>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-x-3 gap-y-9 sm:grid-cols-2 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-7">
        {bannerProductApi.map((product, index) => (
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

export default FilterQuiry;
