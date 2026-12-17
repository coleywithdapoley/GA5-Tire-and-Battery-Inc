"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { tireWidgetContainerId, tireWidgetScriptUrl } from "@/content/tireweb";
import { OPEN_CART_KEY, openTireCart } from "@/lib/tireCart";

// If the Tireweb widget has not rendered after this long, show the fallback.
const LOAD_TIMEOUT_MS = 15000;

export function TireSearchWidget() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // The widget injects its UI into the container; mark it loaded once it has content.
    const observer = new MutationObserver(() => {
        if (el.childElementCount > 0) {
        setLoaded(true);
        observer.disconnect();
        if (sessionStorage.getItem(OPEN_CART_KEY) === "1") {
          sessionStorage.removeItem(OPEN_CART_KEY);
          window.setTimeout(() => openTireCart(), 300);
        }
      }
    });
    observer.observe(el, { childList: true, subtree: true });

    const timer = window.setTimeout(() => setFailed(true), LOAD_TIMEOUT_MS);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  const showFallback = failed && !loaded;
  const showLoading = !loaded && !failed;

  return (
    <>
      {/* Tireweb guide: the script must load before the container it renders into. */}
      <Script
        src={tireWidgetScriptUrl}
        strategy="afterInteractive"
        onError={() => setFailed(true)}
      />

      <div id="tire-search" className="scroll-mt-24 rounded-xl border border-primary/10 bg-white p-4 shadow-md sm:p-6">
        <div className="relative min-h-[32rem]">
          {showLoading ? (
            <p
              role="status"
              className="absolute inset-0 flex items-center justify-center text-sm text-muted"
            >
              Loading tire search...
            </p>
          ) : null}

          {showFallback ? (
            <div
              role="alert"
              className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center"
            >
              <p className="text-base font-semibold text-primary">
                The tire search is taking longer than expected.
              </p>
              <p className="text-sm text-muted">
                Call{" "}
                <a href={site.phoneHref} className="font-semibold text-accent underline">
                  {site.phone}
                </a>{" "}
                or{" "}
                <a href="/shop/tires#tire-request" className="font-semibold text-accent underline">
                  send a request
                </a>{" "}
                and we will confirm your tires.
              </p>
            </div>
          ) : null}

          <div id={tireWidgetContainerId} ref={containerRef} />
        </div>
      </div>
    </>
  );
}
