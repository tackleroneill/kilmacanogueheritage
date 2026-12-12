import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Privacy Policy | Kilmacanogue Heritage",
  description:
    "Learn how Kilmacanogue Heritage handles personal data, email subscriptions, aerial photography and community heritage information.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

const contactEmail = "info@kilmacanogueheritage.ie";

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#F5F0E6] text-[#333333]">

        {/* HEADER */}

        <header className="border-b-2 border-[#B08D57] bg-[#28513A]">
            <div className="mx-auto flex max-w-7xl items-center px-6 py-5">

            <Link
                href="/"
                aria-label="Kilmacanogue Heritage homepage"
                className="inline-flex items-center"
            >
                <Image
                src="/images/parchment logo.png"
                alt="Kilmacanogue Heritage"
                width={260}
                height={80}
                priority
                className="h-auto w-auto max-w-[230px]"
                />
            </Link>

            </div>
        </header>
      <article className="mx-auto max-w-3xl px-6 py-16">

        {/* Navigation */}

        <nav aria-label="Breadcrumb" className="mb-10">
          <Link
            href="/"
            className="text-sm text-[#28513A] hover:underline"
          >
            ← Back to Kilmacanogue Heritage
          </Link>
        </nav>

        {/* Page heading */}

        <header className="mb-12 border-b border-[#B08D57] pb-8">
          <h1 className="font-serif text-5xl font-semibold text-[#28513A]">
            Privacy Policy
          </h1>

          <p className="mt-4 text-sm text-gray-600">
            Last updated: December 2026
          </p>
        </header>

        <div className="space-y-12 leading-7">

          {/* Introduction */}

          <section>
            <p>
              Kilmacanogue Heritage is a community heritage
              project based in County Wicklow, Ireland.
            </p>

            <p className="mt-4">
              Our aim is to help preserve, document and share
              local history through digital mapping, historical
              records, photography and community contributions.
            </p>

            <p className="mt-4">
              We respect your privacy and are committed to
              handling personal information responsibly and
              transparently, in accordance with applicable
              data protection legislation, including the
              General Data Protection Regulation (GDPR).
            </p>

            <p className="mt-4">
              This policy explains what personal information
              we collect, why we collect it, how it is used,
              and the rights available to you.
            </p>
          </section>

          {/* Section 1 */}

          <section>
            <h2 className="font-serif mb-5 text-3xl font-semibold text-[#28513A]">
              1. Who We Are
            </h2>

            <p>
              Kilmacanogue Heritage is an independent
              community heritage project focused on
              documenting and sharing the history,
              places and stories of Kilmacanogue
              and its surrounding area.
            </p>

            <p className="mt-4">
              For enquiries relating to privacy or
              personal information, please contact:
            </p>

            <p className="mt-4">
              <a
                href={`mailto:${contactEmail}`}
                className="text-[#28513A] underline"
              >
                {contactEmail}
              </a>
            </p>
          </section>

          {/* Section 2 */}

          <section>
            <h2 className="font-serif mb-5 text-3xl font-semibold text-[#28513A]">
              2. Information We Collect
            </h2>

            <p>
              We aim to collect only the personal
              information necessary to operate
              and develop the project.
            </p>

            <h3 className="mt-6 font-semibold">
              Mailing List
            </h3>

            <p className="mt-2">
              When you subscribe to our mailing list,
              we collect your email address.
            </p>

            <p className="mt-4">
              Our email service provider may also
              process subscription information,
              including the date and time of signup
              and records of consent.
            </p>

            <h3 className="mt-6 font-semibold">
              Correspondence
            </h3>

            <p className="mt-2">
              If you contact us by email, we may
              retain your email address and the
              information you provide so that
              we can respond to your enquiry.
            </p>

            <h3 className="mt-6 font-semibold">
              Heritage Contributions
            </h3>

            <p className="mt-2">
              As the project develops, visitors may
              be invited to contribute photographs,
              historical information, family stories
              or other heritage material.
            </p>

            <p className="mt-4">
              Where such contributions contain
              personal information, we will explain
              how that information will be used
              before accepting or publishing it.
            </p>

            <p className="mt-4">
              We will take particular care when
              handling information relating to
              living individuals.
            </p>
          </section>

          {/* Section 3 */}

          <section>
            <h2 className="font-serif mb-5 text-3xl font-semibold text-[#28513A]">
              3. Mailing List and Consent
            </h2>

            <p>
              We use our mailing list to notify
              subscribers about the launch of
              Kilmacanogue Heritage and to provide
              occasional updates about the project,
              local history and heritage activities.
            </p>

            <p className="mt-4">
              Our lawful basis for processing
              mailing list information is your
              consent under Article 6(1)(a)
              of the GDPR.
            </p>

            <p className="mt-4">
              Subscribing is entirely voluntary.
              You may withdraw your consent at
              any time using the unsubscribe
              link included in our emails.
            </p>

            <p className="mt-4">
              You may also request removal
              by contacting us directly.
            </p>

            <p className="mt-4">
              Withdrawing consent does not affect
              the lawfulness of processing carried
              out before your withdrawal.
            </p>
          </section>

          {/* Section 4 */}

          <section>
            <h2 className="font-serif mb-5 text-3xl font-semibold text-[#28513A]">
              4. Email Service Provider
            </h2>

            <p>
              We use MailerLite to manage mailing
              list subscriptions and distribute
              project updates.
            </p>

            <p className="mt-4">
              MailerLite processes subscriber
              information on our behalf to
              provide these services.
            </p>

            <p className="mt-4">
              We do not sell or rent subscriber
              information to third parties.
            </p>

            <p className="mt-4">
              Personal information may be processed
              by service providers and their
              authorised subprocessors where
              necessary to deliver the service,
              subject to applicable data
              protection safeguards.
            </p>

            <p className="mt-4">
              Further information is available in{" "}
              <a
                href="https://www.mailerlite.com/legal/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#28513A] underline"
              >
                MailerLite&apos;s Privacy Policy
              </a>.
            </p>
          </section>

          {/* Section 5 */}

          <section>
            <h2 className="font-serif mb-5 text-3xl font-semibold text-[#28513A]">
              5. Aerial Photography and Interactive Maps
            </h2>

            <p>
              Kilmacanogue Heritage uses aerial
              photography and digital mapping
              to document places of historical,
              geographical and community interest.
            </p>

            <h3 className="mt-6 font-semibold">
              Purpose
            </h3>

            <p className="mt-2">
              Aerial imagery is intended to
              document landscapes, historic sites,
              buildings, landmarks and other
              heritage features.
            </p>

            <h3 className="mt-6 font-semibold">
              Privacy Protection
            </h3>

            <p className="mt-2">
              Drone imagery is generally captured
              from an overhead perspective to
              document geographical features
              rather than identifiable individuals.
            </p>

            <p className="mt-4">
              We aim to minimise the inclusion
              of identifiable people, vehicle
              registration plates and other
              unnecessary personal information.
            </p>

            <h3 className="mt-6 font-semibold">
              Lawful Basis
            </h3>

            <p className="mt-2">
              Where aerial imagery contains
              personal data, we may rely on
              legitimate interests under
              Article 6(1)(f) of the GDPR,
              where appropriate and following
              an assessment of the rights
              and interests involved.
            </p>

            <p className="mt-4">
              Our legitimate interest is
              documenting and sharing local
              heritage for historical,
              educational and community purposes.
            </p>

            <h3 className="mt-6 font-semibold">
              Requests to Obscure Imagery
            </h3>

            <p className="mt-2">
              We recognise that aerial imagery
              may include private homes,
              gardens, driveways or vehicles.
            </p>

            <p className="mt-4">
              Residents and property owners
              may contact us to request that
              imagery relating to their property
              be reviewed or obscured.
            </p>

            <p className="mt-4">
              We will consider these requests
              promptly, taking account of
              privacy rights and the historical
              purpose of the imagery.
            </p>
          </section>

          {/* Section 6 */}

          <section>
            <h2 className="font-serif mb-5 text-3xl font-semibold text-[#28513A]">
              6. Data Retention
            </h2>

            <p>
              We retain personal information
              only for as long as reasonably
              necessary for the purposes
              for which it was collected.
            </p>

            <h3 className="mt-6 font-semibold">
              Mailing List Information
            </h3>

            <p className="mt-2">
              Subscriber information is retained
              while a subscription remains active.
            </p>

            <p className="mt-4">
              When someone unsubscribes, we
              stop sending updates and remove
              their information from the active
              mailing list.
            </p>

            <p className="mt-4">
              Limited information may be retained
              where necessary to demonstrate
              compliance with legal obligations
              or to prevent further unwanted
              communications.
            </p>

            <h3 className="mt-6 font-semibold">
              Correspondence
            </h3>

            <p className="mt-2">
              Email correspondence is retained
              only as long as necessary to
              respond to enquiries, manage
              requests or meet applicable
              legal obligations.
            </p>

            <h3 className="mt-6 font-semibold">
              Heritage Records
            </h3>

            <p className="mt-2">
              Historical records and heritage
              contributions may be retained
              for longer periods where
              appropriate for legitimate
              archiving and historical purposes,
              subject to applicable safeguards
              and data protection requirements.
            </p>
          </section>

          {/* Section 7 */}

          <section>
            <h2 className="font-serif mb-5 text-3xl font-semibold text-[#28513A]">
              7. Cookies and Website Analytics
            </h2>

            <p>
              Our website may use technologies
              necessary for its operation,
              security and functionality.
            </p>

            <p className="mt-4">
              If we introduce optional analytics,
              advertising or other non-essential
              tracking technologies, we will
              update this policy and implement
              any consent controls required
              by applicable law.
            </p>

            <p className="mt-4">
              We aim to minimise unnecessary
              tracking and respect the privacy
              of website visitors.
            </p>
          </section>

          {/* Section 8 */}

          <section>
            <h2 className="font-serif mb-5 text-3xl font-semibold text-[#28513A]">
              8. Your Data Protection Rights
            </h2>

            <p>
              Under the GDPR, you may have
              the following rights, subject
              to applicable conditions
              and exceptions:
            </p>

            <ul className="mt-5 list-disc space-y-3 pl-6">
              <li>
                The right to access personal
                information held about you.
              </li>

              <li>
                The right to request correction
                of inaccurate information.
              </li>

              <li>
                The right to request deletion
                of personal information.
              </li>

              <li>
                The right to restrict certain
                processing activities.
              </li>

              <li>
                The right to object to processing,
                including processing based
                on legitimate interests.
              </li>

              <li>
                The right to data portability
                where applicable.
              </li>

              <li>
                The right to withdraw consent
                where processing is based
                on consent.
              </li>
            </ul>

            <p className="mt-5">
              To exercise any of these rights,
              please contact us using the
              email address below.
            </p>
          </section>

          {/* Section 9 */}

          <section>
            <h2 className="font-serif mb-5 text-3xl font-semibold text-[#28513A]">
              9. Complaints
            </h2>

            <p>
              If you have concerns about
              how we handle personal information,
              we encourage you to contact
              us so that we can address
              the matter.
            </p>

            <p className="mt-4">
              You also have the right to
              lodge a complaint with
              Ireland&apos;s Data Protection
              Commission.
            </p>

            <p className="mt-4">
              Website:{" "}
              <a
                href="https://www.dataprotection.ie"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#28513A] underline"
              >
                www.dataprotection.ie
              </a>
            </p>
          </section>

          {/* Section 10 */}

          <section>
            <h2 className="font-serif mb-5 text-3xl font-semibold text-[#28513A]">
              10. Changes to This Policy
            </h2>

            <p>
              We may update this Privacy Policy
              as Kilmacanogue Heritage develops
              and new website features
              are introduced.
            </p>

            <p className="mt-4">
              Any changes will be published
              on this page with an updated
              revision date.
            </p>
          </section>

          {/* Contact */}

          <section className="border-t border-[#B08D57] pt-10">
            <h2 className="font-serif mb-5 text-3xl font-semibold text-[#28513A]">
              Contact Us
            </h2>

            <p>
              For privacy enquiries,
              data requests or aerial
              imagery concerns:
            </p>

            <p className="mt-4">
              <strong>Kilmacanogue Heritage</strong>
              <br />
              Co. Wicklow, Ireland
            </p>

            <p className="mt-4">
              <a
                href={`mailto:${contactEmail}`}
                className="text-[#28513A] underline"
              >
                {contactEmail}
              </a>
            </p>
          </section>

        </div>
            </article>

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