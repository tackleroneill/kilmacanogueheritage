"use client";

import Image from "next/image";
import Link from "next/link";

type MapNavigationProps = {
  onResetMap: () => void;
};

export default function MapNavigation({
  onResetMap,
}: MapNavigationProps) {
  return (
    <>
      {/* DESKTOP NAVIGATION */}
      <nav
        aria-label="Map navigation"
        className="hidden md:flex fixed left-0 top-0 bottom-0 z-30 w-16 flex-col items-center bg-[#355E4C] border-r-2 border-[#A17340] px-1 py-5 shadow-xl"
      >
        {/* KH PIN */}
        <button
          type="button"
          onClick={onResetMap}
          title="Return to Kilmacanogue"
          aria-label="Return to Kilmacanogue"
          className="rounded-lg p-1 transition-colors hover:bg-white/10"
        >
          <Image
            src="/images/KH-pin.png"
            alt=""
            width={46}
            height={46}
            unoptimized
            className="h-auto w-[46px] object-contain"
            />
        </button>

        {/* BOTTOM NAVIGATION */}
        <div className="mt-auto flex flex-col items-center gap-6">
          <Link
            href="/explore"
            title="Explore heritage"
            aria-label="Explore heritage"
            className="rounded-lg p-2 transition-colors hover:bg-white/10"
          >
            <Image
              src="/images/KH-explore.png"
              alt=""
              width={28}
              height={28}
            />
          </Link>

          <Link
            href="/about"
            title="About Kilmacanogue Heritage"
            aria-label="About Kilmacanogue Heritage"
            className="rounded-lg p-2 transition-colors hover:bg-white/10"
          >
            <Image
              src="/images/KH-about.png"
              alt=""
              width={28}
              height={28}
            />
          </Link>
        </div>
      </nav>

      {/* MOBILE NAVIGATION */}
      <nav
        aria-label="Mobile map navigation"
        className="
          md:hidden
          fixed bottom-0 left-0 right-0
          z-30
          h-16
          flex items-center justify-around
          bg-[#355E4C]
          border-t-2
          border-[#A17340]
          px-3
          shadow-xl
        "
      >
        <button
          type="button"
          onClick={onResetMap}
          aria-label="Return to Kilmacanogue"
          className="rounded-lg p-1"
        >
          <Image
            src="/images/KH-pin.png"
            alt=""
            width={30}
            height={30}
            unoptimized
          />
        </button>

        <Link
          href="/explore"
          aria-label="Explore heritage"
          className="rounded-lg p-2"
        >
          <Image
            src="/images/KH-explore.png"
            alt=""
            width={28}
            height={28}
          />
        </Link>

        <Link
          href="/about"
          aria-label="About Kilmacanogue Heritage"
          className="rounded-lg p-2"
        >
          <Image
            src="/images/KH-about.png"
            alt=""
            width={28}
            height={28}
          />
        </Link>
      </nav>
    </>
  );
}