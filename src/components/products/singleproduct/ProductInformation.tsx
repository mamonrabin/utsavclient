"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronDown,
  CreditCard,
  Minus,
  Plus,
  Ruler,
  Truck,
} from "lucide-react";

type ProductInformationProps = {
  selectedColor: string;
  onColorChange: (color: string) => void;
};

const colors = [
  { name: "Wine", value: "#7C1D32" },
  { name: "Emerald", value: "#146B45" },
  { name: "Blush", value: "#E8A7B6" },
];

const sizes = ["3–4 Y", "4–5 Y", "5–6 Y", "6–7 Y", "7–8 Y", "8–9 Y", "9–10 Y"];

const ProductInformation = ({
  selectedColor,
  onColorChange,
}: ProductInformationProps) => {
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [showSizeChart, setShowSizeChart] = useState(false);
  const [pincode, setPincode] = useState("");
  const [deliveryMessage, setDeliveryMessage] = useState("");
  const [added, setAdded] = useState(false);

  const handleAddToBag = () => {
    if (!selectedSize) return;

    // Connect your cart API or global cart store here.
    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 2500);
  };

  const handleDeliveryCheck = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!pincode.trim()) {
      setDeliveryMessage("Please enter your postal code.");
      return;
    }

    setDeliveryMessage("Please contact us to confirm delivery availability.");
  };

  return (
    <section className="lg:sticky lg:top-8">
      {/* Breadcrumb */}
      <nav className="mb-8 flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-[#A17C70]">
        <Link href="/" className="transition hover:text-[#3B1118]">
          UTSAV
        </Link>
        <span>/</span>
        <Link href="/shop" className="transition hover:text-[#3B1118]">
          Shop
        </Link>
        <span>/</span>
        <span className="text-[#3B1118]">Noor Anarkali</span>
      </nav>

      {/* Title */}
      <div>
        <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.25em] text-[#A17C70]">
          Anarkalis
        </p>

        <h1 className="font-['Bodoni_Moda',_Didot,_Georgia,_serif] text-4xl leading-tight sm:text-5xl">
          Noor Anarkali
        </h1>

        <div className="mt-5 flex flex-wrap items-center gap-4">
          <p className="text-xl font-medium">৳3,990</p>

          <span className="border border-[#3B1118]/20 px-3 py-1 text-[9px] uppercase tracking-[0.15em] text-[#80675D]">
            Ships in 5 days
          </span>
        </div>
      </div>

      {/* Description */}
      <p className="mt-6 max-w-lg text-[12px] leading-7 text-[#80675D]">
        Twelve panels of silk that flare when she spins, with a yoke embroidered
        in gold zardozi and a matching dupatta.
      </p>

      <div className="my-7 border-t border-[#3B1118]/15" />

      {/* Color selection */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em]">
            Color:{" "}
            <span className="font-normal text-[#80675D]">{selectedColor}</span>
          </p>
        </div>

        <div className="flex items-center gap-4">
          {colors.map((color) => (
            <button
              key={color.name}
              type="button"
              onClick={() => {
                onColorChange(color.name);
                setAdded(false);
              }}
              aria-label={`Select ${color.name}`}
              aria-pressed={selectedColor === color.name}
              className={`flex h-9 w-9 items-center justify-center rounded-full transition ${
                selectedColor === color.name
                  ? "ring-1 ring-[#3B1118] ring-offset-[3px]"
                  : "hover:ring-1 hover:ring-[#3B1118]/40 hover:ring-offset-2"
              }`}
              style={{ backgroundColor: color.value }}
            >
              {selectedColor === color.name && (
                <Check size={15} className="text-white drop-shadow" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Size selection */}
      <div className="mt-8">
        <div className="mb-4 flex items-center justify-between gap-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em]">
            Select size
          </p>

          <button
            type="button"
            onClick={() => setShowSizeChart(!showSizeChart)}
            className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.12em] text-[#A17C70] underline underline-offset-4 transition hover:text-[#3B1118]"
          >
            <Ruler size={13} />
            Size chart
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
          {sizes.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => {
                setSelectedSize(size);
                setAdded(false);
              }}
              aria-pressed={selectedSize === size}
              className={`border px-2 py-3 text-[10px] transition ${
                selectedSize === size
                  ? "border-[#3B1118] bg-[#3B1118] text-[#F8F2E8]"
                  : "border-[#3B1118]/20 bg-transparent hover:border-[#3B1118]"
              }`}
            >
              {size}
            </button>
          ))}
        </div>

        {!selectedSize && (
          <p className="mt-3 text-[10px] text-[#A17C70]">
            Please select a size before adding to your bag.
          </p>
        )}

        {/* Size chart */}
        {showSizeChart && (
          <div className="mt-5 border border-[#3B1118]/15 bg-[#FBF8F2] p-4">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-serif text-xl">Size guide</h3>

              <button
                type="button"
                onClick={() => setShowSizeChart(false)}
                className="text-[10px] uppercase tracking-wider underline"
              >
                Close
              </button>
            </div>

            <p className="mb-3 text-[10px] leading-5 text-[#80675D]">
              Ages are a guide. For the best fit, please check the garment
              measurements before ordering.
            </p>

            <div className="grid grid-cols-2 gap-2 text-[10px]">
              {sizes.map((size) => (
                <div
                  key={size}
                  className="flex justify-between border-b border-[#3B1118]/10 py-2"
                >
                  <span>{size}</span>
                  <span className="text-[#9B756B]">Available</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Quantity and Add to Bag */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <div className="flex h-12 w-full items-center justify-between border border-[#3B1118]/25 sm:w-[125px]">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            className="flex h-full w-10 items-center justify-center transition hover:bg-[#3B1118]/5"
          >
            <Minus size={14} />
          </button>

          <span className="text-xs tabular-nums">{quantity}</span>

          <button
            type="button"
            onClick={() => setQuantity((q) => q + 1)}
            aria-label="Increase quantity"
            className="flex h-full w-10 items-center justify-center transition hover:bg-[#3B1118]/5"
          >
            <Plus size={14} />
          </button>
        </div>

        <button
          type="button"
          onClick={handleAddToBag}
          disabled={!selectedSize}
          className="group flex h-12 sm:flex-1 items-center justify-between bg-[#3B1118] px-5 text-[#F8F2E8] transition hover:bg-[#63303A] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">
            {added ? "Added to bag" : "Add to bag"}
          </span>

          <span className="flex items-center gap-2 text-xs">
            {added ? <Check size={16} /> : <ArrowRight size={16} />}
          </span>
        </button>
      </div>

      {added && (
        <p className="mt-3 text-[10px] text-[#71815F]">
          Your selection is ready. Connect your cart store to save this item.
        </p>
      )}

      <div className="md:mt-6 mt-4 border-2 hover:bg-[#1B7A45] hover:text-white duration-300 cursor-pointer text-[#1B7A45] border-[#1B7A45] rounded text-center text-base font-semibold py-3">
        <button className="cursor-pointer">Order on WhatsApp</button>
      </div>

      {/* Delivery and benefits */}
      <div className="mt-8 space-y-4 border-y border-[#3B1118]/15 py-6">
        <div className="flex items-center gap-3 text-[11px] text-[#80675D]">
          <CreditCard size={17} strokeWidth={1.4} />
          Cash on delivery available
        </div>

        <div className="flex items-center gap-3 text-[11px] text-[#80675D]">
          <Truck size={17} strokeWidth={1.4} />
          Easy 7-day size exchange
        </div>
      </div>

      {/* Delivery checker */}
      <form onSubmit={handleDeliveryCheck} className="mt-7">
        <label
          htmlFor="pincode"
          className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em]"
        >
          <Truck size={15} />
          Check delivery availability
        </label>

        <div className="flex border border-[#3B1118]/25">
          <input
            id="pincode"
            type="text"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={10}
            value={pincode}
            onChange={(e) => {
              setPincode(e.target.value);
              setDeliveryMessage("");
            }}
            placeholder="Enter your postal code"
            className="min-w-0 flex-1 bg-transparent px-4 py-3 text-xs outline-none placeholder:text-[#B29C91]"
          />

          <button
            type="submit"
            className="flex items-center gap-2 px-5 text-[9px] font-semibold uppercase tracking-[0.15em] transition hover:bg-[#3B1118] hover:text-[#F8F2E8]"
          >
            Check
            <ArrowRight size={13} />
          </button>
        </div>

        {deliveryMessage && (
          <p className="mt-2 text-[10px] text-[#9B756B]">{deliveryMessage}</p>
        )}
      </form>

      {/* Product details */}
      <div className="mt-8 border-t border-[#3B1118]/15 pt-5">
        <details className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between py-2 text-[10px] font-semibold uppercase tracking-[0.16em]">
            Product details
            <ChevronDown
              size={15}
              className="transition-transform group-open:rotate-180"
            />
          </summary>

          <div className="space-y-3 pb-4 pt-3 text-[11px] text-[#80675D]">
            <div className="flex justify-between gap-4">
              <span>Fabric</span>
              <span className="text-right">Silk-blend</span>
            </div>

            <div className="flex justify-between gap-4">
              <span>Embroidery</span>
              <span className="text-right">Gold zardozi yoke</span>
            </div>

            <div className="flex justify-between gap-4">
              <span>Border</span>
              <span className="text-right">Tissue border</span>
            </div>
          </div>
        </details>
      </div>
    </section>
  );
};

export default ProductInformation;
