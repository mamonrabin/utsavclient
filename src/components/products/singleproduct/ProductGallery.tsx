"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

type ProductImage = {
  color: string;
  src: string;
  swatch: string;
};

type ProductGalleryProps = {
  images: ProductImage[];
  selectedColor: string;
};

const ProductGallery = ({ images, selectedColor }: ProductGalleryProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const currentIndex = images.findIndex(
    (image) => image.color === selectedColor,
  );

  const activeImage = images[currentIndex >= 0 ? currentIndex : 0];

  const goToPrevious = () => {
    setActiveIndex((current) =>
      current === 0 ? images.length - 1 : current - 1,
    );
  };

  const goToNext = () => {
    setActiveIndex((current) =>
      current === images.length - 1 ? 0 : current + 1,
    );
  };

  return (
    <>
      <div className="flex flex-col-reverse gap-4">
        {/* Thumbnails */}
        <div className="flex  gap-3 sm:w-[90px]">
          {images.map((image, index) => (
            <button
              key={image.color}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`View ${image.color} image`}
              className={`relative aspect-[3/4] w-[65px] shrink-0 overflow-hidden border bg-[#F5EBDD] p-1 transition sm:w-full ${
                activeImage.color === image.color
                  ? "border-[#E5C99B] ring-1 ring-[#3B1118] ring-offset-2"
                  : "border-[#E5C99B]/60 opacity-65 hover:opacity-100"
              }`}
            >
              <div className="relative h-full w-full overflow-hidden bg-gradient-to-b from-[#F1E5D1] to-[#F7F0E4]">
                <Image
                  src={image.src}
                  alt={`Noor Anarkali ${image.color}`}
                  fill
                  unoptimized
                  sizes="90px"
                  className="object-contain p-1"
                />
              </div>
            </button>
          ))}
        </div>

        {/* Main Image - Double Arch Design */}
        <div className="min-w-0 flex-1">
          {/* Outer Arch */}
          <div className="relative overflow-hidden rounded-t-[999px] rounded-b-[80px] border border-[#E5C99B] bg-[#F5EBDD] p-[7px] sm:p-2">
            {/* Inner Arch */}
            <div
              onClick={() => {
                setActiveIndex(currentIndex >= 0 ? currentIndex : 0);
                setIsOpen(true);
              }}
              className="
          group relative aspect-[4/5]
          cursor-zoom-in overflow-hidden
          rounded-t-[999px] rounded-b-[80px]
          border border-[#E5C99B]
          bg-gradient-to-b from-[#F1E5D1] to-[#F7F0E4]
        "
            >
              <Image
                key={activeImage.src}
                src={activeImage.src}
                alt={`Noor Anarkali in ${activeImage.color}`}
                fill
                priority
                unoptimized
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="
            object-contain object-bottom
            p-5 sm:p-8
            transition-transform duration-700 ease-out
            group-hover:scale-105
          "
              />

              {/* Category */}
              <span className="absolute bottom-5 left-5 bg-[#F8F2E8]/90 px-4 py-2 text-[9px] uppercase tracking-[0.2em] text-[#3B1118]">
                Anarkalis
              </span>

              {/* Zoom Label */}
              <span className="absolute right-5 top-5 text-[9px] uppercase tracking-[0.18em] text-[#3B1118]/60">
                Click to expand +
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Image gallery modal */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1D1011]/95 p-4"
          onClick={() => setIsOpen(false)}
        >
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close gallery"
            className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center border border-white/20 text-white transition hover:bg-white hover:text-[#3B1118]"
          >
            <X size={20} />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              goToPrevious();
            }}
            aria-label="Previous image"
            className="absolute left-3 z-10 flex h-10 w-10 items-center justify-center border border-white/20 text-white transition hover:bg-white hover:text-[#3B1118] sm:left-8"
          >
            <ArrowLeft size={18} />
          </button>

          <div
            className="relative h-[75vh] w-full max-w-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              key={activeIndex}
              src={images[activeIndex].src}
              alt={`Noor Anarkali in ${images[activeIndex].color}`}
              fill
              unoptimized
              sizes="90vw"
              className="object-contain"
            />

            <p className="absolute bottom-[-35px] left-0 right-0 text-center text-[10px] uppercase tracking-[0.25em] text-white/70">
              {images[activeIndex].color} — {activeIndex + 1} / {images.length}
            </p>
          </div>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              goToNext();
            }}
            aria-label="Next image"
            className="absolute right-3 z-10 flex h-10 w-10 items-center justify-center border border-white/20 text-white transition hover:bg-white hover:text-[#3B1118] sm:right-8"
          >
            <ArrowRight size={18} />
          </button>
        </div>
      )}
    </>
  );
};

export default ProductGallery;
