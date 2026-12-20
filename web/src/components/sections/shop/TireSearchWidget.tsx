
"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import {
  tireWidgetContainerId,
  tireWidgetScriptUrl,
} from "@/content/tireweb";
import { OPEN_CART_KEY, openTireCart } from "@/lib/tireCart";

const LOAD_TIMEOUT_MS = 15000;

export function TireSearchWidget() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let timer: number | undefined;
    let cartTimer: number | undefined;

    const checkContent = () => {
      if (el.childElementCount === 0) return;

      setLoaded(true);
      setFailed(false);
      observer.disconnect();

      if (timer !== undefined) {
        window.clearTimeout(timer);
      }

      try {
        if (sessionStorage.getItem(OPEN_CART_KEY) === "1") {
          sessionStorage.removeItem(OPEN_CART_KEY);

          cartTimer = window.setTimeout(() => {
            openTireCart();
          }, 300);
        }
      } catch {
        // Storage may be unavailable in some browsers.
      }
    };

    const observer = new MutationObserver(checkContent);

    observer.observe(el, {
      childList: true,
      subtree: true,
    });

    timer = window.setTimeout(() => {
      setFailed(true);
    }, LOAD_TIMEOUT_MS);

    checkContent();

    return () => {
      observer.disconnect();

      if (timer !== undefined) {
        window.clearTimeout(timer);
      }

      if (cartTimer !== undefined) {
        window.clearTimeout(cartTimer);
      }
    };
  }, []);

  const showLoading = !loaded && !failed;
  const showFallback = failed && !loaded;

  return (
    <>
      <Script
        src={tireWidgetScriptUrl}
        strategy="afterInteractive"
        onError={() => setFailed(true)}
      />

      <div
        id="tire-search"
        className="mx-auto w-full min-w-0 max-w-6xl scroll-mt-24"
      >
        {showLoading && (
          <div
            role="status"
            className="flex items-center justify-center gap-3 py-8 text-sm text-muted"
          >
            <span
              className="h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent"
              aria-hidden="true"
            />
            Loading tire search...
          </div>
        )}

        {showFallback && (
          <div
            role="alert"
            className="mx-auto mb-4 max-w-lg rounded-lg border border-primary/10 bg-white p-5 text-center"
          >
            <p className="font-semibold text-primary">
              Tire search is taking longer than expected.
            </p>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-4 rounded-md bg-primary px-5 py-2 text-sm font-semibold text-white"
            >
              Retry Tire Search
            </button>

            <p className="mt-4 text-sm text-muted">
              Need assistance? Call{" "}
              <a
                href={site.phoneHref}
                className="font-semibold text-accent underline"
              >
                {site.phone}
              </a>{" "}
              or{" "}
              <a
                href="/shop/tires#tire-request"
                className="font-semibold text-accent underline"
              >
                request tires online
              </a>
              .
            </p>
          </div>
        )}

        <div
          id={tireWidgetContainerId}
          ref={containerRef}
          className="w-full min-w-0"
        />
      </div>
    </>
  );
}


