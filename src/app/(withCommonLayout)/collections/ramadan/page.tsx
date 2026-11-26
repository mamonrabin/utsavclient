import FilterQuiry from "@/components/products/filterproduct/FilterQuiry";
import React from "react";

const page = () => {
  return (
    <div className="site_container py-12">
      <div>
        <p className="uppercase text-xs font-semibold tracking-widest text-gray-500">
          12 outfits
        </p>
        <h2 className='mt-4 text-7xl font-bold font-["Bodoni_Moda",_Didot,_Georgia,_serif]'>
          Ramadan kareem
        </h2>
      </div>

      <FilterQuiry />
    </div>
  );
};

export default page;
