"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/cn";
import { OPEN_CART_KEY, openTireCart, readTireCartCount } from "@/lib/tireCart";

export function TireCartButton({
  className,
  fullWidth = false,
}: {
  className?: string;
  fullWidth?: boolean;
}) {
  const router = useRouter();
  const [count, setCount] = useState(0);

  useEffect(() => {
    const update = () => setCount(readTireCartCount());
    update();
    const id = window.setInterval(update, 1500);
    return () => window.clearInterval(id);
  }, []);

  return (
    <button
      type="button"
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-primary/20 bg-white px-4 text-sm font-bold text-primary hover:bg-surface-muted",
        fullWidth && "min-h-11 flex-1",
        className,
      )}
      onClick={() => {
        if (openTireCart()) return;
        sessionStorage.setItem(OPEN_CART_KEY, "1");
        router.push("/shop/tires#tire-search");
      }}
    >
      Cart
      <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1.5 text-xs font-bold text-white">
        {count}
      </span>
    </button>
  );
}
