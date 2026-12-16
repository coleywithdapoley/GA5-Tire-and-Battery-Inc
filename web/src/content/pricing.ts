import { site } from "@/content/site";

/**
 * Published starting rates (from GA5 mockups / client brief).
 * Mobile / call-out fee is added when we come to your location unless a promo says otherwise.
 * Update amounts here when the business confirms changes.
 */
export const pricingCopy = {
  eyebrow: "Pricing",
  title: "Affordable. Transparent. No Surprises.",
  subtitle:
    "Clear mobile pricing for The Box around Inkster. Buy tires or batteries with us in The Box and installation is free. Outside The Box, ask about travel incentives. We do not charge your credit card until your product ships.",
  feeLabel: "Road Service Charge / Call-Out Fee",
  feeAmount: site.mobileServiceFee,
  feeNote:
    "Included in every Common Service Price below. On mount and balance, it is added once per visit when Free Installation In The Box does not apply.",
  boxPromoTitle: "Free Installation In The Box",
  boxPromoBody:
    "Purchase tires or batteries with GA5 for service inside The Box and installation is free. Outside The Box is still available — a travel fee may apply, and we can quote incentives when you call.",
  disclaimer:
    "Prices shown are starting rates for common jobs. We do not charge your credit card until your product ships. Labor below stays separate unless a promo applies. Pay online with card only when GA5 asks for a deposit or invoice payment.",
  partsNote:
    "Tire and battery prices on the shop pages are starting prices. We do not charge your credit card until your product ships. Labor below is separate unless Free Installation In The Box applies.",
  mountTitle: "Mount · Balance · Install",
  mountIntro:
    "Labor by vehicle class. Free when you buy tires or batteries with GA5 for service inside The Box. Otherwise these rates apply, plus the Road Service Charge when we come to you.",
} as const;

/** Common roadside / service prices — Title Case per client request. */
export const pricingItems = [
  {
    id: "flat-repair",
    name: "Flat Tire Repair",
    price: "$25",
    comeOut: "$50",
    priceDetail: "$25 repair + $25 call-out",
    note: "When The Tire Can Be Safely Repaired",
    icon: "repair",
    requestServiceId: "tire-repair",
  },
  {
    id: "tire-change",
    name: "Tire Change",
    price: "$35",
    comeOut: "$60",
    priceDetail: "$35 change + $25 call-out",
    note: "Spare Swap Or On-Site Change",
    icon: "tire",
    requestServiceId: "tire-change",
  },
  {
    id: "jump-start",
    name: "Jump Start",
    price: "$35",
    comeOut: "$60",
    priceDetail: "$35 jump + $25 call-out",
    note: "Get Your Vehicle Started Again",
    icon: "jump",
    requestServiceId: "jump-starts",
  },
  {
    id: "battery-test",
    name: "Battery Testing",
    price: "$35",
    comeOut: "$60",
    priceDetail: "$35 test + $25 call-out",
    note: "Health Check Before You Replace",
    icon: "test",
    requestServiceId: "batteries",
  },
  {
    id: "battery-replace",
    name: "Battery Replacement",
    price: "$49+",
    comeOut: "$74+",
    priceDetail: "$49+ labor + $25 call-out. Battery extra.",
    note: "Labor Starting Price — Battery Cost Separate",
    icon: "battery",
    requestServiceId: "batteries",
  },
  {
    id: "fuel",
    name: "Fuel Delivery",
    price: "$45",
    comeOut: "$70",
    priceDetail: "$45 delivery + $25 call-out",
    note: "Enough Fuel To Reach A Station",
    icon: "fuel",
    requestServiceId: "fuel-delivery",
  },
  {
    id: "lockout",
    name: "Lockout Service",
    price: "$45",
    comeOut: "$70",
    priceDetail: "$45 unlock + $25 call-out",
    note: "Unlock When Keys Are Locked Inside",
    icon: "lockout",
    requestServiceId: "lockouts",
  },
] as const;

/** Mount / balance / install by vehicle class (client schedule). */
export const mountBalanceTiers = [
  {
    id: "class-a",
    classLabel: "Class A",
    name: "Compacts",
    example: "Honda Civic And Similar",
    price: "$18",
  },
  {
    id: "class-b",
    classLabel: "Class B",
    name: "Sedans And Larger Two-Door Vehicles",
    example: "Camry, Accord, Coupes",
    price: "$20",
  },
  {
    id: "class-c",
    classLabel: "Class C",
    name: "Smaller SUVs",
    example: "Equinox LT And Similar",
    price: "$22",
  },
  {
    id: "class-d",
    classLabel: "Class D",
    name: "Larger SUVs And Trucks",
    example: "Tahoe, Escalade, Navigator",
    price: "$25",
  },
] as const;
