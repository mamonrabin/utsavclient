import SectionHeading from "@/utils/SectionHeading";
import React from "react";
import TwinStage from "../products/TwinStage";

const Twinning = () => {
  return (
    <div className="">
      <SectionHeading
        subTitle="Twinning"
        title="Better together"
        description="Brothers and sisters, mothers and daughters: the same print and the same handwork, cut for each of them. Pick one colour for both and an age for each."
        className="md:-mt-8 -mt-12"
      />

      <div>
        <TwinStage/>
      </div>
    </div>
  );
};

export default Twinning;
