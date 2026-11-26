
"use client";

import React from "react";
import Link from "next/link";
import {  ArrowUpRight } from "lucide-react";
import NavDecaration from "../navbar/NavDecaration";

const Footer = () => {
  const shopLinks = [
    { name: "Shop all", href: "/collections/all" },
    { name: "Ramadan", href: "/collections/ramadan" },
    { name: "Eid ul fitr", href: "/collections/eid" },
    { name: "Twinning", href: "/collections/twinning" },
    { name: "Formul", href: "#" },
    { name: "Wedding", href: "#" },
  ];

  return (
    <footer className="relative mt-20 overflow-hidden bg-[#3B1118] text-[#F5E8D0]">
      {/* Decorative Top */}
      <NavDecaration />

      <div className="Container mx-auto px-5 py-14 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">

          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <h2 className="font-serif text-5xl font-semibold tracking-[0.12em] md:text-6xl">
                TITAS
              </h2>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-7 text-[#D9C2A7]">
              Festive wear for little ones, stitched by hand.
            </p>

            {/* Social Links */}
            <div className="mt-7 flex items-center gap-3">
              <Link
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F5E8D0]/30 transition-all duration-300 hover:border-[#F5E8D0] hover:bg-[#F5E8D0] hover:text-[#3B1118]"
              >
                
                F
              </Link>
            </div>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4">
            <h3 className="font-serif text-2xl">
              Festival letters
            </h3>

            <p className="mt-4 max-w-sm text-sm leading-7 text-[#D9C2A7]">
              New festive edits a month before every festival, early access
              to the sale, and the last dates to order by.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-7 flex max-w-md items-center border-b border-[#F5E8D0]/50 pb-2"
            >
              <input
                type="email"
                required
                placeholder="Your email"
                aria-label="Your email"
                className="w-full bg-transparent py-3 text-sm text-[#F5E8D0] outline-none placeholder:text-[#D9C2A7]/70"
              />

              <button
                type="submit"
                className="group flex shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] transition-colors hover:text-[#D9B98B]"
              >
                Sign up
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>
            </form>
          </div>

          {/* Footer Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-4">

            {/* Shop */}
            <div>
              <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D9B98B]">
                Shop
              </p>

              <ul className="space-y-3">
                {shopLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#D9C2A7] transition-colors duration-300 hover:text-white"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Help */}
            <div>
              <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D9B98B]">
                Help
              </p>

              <ul className="space-y-3">
                <li>
                  <Link
                    href="/search"
                    className="text-sm text-[#D9C2A7] transition-colors hover:text-white"
                  >
                    Search
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-sm text-[#D9C2A7] transition-colors hover:text-white"
                  >
                    Contact us
                  </Link>
                </li>
              </ul>
            </div>

            {/* About */}
            <div className="col-span-2 sm:col-span-1">
              <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D9B98B]">
                TITAS
              </p>

              <p className="text-sm leading-7 text-[#D9C2A7]">
                Stitched by hand by artisans in Jaipur and Lucknow.
                Write to us any time.
              </p>

              <a
                href="mailto:hello@titas.example"
                className="mt-3 inline-block text-sm underline underline-offset-4 transition-colors hover:text-white"
              >
                Email us
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-16 flex flex-col gap-4 border-t border-[#F5E8D0]/20 pt-6 text-xs text-[#D9C2A7] sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} TITAS. All rights reserved.</span>

          <a
            href="mailto:hello@titas.example"
            className="transition-colors hover:text-white"
          >
            hello@titas.example
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
