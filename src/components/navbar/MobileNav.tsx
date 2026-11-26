"use client";

import Link from "next/link";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

import {
  X,
  Search,
  UserRound,
  MessageCircle,
  TextAlignJustifyEnd,
} from "lucide-react";

const navLinks = [
  { name: "Shop all", href: "/collections/all" },
  { name: "Ramadan", href: "/collections/ramadan" },
  { name: "Eid ul fitr", href: "/collections/eid" },
  { name: "Twinning", href: "/collections/twinning" },
  { name: "Formul", href: "#" },
  { name: "Wedding", href: "#" },
];

const MobileNav = () => {
  return (
    <Sheet>
      {/* Menu Trigger */}
      <SheetTrigger>
        <div
          className="flex items-center gap-2 cursor-pointer"
          aria-label="Open menu"
        >
          {/* <Menu size={21} strokeWidth={1.5} /> */}
          <TextAlignJustifyEnd size={21} strokeWidth={1.5} />

          <span className="hidden text-[11px] font-medium uppercase tracking-[2px] sm:block">
            Menu
          </span>
        </div>
      </SheetTrigger>

      {/* Menu Drawer */}
      <SheetContent
        side="left"
        className="hide-scrollbar z-[999] w-full max-w-full overflow-y-auto border-none bg-[#3B1016] p-0 text-[#F5E8D0] sm:max-w-[440px] [&>button]:hidden"
      >
        <SheetHeader className="sr-only">
          <SheetTitle>TITAS Menu</SheetTitle>
          <SheetDescription>
            Explore our festive clothing collections.
          </SheetDescription>
        </SheetHeader>

        <div className="flex h-full flex-col overflow-y-scroll hide-scrollbar px-7 pt-6 pb-6">
          {/* Top Header */}
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="font-serif text-[26px] tracking-[7px] text-[#C99A50]"
            >
              TITAS
            </Link>

            <SheetClose>
              <div
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#80605A] transition-colors hover:bg-white/10"
              >
                <X size={19} strokeWidth={1.4} />
              </div>
            </SheetClose>
          </div>

          {/* Navigation Links */}
          <nav className="mt-10 flex flex-col hide-scrollbar">
            {navLinks.map((link) => (
              <SheetClose key={link.name}>
                <Link
                  href={link.href}
                  className="group flex items-center gap-4 border-b border-[#654047]/70 py-[9px] transition-colors"
                >
                  <span className="text-[11px] text-[#C99A50] transition-transform group-hover:translate-x-1">
                    ◆
                  </span>

                  <span className="font-serif text-[34px] leading-[1.35] tracking-[-0.5px] text-[#F5E8D0] transition-colors group-hover:text-[#C99A50]">
                    {link.name}
                  </span>
                </Link>
              </SheetClose>
            ))}
          </nav>

          {/* Footer */}
          <div className="mt-7">
            <p className="max-w-[340px] text-[13px] leading-[1.7] text-[#C5AA9B]">
              Festive wear for little ones, stitched by hand in Jaipur and
              Lucknow.
            </p>

            {/* WhatsApp Button */}
            <Link
              href="https://wa.me/910000000000?text=Hi%21+I+have+a+question+about+your+outfits."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-3 rounded-full bg-[#168447] px-5 py-3 text-[13px] font-medium text-white transition-colors hover:bg-[#116D39]"
            >
              <MessageCircle size={17} strokeWidth={1.8} />
              Chat with us
            </Link>

            {/* Bottom Links */}
            <div className="mt-8 flex items-center gap-7">
              <SheetClose>
                <Link
                  href="/search"
                  className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[1.5px] text-[#C5AA9B] hover:text-white"
                >
                  <Search size={14} />
                  Search
                </Link>
              </SheetClose>

              <SheetClose>
                <Link
                  href="/account"
                  className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[1.5px] text-[#C5AA9B] hover:text-white"
                >
                  <UserRound size={14} />
                  Log in
                </Link>
              </SheetClose>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
