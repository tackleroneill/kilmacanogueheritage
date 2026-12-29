import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="bg-[#2E3944] border-t-2 border-[#A17340] text-[#F6F1E8]">
      <div className="max-w-7xl mx-auto px-6 py-6">

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">

          {/* LEFT: BRAND */}
          <div>
            <p className="font-serif text-lg font-semibold">
              Kilmacanogue Heritage
            </p>

            <p className="text-sm text-[#F6F1E8]/70">
              Mapping the stories of place.
            </p>
          </div>

          {/* CENTRE: COPYRIGHT */}
          <p className="text-sm text-[#F6F1E8]/70">
            © 2026 Kilmacanogue Heritage
            <span className="hidden md:inline"> · </span>
            <span className="block md:inline">
              County Wicklow, Ireland
            </span>
          </p>

          {/* RIGHT: LINKS */}
          <nav
            aria-label="Footer navigation"
            className="flex gap-6 text-sm"
          >
            <a
              href="mailto:info@kilmacanogueheritage.ie"
              className="hover:text-[#D5B58A] transition-colors"
            >
              Contact
            </a>

            <Link
              href="/privacy-policy"
              className="hover:text-[#D5B58A] transition-colors"
            >
              Privacy Policy
            </Link>
          </nav>

        </div>

      </div>
    </footer>
  );
}