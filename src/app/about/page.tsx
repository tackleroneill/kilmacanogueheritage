import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteLayout from "@/components/site/SiteLayout";
import MailingList from "@/components/MailingList";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "About | Kilmacanogue Heritage",
  description:
    "Discover the purpose, approach and ambitions of Kilmacanogue Heritage, an independent digital heritage initiative in County Wicklow, Ireland.",
};

export default function AboutPage() {
  return (
    <SiteLayout>

      {/* ABOUT HERO */}
        <section className="relative min-h-[340px] md:min-h-[440px] lg:min-h-[480px] flex items-end border-b-2 border-[#A17340]">

        {/* BACKGROUND PHOTOGRAPH */}
        <Image
            src="/images/about-kilmacanogue-village.jpg"
            alt="Elevated view overlooking Kilmacanogue village and its surrounding countryside"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
        />

        {/* GRADIENT OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        {/* HERO CONTENT */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-10 md:py-14 text-[#F6F1E8]">

            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-4">
            About Kilmacanogue Heritage
            </h1>

            <p className="font-serif text-xl md:text-3xl italic">
            Mapping the stories of place.
            </p>

            <div className="w-20 h-0.5 bg-[#A17340] mt-6" />

        </div>

        </section>


        {/* INTRODUCTION */}
        <section className="max-w-7xl mx-auto px-6 py-12 md:py-16">

        <div className="max-w-4xl mx-auto">

            {/* OPENING STATEMENT */}
            <p className="font-serif text-2xl md:text-[28px] text-[#355E4C] font-normal leading-relaxed mb-8">
            Kilmacanogue Heritage is an independent digital heritage
            initiative dedicated to discovering, documenting and
            sharing the heritage of Kilmacanogue, County Wicklow,
            Ireland.
            </p>

            {/* SUPPORTING CONTENT */}
            <div className="space-y-6 text-lg leading-relaxed">

            <p>
                Through interactive mapping, historical research,
                photography and community knowledge, the initiative
                seeks to bring together the places, people and stories
                that have shaped Kilmacanogue and its surrounding
                landscape.
            </p>

            <p>
                The aim is to create an accessible and growing digital
                resource through which the heritage of Kilmacanogue
                can be explored, understood and appreciated by present
                and future generations.
            </p>

            </div>

        </div>

        </section>

      {/* OUR PURPOSE */}
        <section className="bg-[#355E4C] text-[#F6F1E8] border-y-2 border-[#A17340]">
        <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">

            {/* MISSION STATEMENT */}
            <div>
                <h2 className="text-sm uppercase tracking-widest font-semibold text-[#F6F1E8]/80 mb-6">
                Our purpose
                </h2>

                <div className="w-16 h-0.5 bg-[#A17340] mb-6" />

                <p className="font-serif text-3xl md:text-5xl font-bold leading-tight">
                Discovering, documenting and sharing the heritage of
                Kilmacanogue.
                </p>
            </div>

            {/* SUPPORTING CONTENT */}
            <div className="space-y-6 text-lg leading-relaxed">
                <p>
                Every place has a story. Some are visible in the
                buildings, monuments and landscapes around us, while
                others survive in historical records, photographs,
                family histories and the memories of those who call
                a place home.
                </p>

                <p>
                Over time, these stories can become fragmented,
                overlooked or lost.
                </p>

                <p>
                Kilmacanogue Heritage seeks to bring these different
                elements together, creating meaningful connections
                between the past and the present, and encouraging
                a greater understanding and appreciation of our
                local heritage.
                </p>
            </div>

            </div>

        </div>
        </section>

        {/* MAPPING THE STORIES OF PLACE */}
        <section className="max-w-7xl mx-auto px-6 py-12 md:py-16">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

            {/* LEFT: CONTENT */}
            <div>

            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#355E4C] leading-tight mb-6">
                Mapping the stories of place
            </h2>

            <div className="w-16 h-0.5 bg-[#A17340] mb-8" />

            <div className="space-y-6 text-lg leading-relaxed">

            <p className="font-semibold text-[#355E4C]">
                Place is at the heart of Kilmacanogue Heritage.
            </p>

            {siteConfig.showMap ? (
                <>
                <p>
                    The interactive heritage map provides a geographical
                    starting point for exploring the history and character
                    of the area. It connects physical locations with the
                    people, events, records and stories associated with them.
                </p>

                <p>
                    From historic buildings and burial grounds to archaeological
                    sites, natural landmarks and places of local significance,
                    the map offers a way to discover the heritage that surrounds us.
                </p>

                <p>
                    It encourages exploration not only of individual places,
                    but also of the relationships between them.
                </p>
                </>
            ) : (
                <>
                <p>
                    An interactive heritage map is being developed to provide
                    a geographical starting point for exploring the history
                    and character of the area. It will connect physical locations
                    with the people, events, records and stories associated with them.
                </p>

                <p>
                    From historic buildings and burial grounds to archaeological
                    sites, natural landmarks and places of local significance,
                    the map will offer a way to discover the heritage that surrounds us.
                </p>

                <p>
                    It will encourage exploration not only of individual places,
                    but also of the relationships between them.
                </p>
                </>
            )}

            </div>

            {/* MAP ACTION */}
            {siteConfig.showMap ? (
            <Link
                href="/"
                className="inline-flex items-center gap-3 mt-8 bg-[#355E4C] text-[#F6F1E8] px-6 py-3 rounded-md font-semibold transition-colors hover:bg-[#6B7F5E]"
            >
                Explore the Heritage Map
                <span aria-hidden="true">→</span>
            </Link>
            ) : (
            <p className="mt-8 border-l-2 border-[#A17340] pl-4 py-2 font-serif text-lg italic text-[#355E4C] leading-relaxed">
                The interactive heritage map is currently in development and
                will become available at the full launch of Kilmacanogue Heritage.
            </p>
            )}

            </div>

            {/* RIGHT: MAP IMAGE */}
            <figure>

            <div className="relative aspect-[4/3] overflow-hidden border border-[#A17340]/40">
                <Image
                src="/images/kh-landing-map.png"
                alt="Satellite imagery of Kilmacanogue and the surrounding landscape"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-left"
                />
            </div>

            <figcaption className="mt-3 text-sm italic text-[#757575]">
                Kilmacanogue and its surrounding landscape, County Wicklow.
            </figcaption>

            </figure>

        </div>

        </section>

        {/* DISCOVERING AND DOCUMENTING HERITAGE */}
        <section className="border-y border-[#A17340]/30 bg-[#355E4C]/5">
        <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">

            {/* LEFT: INTRODUCTION */}
            <div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#355E4C] leading-tight mb-6">
                Discovering and documenting heritage
                </h2>

                <div className="w-16 h-0.5 bg-[#A17340] mb-8" />

                <div className="space-y-6 text-lg leading-relaxed">
                <p>
                    The heritage of Kilmacanogue is being documented
                    through a combination of research, fieldwork and
                    digital technologies.
                </p>

                <p>
                    Together, these approaches help build a richer
                    understanding of the area's heritage, connecting
                    information from different sources and making it
                    more accessible.
                </p>
                </div>
            </div>

            {/* RIGHT: DOCUMENTATION METHODS */}
            <ul className="divide-y divide-[#A17340]/25">

                {[
                "Historical and archival research",
                "Field surveys and the recording of heritage features",
                "Contemporary and historical photography",
                "Digital mapping and aerial imagery",
                "Local stories, memories and community knowledge",
                "Development of a structured digital heritage catalogue",
                ].map((method) => (
                <li
                    key={method}
                    className="flex items-start gap-4 py-3 first:pt-0 last:pb-0"
                >
                    <span
                    aria-hidden="true"
                    className="mt-2.5 h-2 w-2 shrink-0 bg-[#A17340]"
                    />

                    <span className="text-lg leading-relaxed">
                    {method}
                    </span>
                </li>
                ))}

            </ul>

            </div>

        </div>
        </section>

        {/* A GROWING HERITAGE RESOURCE */}
        <section className="max-w-7xl mx-auto px-6 py-12 md:py-16">

        <div className="max-w-3xl mx-auto">

            {/* SECTION HEADING */}
            <div className="text-center mb-10">

            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#355E4C] leading-tight mb-6">
                A growing heritage resource
            </h2>

            <div className="w-16 h-0.5 bg-[#A17340] mx-auto" />

            </div>

            {/* CONTENT */}
            <div className="space-y-6 text-lg leading-relaxed">

            <p className="font-serif text-2xl md:text-3xl text-[#355E4C] leading-relaxed text-center mb-10">
                Kilmacanogue Heritage is an ongoing initiative.
            </p>

            <p>
                The map and its associated records will develop over time
                as further research is undertaken, additional places are
                documented and new information becomes available.
            </p>

            <p>
                Historical records are not always complete, and different
                accounts may offer different perspectives on the same
                place or event.
            </p>

            <p>
                The initiative aims to present information responsibly,
                acknowledge uncertainty where it exists and identify
                sources wherever possible.
            </p>

            </div>

            {/* CLOSING STATEMENT */}
            <div className="mt-10 border-l-2 border-[#A17340] pl-6 py-2">

            <p className="font-serif text-xl md:text-2xl italic text-[#355E4C] leading-relaxed">
                Corrections, additional information and alternative
                perspectives are welcomed as part of this continuing
                process of discovery.
            </p>

            </div>

        </div>

        </section>

        {/* BE PART OF THE STORY */}
        <section className="bg-[#355E4C] text-[#F6F1E8] border-y-2 border-[#A17340]">
        <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">

            {/* LEFT: COMMUNITY INVITATION */}
            <div>

                <h2 className="font-serif text-3xl md:text-4xl font-bold leading-tight mb-6">
                Share your local knowledge
                </h2>

                <div className="w-16 h-0.5 bg-[#A17340] mb-8" />

                <div className="space-y-6 text-lg leading-relaxed">

                <p>
                    Local knowledge is an important part of understanding
                    the heritage of any place.
                </p>

                <p>
                    Photographs kept in family albums, memories shared
                    across generations, personal documents and knowledge
                    of familiar places can all contribute to a fuller
                    picture of Kilmacanogue&apos;s past.
                </p>

                <p>
                    Kilmacanogue Heritage welcomes contributions from
                    anyone with a connection to the area, whether living
                    locally or further afield.
                </p>

                </div>

                {/* CONTACT BUTTON */}
                <a
                href="mailto:info@kilmacanogueheritage.ie"
                className="inline-flex items-center gap-3 mt-8 bg-[#F6F1E8] text-[#355E4C] px-6 py-3 rounded-md font-semibold transition-colors hover:bg-[#D5B58A]"
                >
                Get in touch
                <span aria-hidden="true">→</span>
                </a>

                <p className="mt-4 text-sm text-[#F6F1E8]/80 break-words">
                info@kilmacanogueheritage.ie
                </p>

            </div>

            {/* RIGHT: CONTRIBUTION EXAMPLES */}
            <div>

                <h3 className="font-serif text-2xl font-semibold mb-6">
                Contributions might include
                </h3>

                <ul className="divide-y divide-[#F6F1E8]/15">

                {[
                    "Historical photographs and postcards",
                    "Documents, letters and records",
                    "Personal memories and local stories",
                    "Family histories",
                    "Information about buildings, sites and landmarks",
                    siteConfig.showMap
                    ? "Corrections or additions to existing heritage records"
                    : "Additional information about local heritage",
                ].map((contribution) => (
                    <li
                    key={contribution}
                    className="flex items-start gap-4 py-3"
                    >
                    <span
                        aria-hidden="true"
                        className="mt-2.5 h-2 w-2 shrink-0 bg-[#A17340]"
                    />

                    <span className="text-lg leading-relaxed">
                        {contribution}
                    </span>
                    </li>
                ))}

                </ul>

                <p className="mt-8 font-serif text-xl italic leading-relaxed">
                If you have something to share, we would be delighted
                to hear from you.
                </p>

            </div>

            </div>

        </div>
        </section>

        {/* STAY CONNECTED */}
        <section className="max-w-7xl mx-auto px-6 py-12 md:py-16">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

            {/* LEFT: INVITATION */}
            <div>

            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#355E4C] leading-tight mb-6">
                Stay connected
            </h2>

            <div className="w-16 h-0.5 bg-[#A17340] mb-8" />

            <div className="space-y-6 text-lg leading-relaxed">

                <p>
                Kilmacanogue Heritage will continue to grow as new
                places, records and stories are discovered.
                </p>

                <p>
                Join the mailing list to receive updates on the
                development of the initiative, newly documented
                heritage and opportunities to contribute.
                </p>

            </div>

            <p className="mt-8 font-serif text-xl md:text-2xl italic text-[#355E4C] leading-relaxed">
                Together, we can build a richer understanding of the
                place we call Kilmacanogue.
            </p>

            </div>

            {/* RIGHT: MAILING LIST */}
            <div className="w-full">
            <MailingList />
            </div>

        </div>

        </section>

    </SiteLayout>
  );
}