import { tireWidgetContainerId } from "@/content/tireweb";

export const OPEN_CART_KEY = "ga5-open-cart";

type TireFlowCart = {
  retailerId?: string | number;
  getCookie?: (name: string) => string;
  restoreCart?: () => void;
  loadCart?: (items: unknown) => void;
};

function tireFlow(): TireFlowCart | null {
  if (typeof window === "undefined") return null;
  const flow = (window as Window & { TireFlow?: TireFlowCart }).TireFlow;
  return flow ?? null;
}

export function readTireCartCount(): number {
  if (typeof document === "undefined") return 0;
  const match = document.cookie.match(/(?:^|; )cartModel=([^;]*)/);
  if (!match) return 0;
  try {
    const data = JSON.parse(decodeURIComponent(match[1])) as { tireIds?: unknown[] };
    return Array.isArray(data.tireIds) ? data.tireIds.length : 0;
  } catch {
    return 0;
  }
}

/** Opens the TireWeb cart inside the search widget. Returns false if the widget is not on this page yet. */
export function openTireCart(): boolean {
  const flow = tireFlow();
  const container = document.getElementById(tireWidgetContainerId);
  if (!flow || !container || container.childElementCount === 0) return false;

  container.scrollIntoView({ behavior: "smooth", block: "start" });

  const saved = flow.getCookie?.("cartModel");
  if (saved && flow.restoreCart) {
    flow.restoreCart();
    return true;
  }

  if (!flow.loadCart) return false;
  flow.loadCart({
    retailerId: Number(flow.retailerId || 0),
    items: {
      tireItems: [],
      serviceOptionItems: [],
      servicePackageItems: [],
      promotionItems: [],
      feeItems: [],
    },
  });
  return true;
}
