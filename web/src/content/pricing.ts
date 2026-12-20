
import { site } from "@/content/site";

export const pricingCopy = {
  eyebrow: "Pricing",
  title: "Affordable. Transparent. No Surprises.",

  subtitle:
    "Professional mobile tire and battery installation in select service areas. View our standard service rates and installation packages below.",

  feeLabel: "Mobile Service Fee",
  feeAmount: site.mobileServiceFee,

  feeNote:
    "A $25 mobile service fee applies once per service visit, not per tire or individual service. Promotional offers may have separate terms.",

  boxPromoTitle: "Free Battery Installation",

  boxPromoBody:
    "Purchase a qualifying battery from GA5 Tire & Battery and receive free standard battery installation in eligible service areas. Promotional terms and restrictions apply.",

  tireOffersEyebrow: "Tire Savings",

  tireOffersTitle: "Manufacturer Rebates & Offers",

  tireOffersBody:
    "Explore available manufacturer rebates and special offers on qualifying tires. Eligibility, purchase requirements and expiration dates vary by manufacturer.",

  disclaimer:
    "All prices shown are starting rates. Tires, batteries, fuel and replacement parts are sold separately. Additional charges may apply depending on vehicle type, tire size and service requirements.",

  partsNote:
    "Product prices are separate from installation charges unless otherwise stated in a qualifying promotional offer.",

  mountTitle: "Mount, Balance & Install",

  mountIntro:
    "Installation packages include mounting, balancing and installation. Prices are based on the total number of tires being installed. A $25 mobile service fee applies once per visit. Tires are sold separately.",
} as const;

export const pricingItems = [
  {
    id: "flat-repair",
    name: "Flat Tire Repair",
    price: "$50",
    comeOut: "$75",
    priceDetail: "$50 per tire + $25 mobile service fee",
    note: "When the tire can be safely repaired",
    icon: "repair",
    requestServiceId: "tire-repair",
  },
  {
    id: "tire-change",
    name: "Spare Tire Change",
    price: "$45",
    comeOut: "$70",
    priceDetail: "$45 per tire + $25 mobile service fee",
    note: "Installation of your usable spare tire",
    icon: "tire",
    requestServiceId: "tire-change",
  },
  {
    id: "jump-start",
    name: "Jump Start",
    price: "$45",
    comeOut: "$70",
    priceDetail: "$45 per vehicle + $25 mobile service fee",
    note: "Get your vehicle started again",
    icon: "jump",
    requestServiceId: "jump-starts",
  },
  {
    id: "battery-test",
    name: "Battery Testing",
    price: "$35",
    comeOut: "$60",
    priceDetail: "$35 per battery + $25 mobile service fee",
    note: "Check battery health before replacement",
    icon: "test",
    requestServiceId: "batteries",
  },
  {
    id: "battery-replace",
    name: "Battery Installation",
    price: "$60+",
    comeOut: "$85+",
    priceDetail: "$60+ per battery + $25 mobile service fee",
    note: "Standard installation. Battery sold separately.",
    icon: "battery",
    requestServiceId: "batteries",
  },
  {
    id: "fuel",
    name: "Fuel Delivery",
    price: "$50",
    comeOut: "$75",
    priceDetail: "$50 per delivery + $25 mobile service fee",
    note: "Cost of fuel is additional",
    icon: "fuel",
    requestServiceId: "fuel-delivery",
  },
  {
    id: "lockout",
    name: "Lockout Service",
    price: "$50",
    comeOut: "$75",
    priceDetail: "$50 per vehicle + $25 mobile service fee",
    note: "Vehicle entry when keys are locked inside",
    icon: "lockout",
    requestServiceId: "lockouts",
  },
] as const;

export const mountBalanceTiers = [
  {
    id: "class-a",
    classLabel: "1 Tire",
    name: "Single Tire Installation",
    example: "$75 total with mobile service fee",
    price: "$50",
  },
  {
    id: "class-b",
    classLabel: "2 Tires",
    name: "Two Tire Installation",
    example: "$105 total with mobile service fee",
    price: "$80",
  },
  {
    id: "class-c",
    classLabel: "3 Tires",
    name: "Three Tire Installation",
    example: "$145 total with mobile service fee",
    price: "$120",
  },
  {
    id: "class-d",
    classLabel: "Set of 4 Tires",
    name: "Four Tire Installation",
    example: "$165 total with mobile service fee",
    price: "$140",
  },
] as const;

