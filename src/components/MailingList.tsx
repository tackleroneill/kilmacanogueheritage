"use client";

import { useEffect, useRef, useState } from "react";

export default function MailingList() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const observerRef = useRef<ResizeObserver | null>(null);
  const [iframeHeight, setIframeHeight] = useState(440);

  function handleIframeLoad() {
    observerRef.current?.disconnect();

    const doc = iframeRef.current?.contentDocument;
    if (!doc?.body) return;

    const form = doc.getElementById("mlb2-49853637");
    if (!form) return;

    function updateHeight() {
      if (!doc?.body || !form) return;

      const height = Math.ceil(
        form.getBoundingClientRect().bottom -
        doc.body.getBoundingClientRect().top
      );

      if (height > 0) {
        setIframeHeight(height + 4);
      }
    }

    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(form);
    observerRef.current = observer;
  }

  useEffect(() => {
    return () => {
      observerRef.current?.disconnect();
    };
  }, []);

  return (
    <div className="mx-auto w-full max-w-md">

      {/* Mailing list container */}
      <div className="overflow-hidden rounded-md bg-[#F5F0E6]">

        {/* Standalone MailerLite form */}
        <iframe
          ref={iframeRef}
          src="/forms/mailing-list.html"
          title="Kilmacanogue Heritage mailing list signup"
          className="block w-full border-0"
          style={{ height: `${iframeHeight}px` }}
          onLoad={handleIframeLoad}
          loading="eager"
        />

        {/* Privacy notice */}
        <div className="px-6 pb-5">
          <p className="text-center text-xs leading-relaxed text-[#666666]">
            By subscribing, you agree to receive
            updates about Kilmacanogue Heritage.
            You can unsubscribe at any time.{" "}

            <a
              href="/privacy-policy"
              className="font-medium text-[#28513A] underline underline-offset-2 hover:text-[#A17340]"
            >
              Privacy Policy
            </a>
          </p>
        </div>

      </div>

    </div>
  );
}