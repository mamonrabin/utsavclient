"use client";

import Link from "next/link";
import { UserRound} from "lucide-react";
import { bodoniModa } from "@/app/font";
import MobileNav from "./MobileNav";
import SideCartBar from "../cart/SideCartBar";
import SearchSheet from "../search/SearchSheet";

const navLinks = [
  { name: "Shop all", href: "/collections/all" },
  { name: "Ramadan", href: "/collections/ramadan" },
  { name: "Eid ul fitr", href: "/collections/eid" },
  { name: "Twinning", href: "/collections/twinning" },
];

const Navbar = () => {
  return (
     <header className="sticky top-0 z-[99] w-full bg-[#FBF4E9] text-[#29201C]">
      <div className="relative z-[99] mx-auto flex h-[70px] items-center justify-between border-b border-[#E9DFD1] site_container">
        {/* Left Navigation */}
        <div className="flex items-center gap-7">
          
          <MobileNav/>

          <nav className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-[14px] font-semibold text-[#514740] transition-colors hover:text-[#B78335]"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        {/* Center Logo */}
        <Link
          href="/"
          className="absolute left-1/2 flex -translate-x-1/2 items-center gap-4"
        >
          <span className="relative flex  w-6 items-center">
            <span className="h-px w-full bg-[#BD8736]" />
            <span className="absolute right-0 h-[5px] w-[5px] rotate-45 bg-[#BD8736]" />
          </span>

          <span
            className={`md:text-[27px] text-[20px] font-normal tracking-[8px] sm:text-[29px] font-["Bodoni_Moda",_Didot,_Georgia,_serif]`}
          >
            TITAS
          </span>

          <span className="relative flex w-6 items-center">
            <span className="h-px w-full bg-[#BD8736]" />
            <span className="absolute left-0 h-[5px] w-[5px] rotate-45 bg-[#BD8736]" />
          </span>
        </Link>

        {/* Right Icons */}
        <div className="flex items-center gap-2 sm:gap-7">
          {/* <Link href="/search" aria-label="Search">
            <Search size={18} strokeWidth={1.5} />
          </Link> */}

          <SearchSheet/>

          <Link href="/account/login" aria-label="Account">
            <UserRound size={18} strokeWidth={1.5} />
          </Link>

          <SideCartBar/>
        </div>
      </div>

   
    </header>
  );
};

export default Navbar;
