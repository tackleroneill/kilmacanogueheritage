import Link from "next/link";

export default function MailingList() {
  return (
    <div className="mx-auto w-full max-w-md">

      {/* Mailing list container */}
      <div className="overflow-hidden rounded-md bg-[#F5F0E6]">

        {/* MailerLite embedded form */}
        <div
          className="ml-embedded"
          data-form="swo3Gw"
        />

        {/* Privacy notice */}
        <div className="px-6 pb-5">
          <p className="text-center text-xs leading-relaxed text-[#666666]">
            By subscribing, you agree to receive 
            updates about Kilmacanogue Heritage.
            You can unsubscribe at any time.{" "}

            <Link
              href="/privacy-policy"
              className="font-medium text-[#28513A] underline underline-offset-2 hover:text-[#A17340]"
            >
              Privacy Policy
            </Link>
          </p>
        </div>

      </div>

    </div>
  );
}