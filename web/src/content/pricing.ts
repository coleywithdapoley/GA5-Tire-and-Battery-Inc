import { site } from "@/content/site";

/**
 * Published starting rates (from GA5 mockups / client brief).
 * Mobile service fee is added to the service price unless noted otherwise.
 * Update amounts here when the business confirms changes.
 */
export const pricingCopy = {
  eyebrow: "Pricing",
  title: "Affordable. Transparent. No surprises.",
  subtitle:
    "Clear mobile pricing for Detroit and Metro Detroit. A mobile service fee covers the truck coming to you — then you pay for the job you need.",
  feeLabel: "Mobile service fee",
  feeAmount: site.mobileServiceFee,
  feeNote:
    "Added to most services when we come to your location. Confirmed when we call you back.",
  disclaimer:
    "Prices shown are starting rates for common jobs. Parts, tire cost, and unusual situations may change the total — we confirm before we start. Pay online with PayPal when GA5 asks for a deposit or invoice payment.",
} as const;

export const pricingItems = [
  {
    id: "flat-repair",
    name: "Flat tire repair",
    price: "$25",
    note: "When the tire can be safely repaired",
    icon: "repair",
    requestServiceId: "tire-repair",
  },
  {
    id: "tire-change",
    name: "Tire change",
    price: "$35",
    note: "Spare swap or on-site change",
    icon: "tire",
    requestServiceId: "tire-change",
  },
  {
    id: "jump-start",
    name: "Jump start",
    price: "$35",
    note: "Get your vehicle started again",
    icon: "jump",
    requestServiceId: "jump-starts",
  },
  {
    id: "battery-test",
    name: "Battery testing",
    price: "$35",
    note: "Health check before you replace",
    icon: "test",
    requestServiceId: "batteries",
  },
  {
    id: "battery-replace",
    name: "Battery replacement",
    price: "$49+",
    note: "Labor starting price — battery cost separate",
    icon: "battery",
    requestServiceId: "batteries",
  },
  {
    id: "fuel",
    name: "Fuel delivery",
    price: "$45",
    note: "Enough fuel to reach a station",
    icon: "fuel",
    requestServiceId: "fuel-delivery",
  },
  {
    id: "lockout",
    name: "Lockout service",
    price: "$45",
    note: "Unlock when keys are locked inside",
    icon: "lockout",
    requestServiceId: "lockouts",
  },
  {
    id: "mount-balance",
    name: "Mounting & balancing",
    price: "Call",
    note: "Quoted for your tire size and job",
    icon: "mount",
    requestServiceId: "mount-balance",
  },
] as const;
