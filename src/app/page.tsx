import MailingList from "@/components/MailingList";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import SiteFooter from "@/components/site/SiteFooter";


export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">

      {/* HEADER */}
      <header className="bg-[#355E4C] border-b-2 border-[#A17340]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-6">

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

          {/* LANDING PAGE NAVIGATION */}
          {siteConfig.showAbout && (
            <nav
              aria-label="Main navigation"
              className="shrink-0"
            >
              <Link
                href="/about"
                className="text-base text-[#F6F1E8] transition-colors hover:text-[#D5B58A]"
              >
                About
              </Link>
            </nav>
          )}

        </div>
      </header>


      {/* FULL-SCREEN HERO */}
      <section className="relative flex-1 min-h-[calc(100svh-90px)] flex items-center">

        {/* Background satellite map */}
        <Image
          src="/images/kh-landing-map.png"
          alt="Satellite map of Kilmacanogue and the surrounding landscape, County Wicklow"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/50" />

        {/* Hero content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-16">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* LEFT: TITLE AND SUBTITLE */}
            <div className="text-[#F6F1E8]">

              <h1 className="font-serif text-4xl md:text-6xl font-bold leading-tight mb-6">
                Connecting Places, People & History
              </h1>

              <p className="text-lg md:text-xl leading-relaxed max-w-xl">
                Discover a new digital heritage initiative bringing together
                the history, places and memories of Kilmacanogue through
                interactive mapping, historical research, photographs and
                stories from the community.
              </p>

            </div>

            {/* RIGHT: MAILING LIST */}
            <MailingList />

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <SiteFooter />

    </main>
  );
}