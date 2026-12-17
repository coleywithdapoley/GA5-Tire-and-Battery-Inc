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
    "Clear mobile pricing for The Box around Inkster. Battery installation is free inside The Box when you buy the battery from GA5. Tire installation is $18 to $25 per tire. We do not charge your credit card until your product ships.",
  feeLabel: "Road Service Charge / Call-Out Fee",
  feeAmount: site.mobileServiceFee,
  feeNote:
    "Included in every Common Service Price below. For a battery bought somewhere else, or installed outside The Box, add this call-out once, plus installation and the battery.",
  boxPromoTitle: "Free Battery Installation In The Box",
  boxPromoBody:
    "Buy the battery from GA5 and we install it free inside The Box. A battery bought somewhere else, or installed outside The Box, is the $25 call-out, plus installation from $49, plus the battery.",
  tireCouponEyebrow: "Tire Set Coupon",
  tireCouponTitle: "$50 or $100 Off a Set of 4",
  tireCouponBody:
    "$50 off a set of 4 tires priced from $450 to $749. $100 off a set of 4 tires priced at $750 or more. Mount, balance, and install is still $18, $20, $22, or $25 per tire by vehicle class.",
  disclaimer:
    "Prices shown are starting rates for common jobs. We do not charge your credit card until your product ships. Tire installation is charged by vehicle class. Battery installation is free in The Box when you buy the battery from GA5. Pay with Stripe only when GA5 asks for a deposit or invoice payment.",
  partsNote:
    "Tire and battery prices on the shop pages are starting prices. We do not charge your credit card until your product ships. Tire installation is $18 to $25 per tire. Battery installation is free in The Box when you buy the battery from GA5.",
  mountTitle: "Mount · Balance · Install",
  mountIntro:
    "Labor by vehicle class, per tire. These rates apply when we mount and balance, including tires you buy from GA5. The $25 call-out is not added on top of these rates inside The Box.",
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
