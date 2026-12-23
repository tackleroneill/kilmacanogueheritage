"use client";

import { useState } from "react";

export default function MapSearch() {
  const [query, setQuery] = useState("");

  return (
    <div
      className="
        fixed z-40
        top-4 left-4 right-4
        md:left-20 md:right-auto md:w-[380px]
      "
    >
      <div
        className="
          flex items-center gap-3
          rounded-xl
          bg-[#F6F1E8]
          px-4 py-3
          shadow-lg
          border border-[#355E4C]/10
        "
      >
        {/* SEARCH ICON */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#355E4C"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="shrink-0"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>

        {/* SEARCH INPUT */}
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search Kilmacanogue Heritage"
          aria-label="Search Kilmacanogue Heritage"
          className="
            w-full min-w-0
            bg-transparent
            text-[#2E3944]
            placeholder:text-[#757575]
            outline-none
            text-sm
          "
        />
      </div>
    </div>
  );
}