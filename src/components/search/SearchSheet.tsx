"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { Search, ArrowUpRight, X, Sparkles, TrendingUp } from "lucide-react";

const popularSearches = [
  "Diwali",
  "Kurta Sets",
  "Lehengas",
  "Twinning",
  "Jacket Sets",
  "Anarkali",
];

const products = [
  "Phoolbagh Kurta Set",
  "Navy Bandi Jacket Set",
  "Gulabi Lehenga Set",
  "Chandni Anarkali",
  "Noor Aurakali",
  "Shehzada Sherwani Set",
  "Ranak Kurta Pyjama",
];

const SearchSheet = () => {
  const router = useRouter();

  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const suggestions = useMemo(() => {
    if (!query.trim()) return [];

    return products.filter((product) =>
      product.toLowerCase().includes(query.toLowerCase()),
    );
  }, [query]);

  const handleSearch = (value = query) => {
    const searchValue = value.trim();

    if (!searchValue) return;

    setOpen(false);
    router.push(`/search?q=${encodeURIComponent(searchValue)}`);
  };

  const clearSearch = () => setQuery("");

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      {/* Search Trigger */}
      <SheetTrigger>
        <p
          aria-label="Search products"
          className="group flex h-9 w-9 items-center justify-center text-[#3B1118] transition-colors cursor-pointer"
        >
          <Search
            size={18}
            strokeWidth={1.5}
            className="transition-transform duration-300 group-hover:scale-110"
          />
        </p>
      </SheetTrigger>

      {/* Search Sheet */}
      <SheetContent
        side="right"
        className="w-full! z-[999] border-l border-[#D9C2A7]/50 bg-[#F8F2E8] p-0 text-[#3B1118] sm:max-w-[480px]"
      >
        {/* Header */}
        <SheetHeader className="border-b border-[#D9C2A7]/50 px-6 py-6 text-left">
          <div className="flex items-center justify-between">
            <div>
              <SheetTitle className="font-serif text-3xl font-normal tracking-tight text-[#3B1118]">
                Discover
              </SheetTitle>

              <SheetDescription className="mt-1 text-xs text-[#8B7460]">
                Find something beautiful for every celebration.
              </SheetDescription>
            </div>
          </div>
        </SheetHeader>

        <div className="hide-scrollbar h-[calc(100vh-105px)] overflow-y-auto px-6 py-7">
          {/* Search Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSearch();
            }}
          >
            <div className="group flex items-center rounded-full border border-[#D9C2A7] bg-[#F4EBDD] px-4 transition-all duration-300 focus-within:border-[#B88A43] focus-within:shadow-[0_4px_20px_rgba(59,17,24,0.06)]">
              <Search
                size={18}
                strokeWidth={1.5}
                className="shrink-0 text-[#8B7460]"
              />

              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search festive outfits..."
                className="h-[52px] min-w-0 flex-1 bg-transparent px-3 font-serif text-[15px] text-[#3B1118] outline-none placeholder:text-[#9C8571]"
              />

              {query && (
                <button
                  type="button"
                  onClick={clearSearch}
                  aria-label="Clear search"
                  className="mr-2 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#8B7460] hover:bg-[#E8DCCB]"
                >
                  <X size={15} />
                </button>
              )}

              <button
                type="submit"
                aria-label="Submit search"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#3B1118] text-[#F5E8D0] transition hover:bg-[#57202A]"
              >
                <ArrowUpRight size={17} />
              </button>
            </div>
          </form>

          {/* Live Suggestions */}
          {query.trim() && (
            <div className="mt-7">
              <p className="mb-4 text-[9px] uppercase tracking-[0.2em] text-[#8B7460]">
                Search suggestions
              </p>

              {suggestions.length > 0 ? (
                <div className="space-y-1">
                  {suggestions.map((product) => (
                    <button
                      key={product}
                      type="button"
                      onClick={() => handleSearch(product)}
                      className="flex w-full items-center justify-between border-b border-[#D9C2A7]/40 py-3 text-left transition hover:text-[#B88A43]"
                    >
                      <span className="font-serif text-[15px]">{product}</span>

                      <ArrowUpRight size={15} />
                    </button>
                  ))}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => handleSearch()}
                  className="flex w-full items-center gap-3 py-3 text-left text-sm text-[#8B7460] hover:text-[#3B1118]"
                >
                  <Search size={15} />

                  <span>Search for &quot;{query}&quot;</span>

                  <ArrowUpRight size={15} className="ml-auto" />
                </button>
              )}
            </div>
          )}

          {/* Popular Searches */}
          {!query.trim() && (
            <>
              <div className="mt-9">
                <div className="mb-4 flex items-center gap-2">
                  <TrendingUp size={14} className="text-[#B88A43]" />

                  <p className="text-[9px] uppercase tracking-[0.2em] text-[#8B7460]">
                    Trending searches
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {popularSearches.map((item, index) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => handleSearch(item)}
                      className="group flex items-center gap-2 rounded-full border border-[#D9C2A7] px-4 py-2.5 text-[11px] text-[#3B1118] transition-all duration-300 hover:border-[#3B1118] hover:bg-[#3B1118] hover:text-[#F5E8D0]"
                    >
                      {index === 0 && (
                        <Sparkles
                          size={12}
                          className="text-[#B88A43] group-hover:text-[#F5E8D0]"
                        />
                      )}

                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* Decorative Banner */}
              <div className="relative mt-10 overflow-hidden border border-[#D9C2A7]/70 bg-[#EFE4D2] p-6">
                <div className="absolute -right-5 -top-5 h-24 w-24 rounded-full border border-[#C8A66B]/30" />

                <p className="text-[9px] uppercase tracking-[0.25em] text-[#8B7460]">
                  Made for moments
                </p>

                <h3 className="mt-3 font-serif text-2xl leading-tight text-[#3B1118]">
                  Little outfits.
                  <br />
                  Big celebrations.
                </h3>

                <p className="mt-3 max-w-[230px] text-[11px] leading-5 text-[#8B7460]">
                  Explore timeless festive pieces made for memories that last.
                </p>

                <button
                  type="button"
                  onClick={() => handleSearch("Festive Collection")}
                  className="mt-5 inline-flex items-center gap-2 border-b border-[#3B1118] pb-1 text-[9px] uppercase tracking-[0.15em] text-[#3B1118]"
                >
                  Explore collection
                  <ArrowUpRight size={13} />
                </button>
              </div>

              {/* Footer Note */}
              <div className="mt-8 flex items-center justify-center gap-2">
                <Sparkles size={12} className="text-[#B88A43]" />

                <p className="font-serif text-xs italic text-[#8B7460]">
                  A little tradition. A lot of love.
                </p>

                <Sparkles size={12} className="text-[#B88A43]" />
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default SearchSheet;
