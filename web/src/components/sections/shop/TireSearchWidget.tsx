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

type TireSearchWidgetProps = {
  brandId?: number;
  brandName?: string;
};

function resultsKey(container: HTMLElement): string | null {
  if (!container.querySelector("#filterForm") || !container.querySelector("#search__data")) {
    return null;
  }

  return (
    container
      .querySelector("#results-module--resultsPerPage span:last-child")
      ?.textContent?.trim() || "results"
  );
}

function applyBrandFilter(container: HTMLElement, brandId: number): boolean {
  const checkbox = container.querySelector<HTMLInputElement>(
    `input[data-key="brand"][value="${brandId}"]`,
  );

  if (!checkbox) return false;

  if (!checkbox.checked) {
    checkbox.checked = true;
    container.querySelector<HTMLButtonElement>(".filterSubmit button")?.click();
  }

  return true;
}

export function TireSearchWidget({ brandId, brandName }: TireSearchWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const appliedResultsRef = useRef<string | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [brandUnavailable, setBrandUnavailable] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const flow = (window as Window & { TireFlow?: { init?: () => void } }).TireFlow;

    // Client navigation keeps the TireWeb script loaded,
    // so initialize the new container.
    if (
      container &&
      container.childElementCount === 0 &&
      typeof flow?.init === "function"
    ) {
      flow.init();
    }
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let timer: number | undefined;
    let cartTimer: number | undefined;
    let cartChecked = false;

    appliedResultsRef.current = null;

    const checkContent = () => {
      if (el.childElementCount === 0) return;

      setLoaded(true);
      setFailed(false);

      if (timer !== undefined) {
        window.clearTimeout(timer);
        timer = undefined;
      }

      if (!cartChecked) {
        cartChecked = true;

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
      }

      if (brandId === undefined) {
        observer.disconnect();
        return;
      }

      const key = resultsKey(el);

      if (!key) {
        appliedResultsRef.current = null;
        setBrandUnavailable(false);
        return;
      }

      if (appliedResultsRef.current === key) return;

      appliedResultsRef.current = key;
      setBrandUnavailable(!applyBrandFilter(el, brandId));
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
  }, [brandId]);

  const showLoading = !loaded && !failed;
  const showFallback = failed && !loaded;

  return (
    <>
      <Script
        src={tireWidgetScriptUrl}
        strategy="afterInteractive"
        onError={() => setFailed(true)}
      />

      {/* FULL-WIDTH TIREWEB CONTAINER */}

      <div
        id="tire-search"
        className="mx-auto w-full min-w-0 max-w-none scroll-mt-24"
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

        {brandUnavailable && brandName && (
          <p
            role="status"
            className="mx-auto mb-4 max-w-2xl rounded-lg border border-primary/10 bg-white px-4 py-3 text-sm text-primary"
          >
            {brandName} is not available in that size.
            Other tires for this search are shown below.
          </p>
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
