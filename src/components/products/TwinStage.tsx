"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

import twin from "@/assets/products/09a-twin-sister-teal.png";
import twin2 from "@/assets/products/09b-twin-brother-teal.png";
import twin3 from "@/assets/products/10a-twin-mother-wine.png";
import twin4 from "@/assets/products/10b-twin-daughter-wine.png";

const collections = {
  siblings: {
    first: {
      image: twin,
      alt: "Sister outfit",
      label: "Sister",
    },
    second: {
      image: twin2,
      alt: "Brother outfit",
      label: "Brother",
    },
    caption: "Brother & sister",
  },
  family: {
    first: {
      image: twin3,
      alt: "Mother outfit",
      label: "Mother",
    },
    second: {
      image: twin4,
      alt: "Daughter outfit",
      label: "Daughter",
    },
    caption: "Mother & daughter",
  },
};

const TwinStage = () => {
  const [activeCollection, setActiveCollection] = useState<
    "siblings" | "family"
  >("siblings");

  const active = collections[activeCollection];

  return (
    <section className="overflow-hidden bg-[#FAF4E9] px-4 py-12 md:px-8 md:py-16 relative">
      <div className="mx-auto max-w-[1100px]">
        {/* Animated Price and Add to Cart */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{
            opacity: 1,
            y: [0, -6, 0],
          }}
          transition={{
            opacity: { duration: 0.6 },
            y: {
              duration: 3.5,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            },
          }}
          className="
    absolute left-3 top-12 z-30
    flex flex-col items-start gap-2
    sm:left-6 sm:top-6 sm:gap-3
    md:left-30 md:top-80
  "
        >
          {/* Price */}
          <motion.div
            key={activeCollection}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="rounded-sm bg-[#3B1118] px-3 py-2 text-white shadow-lg sm:px-5 sm:py-3"
          >
            <span className="block text-[8px] uppercase tracking-[0.2em] text-white/65 sm:text-[9px]">
              Starting from
            </span>

            <span className="font-[Georgia,serif] text-lg sm:text-2xl">
              ৳1,258.00
            </span>
          </motion.div>

          {/* Add to cart */}
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="
      group flex items-center gap-2
      border border-[#3B1118]
      bg-[#FAF4E9] px-3 py-2.5
      text-[9px] font-semibold uppercase tracking-wider
      text-[#3B1118] shadow-sm
      transition-colors duration-300
      hover:bg-[#3B1118] hover:text-white
      sm:px-5 sm:py-3 sm:text-xs md:-ml-10 ml-6
    "
          >
            Add to cart
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </motion.button>
        </motion.div>
        {/* Main stage */}
        <div className="relative mx-auto min-h-[440px] w-full max-w-[1000px] rounded-t-[48%] rounded-b-[28px] border border-[#D9B879] bg-[#E5E3D4] p-3 shadow-[inset_0_0_0_1px_rgba(217,184,121,0.15)] sm:min-h-[520px] md:min-h-[620px]">
          {/* Inner arch */}
          <div className="pointer-events-none absolute inset-[10px] rounded-t-[48%] rounded-b-[18px] border border-[#D9B879]/80" />

          {/* Animated product images */}
          <div className="relative z-10 mx-auto flex min-h-[410px] max-w-[720px] items-end justify-center gap-5 pb-8 sm:min-h-[490px] sm:gap-10 md:min-h-[590px] md:gap-16">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeCollection}
                className="flex w-full items-end justify-center gap-5 sm:gap-10 md:gap-16"
              >
                {/* First image - comes from left */}
                <motion.figure
                  initial={{ opacity: 0, x: -100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -80 }}
                  transition={{
                    duration: 0.75,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative flex h-[340px] w-[48%] max-w-[280px] flex-col items-center justify-end sm:h-[430px] md:h-[510px]"
                >
                  <div className="absolute bottom-8 h-5 w-[75%] rounded-[50%] bg-[#746C53]/15 blur-xl" />

                  <Image
                    src={active.first.image}
                    alt={active.first.alt}
                    priority
                    className="relative z-10 h-[90%] w-full object-contain object-bottom drop-shadow-[0_12px_10px_rgba(0,0,0,0.08)]"
                  />

                  <figcaption className="relative z-10 mt-3 text-[10px] font-medium uppercase tracking-[0.2em] text-[#654B3D] sm:text-xs">
                    {active.first.label}
                  </figcaption>
                </motion.figure>

                {/* Second image - comes from right */}
                <motion.figure
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 80 }}
                  transition={{
                    duration: 0.75,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative flex h-[340px] w-[42%] max-w-[230px] flex-col items-center justify-end sm:h-[430px] md:h-[510px]"
                >
                  <div className="absolute bottom-8 h-5 w-[75%] rounded-[50%] bg-[#746C53]/15 blur-xl" />

                  <Image
                    src={active.second.image}
                    alt={active.second.alt}
                    priority
                    className="relative z-10 h-[90%] w-full object-contain object-bottom drop-shadow-[0_12px_10px_rgba(0,0,0,0.08)]"
                  />

                  <figcaption className="relative z-10 mt-3 text-[10px] font-medium uppercase tracking-[0.2em] text-[#654B3D] sm:text-xs">
                    {active.second.label}
                  </figcaption>
                </motion.figure>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Decorative photo card */}
          <motion.div
            key={`card-${activeCollection}`}
            initial={{ opacity: 0, y: 15, rotate: 0 }}
            animate={{ opacity: 1, y: 0, rotate: 5 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="hidden md:block absolute -right-1 top-8 z-20 w-[105px] bg-white p-2 pb-4 shadow-[0_12px_25px_rgba(60,45,25,0.14)] sm:right-3 sm:top-8 sm:w-[145px] md:right-[-25px] md:w-[170px]"
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-[#F3E9D8]">
              <Image
                src={active.first.image}
                alt={active.first.alt}
                fill
                sizes="(max-width: 640px) 105px, 170px"
                className="object-contain"
              />
            </div>

            <p className="mt-2 font-[Georgia,serif] text-[11px] italic leading-4 text-[#765344] sm:text-sm">
              Made for moments
              <br />
              together
            </p>
          </motion.div>
        </div>

        {/* Collection buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <button
            onClick={() => setActiveCollection("siblings")}
            className={`rounded border px-5 py-3 text-sm font-semibold transition-all duration-300 sm:px-8 ${
              activeCollection === "siblings"
                ? "border-[#3B1118] bg-[#3B1118] text-white"
                : "border-[#3B1118] bg-transparent text-[#3B1118] hover:bg-[#3B1118] hover:text-white"
            }`}
          >
            Brother & sister
          </button>

          <button
            onClick={() => setActiveCollection("family")}
            className={`rounded border px-5 py-3 text-sm font-semibold transition-all duration-300 sm:px-8 ${
              activeCollection === "family"
                ? "border-[#3B1118] bg-[#3B1118] text-white"
                : "border-[#3B1118] bg-transparent text-[#3B1118] hover:bg-[#3B1118] hover:text-white"
            }`}
          >
            Mother & daughter
          </button>
        </div>
      </div>
    </section>
  );
};

export default TwinStage;
