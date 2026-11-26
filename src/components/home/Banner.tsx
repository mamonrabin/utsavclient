/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, X, ShoppingBag } from "lucide-react";

import { bannerProductApi } from "@/api/bannerProductApi";
import BannerProductDetails from "../products/BannerProductDetails";


const festivals = [
  { name: "Ramadan", date: "1 Nov", color: "#D58A18" },
  { name: "Eid ul fitr", date: "22 Sep", color: "#D94778" },
  { name: "Twinning", date: "9 Aug", color: "#298D87" },
  { name: "Wedding", date: "All season", color: "#9B303C" },
];

const productPositions = [
  "left-[36%] top-[15%] md:w-[16%] w-[30%] z-20",
  "left-[48%] top-[12%] md:w-[10%] w-[20%] z-10",
  "left-[54%] top-[20%] md:w-[13%] w-[26%] z-20",
  "left-[60%] top-[12%] md:w-[20%] w-[40%] z-10",
  "left-[70%] top-[20%] md:w-[20%] w-[40%] z-30",
  "left-[80%] top-[10%] md:w-[19%] w-[38%] z-20",
];

const mobilePositions = [
  "left-[0%] top-[0%] w-[34%]",
  "left-[32%] top-[-5%] w-[34%]",
  "left-[65%] top-[0%] w-[34%]",
  "left-[0%] top-[45%] w-[34%]",
  "left-[32%] top-[42%] w-[34%]",
  "left-[65%] top-[45%] w-[34%]",
];

const hangerHeights = [140, 140, 143, 145, 148, 144];

/* ==================================
   SMOOTH SWING ANIMATION
================================== */

const SwingMotion = ({
  active,
  children,
}: {
  active: boolean;
  children: ReactNode;
}) => {
  const phase = useRef(0);

  const rotation = useMotionValue(0);

  const smoothRotation = useSpring(rotation, {
    stiffness: 120,
    damping: 22,
    mass: 1,
  });

  const amplitudeTarget = useMotionValue(6);

  const amplitude = useSpring(amplitudeTarget, {
    stiffness: 45,
    damping: 18,
    mass: 1,
  });

  const speedTarget = useMotionValue(0.004);

  const speed = useSpring(speedTarget, {
    stiffness: 30,
    damping: 22,
  });

  useEffect(() => {
    amplitudeTarget.set(active ? 13 : 6);
    speedTarget.set(active ? 0.007 : 0.004);
  }, [active, amplitudeTarget, speedTarget]);

  useAnimationFrame((_, delta) => {
    phase.current += delta * speed.get();

    rotation.set(Math.sin(phase.current) * amplitude.get());
  });

  return (
    <motion.div
      style={{
        rotate: smoothRotation,
        transformOrigin: "50% 0%",
        willChange: "transform",
      }}
      className="w-full"
    >
      {children}
    </motion.div>
  );
};

const Banner = () => {
  const [activeFestival, setActiveFestival] = useState("Ramadan");
  const [activeProduct, setActiveProduct] = useState<number | null>(null);

  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");

  const selectedProduct =
    activeProduct === null ? null : bannerProductApi[activeProduct];

  // Update default color and size when product changes
  useEffect(() => {
    if (selectedProduct) {
      setSelectedColor(selectedProduct.colors[0] ?? "");
      setSelectedSize(selectedProduct.sizes[0] ?? "");
    }
  }, [activeProduct]);

  const openProduct = (index: number) => {
    setActiveProduct(index);
  };

  const closeProduct = () => {
    setActiveProduct(null);
  };

  return (
    <section
      className="relative -top-35 lg:min-h-[650px] min-h-[600px] w-full overflow-hidden bg-[#FAF1E3]"
      onKeyDown={(event) => {
        if (event.key === "Escape") closeProduct();
      }}
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_55%,rgba(232,195,139,0.25),transparent_60%)]" />

      {/* ================================== */}
      {/* BACKGROUND DIM OVERLAY */}
      {/* ================================== */}

      <AnimatePresence>
        {activeProduct !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="pointer-events-none absolute inset-0 z-20 bg-[#FAF1E3]/65 backdrop-blur-[1px]"
          />
        )}
      </AnimatePresence>

    
      {/*  PRODUCT COLLAGE */}
     

      <div className="pointer-events-none absolute inset-0 ">
        {bannerProductApi.slice(0, 6).map((product, index) => {
          const isActive = activeProduct === index;
          const isAnotherActive = activeProduct !== null && !isActive;

          return (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: -35 }}
              animate={{
                opacity: isAnotherActive ? 0.12 : 1,
                scale: isActive ? 1.2 : 1,
                x: isActive ? -55 : 0,
                y: isActive ? -5 : 0,
                zIndex: isActive ? 45 : 10 + index,
              }}
              transition={{
                duration: 0.65,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={() =>
                setActiveProduct(activeProduct === index ? null : index)
              }
              className={`absolute pointer-events-auto cursor-pointer ${productPositions[index]}`}
              style={{ transformOrigin: "50% 0%" }}
            >
              {/* Hanging thread */}
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{
                  height: hangerHeights[index],
                  opacity: isAnotherActive ? 0.12 : 1,
                }}
                transition={{
                  duration: 0.9,
                  delay: 0.3 + index * 0.13,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute left-1/2 -top-[140px] z-0 flex -translate-x-1/2 flex-col items-center"
              >
                <div className="h-full w-[1px] bg-gradient-to-r from-[#A77B35] via-[#D8B56F] to-[#A77B35]" />

                <div className="h-[11px] w-[11px] shrink-0 rounded-full border-[2px] border-[#B88B3E] bg-[#FAF1E3] shadow-sm" />
              </motion.div>

              {/* Swinging product */}
              <SwingMotion active={isActive}>
                <motion.div
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{
                    y: "0%",
                    opacity: 1,
                  }}
                  transition={{
                    duration: 1.2,
                    delay: 0.35 + index * 0.15,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative z-10 w-full cursor-pointer"
                >
                  <Image
                    src={product.photo}
                    alt={product.title}
                    width={600}
                    height={700}
                    priority={index < 3}
                    sizes="(min-width: 768px) 20vw, 0px"
                    className="h-auto w-full object-contain drop-shadow-[0_20px_20px_rgba(73,42,22,0.13)]"
                  />
                </motion.div>
              </SwingMotion>
            </motion.div>
          );
        })}
      </div>

      

  
      {/* LEFT CONTENT */}
      

      <motion.div
        initial={{ opacity: 0, x: -35 }}
        animate={{
          opacity: activeProduct !== null ? 0.2 : 1,
          x: 0,
        }}
        transition={{ duration: 0.5 }}
        className="absolute z-50 left-0 top-[130px] w-full px-5 sm:px-8 md:w-[43%] md:px-10 lg:w-[38%] xl:w-[35%]"
      >
        <p className="text-[10px] font-medium uppercase tracking-[2px] text-[#92765F]">
          The festive edit
        </p>

        <h1 className={`mt-3   text-[55px] leading-[0.95] tracking-[-2px] text-[#321C16] sm:text-[66px] md:text-[65px] lg:text-[76px] font-[Georgia,serif]`}>
          Dressed for
          <br />
          <span className="font-normal italic text-[#BB791F]">
            {activeFestival}
          </span>
        </h1>

        <p className="mt-5 max-w-[360px] text-[13px] leading-6 text-[#817064] sm:text-base">
          Lamps lit, sweets made, everyone in their brightest silk.
        </p>

        {/* Festival tabs */}
        <div
          className="mt-8 flex lg:max-w-[390px] flex-wrap gap-2"
          role="tablist"
          aria-label="Choose a festival"
        >
          {festivals.map((festival) => {
            const isActive = activeFestival === festival.name;

            return (
              <button
                key={festival.name}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveFestival(festival.name);
                  closeProduct();
                }}
                className={`flex items-center gap-2 rounded-full border px-3 py-2 text-[11px] transition-all duration-300 sm:text-xs ${
                  isActive
                    ? "border-[#321C16] bg-[#321C16] text-white shadow-md"
                    : "border-[#DCCDBB] bg-white/20 text-[#49382F] hover:border-[#321C16] hover:bg-white/60"
                }`}
              >
                <span
                  className="h-3 w-3 shrink-0 rounded-full border-[3px]"
                  style={{
                    backgroundColor: festival.color,
                    borderColor: `${festival.color}55`,
                  }}
                />

                <span className="font-medium">{festival.name}</span>

                <span className="text-[10px] opacity-65">{festival.date}</span>
              </button>
            );
          })}
        </div>

        {/* CTA */}
        <Link
          href="/collections/all"
          className="group mt-7 inline-flex items-center gap-8 rounded-full bg-[#321C16] px-7 py-4 text-xs font-semibold text-white shadow-lg shadow-[#321C16]/10 transition-all duration-300 hover:bg-[#BB791F] sm:text-sm"
        >
          <span>Shop the {activeFestival} edit</span>

          <ArrowUpRight
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </Link>

        <p className="mt-5 text-[9px] uppercase tracking-[1.5px] text-[#92765F]">
          Discover the collection · Celebrate in style
        </p>
      </motion.div>

      {/* ================================== */}
      {/* DESKTOP PRODUCT DETAILS */}
      {/* ================================== */}

      <AnimatePresence mode="wait">
        {selectedProduct && (
          <BannerProductDetails
            key={selectedProduct.id}
            product={selectedProduct}
            onClose={closeProduct}
            selectedColor={selectedColor}
            setSelectedColor={setSelectedColor}
            selectedSize={selectedSize}
            setSelectedSize={setSelectedSize}
          />
        )}
      </AnimatePresence>

      {/* ================================== */}
      {/* MOBILE PRODUCT DETAILS */}
      {/* ================================== */}

      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 25 }}
            transition={{ duration: 0.35 }}
            className="absolute bottom-4 left-4 right-4 z-[60] rounded-[5px] bg-[#FFFCF7] p-4 shadow-[0_15px_60px_rgba(45,27,17,0.18)] md:hidden"
          >
            <button
              type="button"
              onClick={closeProduct}
              aria-label="Close product details"
              className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#F4EDE3]"
            >
              <X size={16} />
            </button>

            <p className="text-[9px] uppercase tracking-[2px] text-[#A18A73]">
              {selectedProduct.productName}
            </p>

            <h2 className="mt-1 max-w-[85%] font-serif text-[23px] leading-tight text-[#321C16]">
              {selectedProduct.title}
            </h2>

            <p className="mt-2 text-sm font-semibold text-[#321C16]">
              ৳{selectedProduct.price.toLocaleString("en-BD")}
            </p>

            <p className="mt-4 text-[10px] font-semibold uppercase tracking-wider text-[#574439]">
              Colour
            </p>

            <div className="mt-2 flex gap-3">
              {selectedProduct.colors.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setSelectedColor(color)}
                  aria-label={`Select color ${color}`}
                  className={`h-6 w-6 rounded-full border border-black/10 ${
                    selectedColor === color
                      ? "ring-1 ring-[#321C16] ring-offset-2"
                      : ""
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>

            <p className="mt-4 text-[10px] font-semibold uppercase tracking-wider text-[#574439]">
              Size
            </p>

            <div className="mt-2 flex flex-wrap gap-2">
              {selectedProduct.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`rounded-[3px] border px-3 py-2 text-[10px] ${
                    selectedSize === size
                      ? "border-[#321C16] bg-[#321C16] text-white"
                      : "border-[#E6DCCF] text-[#574439]"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>

            <Link
              href="/shop"
              className="mt-4 flex items-center justify-between rounded-[3px] bg-[#321C16] px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-white"
            >
              <span className="flex items-center gap-2">
                <ShoppingBag size={14} />
                Add to bag
              </span>

              <span>৳{selectedProduct.price.toLocaleString("en-BD")}</span>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Banner;
