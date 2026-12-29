"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navigation = [
  { label: "Map", href: "/map" },
  { label: "Explore", href: "/explore" },
  { label: "About", href: "/about" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#355E4C] border-b-2 border-[#A17340] text-[#F6F1E8]">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* KH LOGO */}
        <Link
          href="/"
          aria-label="Kilmacanogue Heritage homepage"
        >
          <Image
            src="/images/Parchment logo.png"
            alt="Kilmacanogue Heritage"
            width={320}
            height={102}
            className="h-14 w-auto"
            priority
          />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-8"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={
                pathname === item.href ? "page" : undefined
              }
              className={`text-base transition-colors hover:text-[#D5B58A] ${
                pathname === item.href
                  ? "border-b-2 border-[#A17340] pb-1 font-semibold"
                  : "border-b-2 border-transparent pb-1"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-site-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden rounded-md p-2 hover:bg-white/10 transition-colors"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {menuOpen ? (
              <path d="M6 6L18 18M18 6L6 18" />
            ) : (
              <path d="M4 6H20M4 12H20M4 18H20" />
            )}
          </svg>
        </button>

      </div>

      {/* MOBILE NAVIGATION */}
      {menuOpen && (
        <nav
          id="mobile-site-navigation"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-white/15 px-6 py-4"
        >
          <div className="flex flex-col gap-2">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                aria-current={
                  pathname === item.href ? "page" : undefined
                }
                className={`rounded-md px-3 py-3 transition-colors hover:bg-white/10 ${
                  pathname === item.href
                    ? "bg-white/10 font-semibold"
                    : ""
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}