import MailingList from "@/components/MailingList";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">

      {/* HEADER */}
      <header className="bg-[#355E4C] border-b-2 border-[#A17340]">
        <div className="max-w-7xl mx-auto px-6 py-4">

          <a href="/" aria-label="Kilmacanogue Heritage homepage">
            <Image
              src="/images/Parchment logo.png"
              alt="Kilmacanogue Heritage"
              width={320}
              height={102}
              className="h-14 w-auto"
              priority
            />
          </a>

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
                Explore the history, heritage and memories of Kilmacanogue through interactive maps, historic photographs and stories from the community.
              </p>

            </div>

            {/* RIGHT: MAILING LIST */}
            <MailingList />

          </div>

        </div>

      </section>

      {/* FOOTER */}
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
              <span className="block md:inline">County Wicklow, Ireland</span>
            </p>

            {/* RIGHT: LINKS */}
            <nav aria-label="Footer navigation" className="flex gap-6 text-sm">

              <a
                href="mailto:info@kilmacanogueheritage.ie"
                className="hover:text-[#D5B58A] transition-colors"
              >
                Contact
              </a>

              <a
                href="/privacy-policy"
                className="text-sm text-[#F5F0E6] hover:underline"
              >
                Privacy Policy
              </a>

            </nav>

          </div>

        </div>
      </footer>

    </main>
  );
}