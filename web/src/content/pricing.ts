import { site } from "@/content/site";

export const mobileServiceFeeAmount = 25;

export const pricingCopy = {
  eyebrow: "GA5 Service Pricing",

  title: "Know Your Price Before We Arrive.",

  subtitle:
    "Transparent pricing for professional mobile tire and battery services. Select your service, review estimated costs and request an appointment.",

  feeLabel: "Mobile Service Fee",
  feeAmount: site.mobileServiceFee,

  feeNote:
    "A $25 mobile service fee applies once per service visit, not per tire or individual service. Additional travel charges may apply outside our standard service area.",

  boxPromoTitle: "Free Battery Installation",

  boxPromoBody:
    "Purchase a qualifying automotive battery through GA5, including Interstate Batteries, and receive free standard battery installation. The $25 mobile service fee still applies.",

  tireOffersEyebrow: "Tire Savings",

  tireOffersTitle: "Manufacturer Rebates & Offers",

  tireOffersBody:
    "Explore available manufacturer rebates and special offers on qualifying tires. Eligibility, purchase requirements and expiration dates vary by manufacturer.",

  disclaimer:
    "All prices shown are starting rates for standard services. Tires, batteries, fuel and replacement parts are sold separately. Additional charges may apply depending on vehicle type, tire size, travel distance and service requirements. Final pricing is confirmed before service.",

  partsNote:
    "Product prices are separate from installation charges unless otherwise stated in a qualifying promotional offer.",

  mountTitle: "Tire Installation Packages",

  mountIntro:
    "Choose the number of tires you need installed. Every standard package includes mounting, balancing and installation. The $25 mobile service fee applies once per visit. Tires are sold separately.",

  estimateTitle: "Estimate Your Service Cost",

  estimateIntro:
    "Select your service and enter your service ZIP code to review an estimated starting price before requesting an appointment.",

} as const;


/* =========================================
   TIRE INSTALLATION PACKAGES
========================================= */

export const mountBalanceTiers = [
  {
    id: "class-a",
    classLabel: "1 Tire",
    name: "Single Tire Installation",
    quantity: 1,
    installation: 35,
    total: 35 + mobileServiceFeeAmount,
    example: "$60 total with mobile service fee",
    price: "$35",
    bestValue: false,
  },
  {
    id: "class-b",
    classLabel: "2 Tires",
    name: "Two Tire Installation",
    quantity: 2,
    installation: 60,
    total: 60 + mobileServiceFeeAmount,
    example: "$85 total with mobile service fee",
    price: "$60",
    bestValue: false,
  },
  {
    id: "class-c",
    classLabel: "3 Tires",
    name: "Three Tire Installation",
    quantity: 3,
    installation: 80,
    total: 80 + mobileServiceFeeAmount,
    example: "$105 total with mobile service fee",
    price: "$80",
    bestValue: false,
  },
  {
    id: "class-d",
    classLabel: "4 Tires",
    name: "Four Tire Installation",
    quantity: 4,
    installation: 100,
    total: 100 + mobileServiceFeeAmount,
    example: "$125 total with mobile service fee",
    price: "$100",
    bestValue: true,
  },
] as const;


/* =========================================
   SERVICE CATEGORIES
========================================= */

export const pricingCategories = [
  {
    id: "tires",
    title: "Tire & Wheel Services",
    description:
      "Professional tire installation, repairs and wheel services at your home, workplace or eligible service location.",
    image: "/images/tire-mounting.png",
    imageAlt: "Professional mobile tire mounting service",
  },
  {
    id: "batteries",
    title: "Battery Services",
    description:
      "Convenient automotive battery testing, installation and jump-start services.",
    image: "/images/battery-installation.png",
    imageAlt: "Professional automotive battery installation",
  },
  {
    id: "roadside",
    title: "Roadside Assistance",
    description:
      "On-location assistance when unexpected vehicle problems leave you stranded.",
    image: "/images/vehicle-lockout.png",
    imageAlt: "Mobile vehicle roadside assistance",
  },
] as const;


/* =========================================
   STANDARD SERVICE PRICES
========================================= */

export const pricingItems = [
  {
    id: "flat-repair",
    category: "tires",
    name: "Flat Tire Repair",
    labor: 50,
    price: "$50",
    comeOut: "$75",
    priceDetail: "$50 per tire + $25 mobile service fee",
    note: "Available when the tire can be safely repaired.",
    icon: "repair",
    requestServiceId: "tire-repair",
  },
  {
    id: "tire-change",
    category: "tires",
    name: "Spare Tire Change",
    labor: 45,
    price: "$45",
    comeOut: "$70",
    priceDetail: "$45 per tire + $25 mobile service fee",
    note: "Installation of your usable spare tire.",
    icon: "tire",
    requestServiceId: "tire-change",
  },
  {
    id: "jump-start",
    category: "batteries",
    name: "Jump Start",
    labor: 45,
    price: "$45",
    comeOut: "$70",
    priceDetail: "$45 per vehicle + $25 mobile service fee",
    note: "Professional assistance when your vehicle battery needs a jump start.",
    icon: "jump",
    requestServiceId: "jump-starts",
  },
  {
    id: "battery-test",
    category: "batteries",
    name: "Battery Testing",
    labor: 35,
    price: "$35",
    comeOut: "$60",
    priceDetail: "$35 per battery + $25 mobile service fee",
    note: "Check your automotive battery's condition before replacement.",
    icon: "test",
    requestServiceId: "batteries",
  },
  {
    id: "battery-replace",
    category: "batteries",
    name: "Battery Installation",
    labor: 60,
    price: "FREE or $60+",
    comeOut: "$25 or $85+",
    priceDetail:
      "Purchased through GA5: FREE standard installation + $25 mobile service fee. Purchased elsewhere: $60+ installation + $25 mobile service fee.",
    note:
      "Free standard installation applies to qualifying automotive batteries purchased through GA5, including Interstate Batteries. Battery sold separately.",
    icon: "battery",
    requestServiceId: "batteries",
  },
  {
    id: "fuel",
    category: "roadside",
    name: "Fuel Delivery",
    labor: 50,
    price: "$50",
    comeOut: "$75",
    priceDetail: "$50 per delivery + $25 mobile service fee",
    note: "Cost of fuel is additional.",
    icon: "fuel",
    requestServiceId: "fuel-delivery",
  },
  {
    id: "lockout",
    category: "roadside",
    name: "Lockout Service",
    labor: 50,
    price: "$50",
    comeOut: "$75",
    priceDetail: "$50 per vehicle + $25 mobile service fee",
    note: "Vehicle entry assistance when keys are locked inside.",
    icon: "lockout",
    requestServiceId: "lockouts",
  },
] as const;


/* =========================================
   BATTERY INSTALLATION PROMOTION
========================================= */

export const batteryInstallationPromo = {
  title: "Free Battery Installation",
  installation: 0,
  mobileFee: mobileServiceFeeAmount,
  total: mobileServiceFeeAmount,
  image: "/images/pricing-battery-promo.png",

  description:
    "Purchase a qualifying automotive battery through GA5, including Interstate Batteries, and receive free standard mobile battery installation.",

  terms:
    "Qualifying battery purchase through GA5 required. The battery is sold separately. The $25 mobile service fee applies once per visit. Additional travel or nonstandard installation charges may apply.",

} as const;


/* =========================================
   PRICING FREQUENTLY ASKED QUESTIONS
========================================= */

export const pricingFaqs = [
  {
    question: "What does the mobile service fee cover?",
    answer:
      "The $25 mobile service fee covers bringing our mobile service equipment and technician to your location within our standard service area. This fee applies once per visit, not per tire or individual service.",
  },
  {
    question: "Do I pay the mobile service fee for each tire?",
    answer:
      "No. The standard $25 mobile service fee is charged once per visit. For example, installing four tires costs $100 for standard installation plus one $25 mobile service fee, for a starting service total of $125. Tires are sold separately.",
  },
  {
    question: "Can I purchase tires elsewhere and have GA5 install them?",
    answer:
      "Yes. GA5 can install compatible tires purchased from another retailer, provided the tires and vehicle meet our service and safety requirements.",
  },
  {
    question: "Is mounting and balancing included?",
    answer:
      "Yes. Our standard tire installation packages include mounting, balancing and installation. Tires, replacement parts and additional specialty services are sold separately.",
  },
  {
    question: "Will I pay additional fees outside the standard service area?",
    answer:
      "Additional travel charges may apply outside our standard service area. Your location and service requirements will be reviewed before your appointment is confirmed.",
  },
  {
    question: "Does the quoted service price include tires or batteries?",
    answer:
      "No. Tire and battery prices are separate from service charges unless specifically included in an advertised promotional offer.",
  },
  {
    question: "Is battery installation really free?",
    answer:
      "Yes. Standard battery installation is free when you purchase a qualifying automotive battery through GA5, including Interstate Batteries. You are responsible for the battery purchase price and the $25 mobile service fee. Additional travel or nonstandard installation charges may apply.",
  },
  {
    question: "Can GA5 install a battery I purchased elsewhere?",
    answer:
      "Yes, subject to vehicle compatibility and service requirements. Standard installation for a customer-supplied battery starts at $60, plus the $25 mobile service fee, for a starting service total of $85.",
  },
  {
    question: "How do I redeem the free battery installation offer?",
    answer:
      "Visit our Shop Batteries page and complete the battery request form. GA5 will assist you with finding a compatible battery, confirming promotional eligibility and reviewing installation availability at your location.",
  },
  {
    question: "Does GA5 offer free tire shipping?",
    answer:
      "GA5 offers free nationwide shipping on eligible tire orders. Mobile installation is a separate service available in select Metro Detroit, Michigan areas.",
  },
  {
    question: "Are manufacturer rebates included in the advertised price?",
    answer:
      "Manufacturer rebates and promotional offers are subject to their individual terms, qualifying products, purchase requirements and expiration dates. Review the current offer details before purchasing.",
  },
  {
    question: "When am I required to pay a deposit?",
    answer:
      "Certain orders or appointments may require a deposit. GA5 will communicate any applicable deposit requirements before confirming your service.",
  },
  {
    question: "What happens if my tire cannot be safely repaired?",
    answer:
      "Our technician will explain the condition of your tire and discuss available replacement options. GA5 will not perform a repair that compromises vehicle or customer safety.",
  },
  {
    question: "Are the prices shown guaranteed final prices?",
    answer:
      "Displayed prices are starting estimates for standard services. Final pricing may vary depending on vehicle type, tire size, location, required parts and additional service requirements.",
  },
] as const;
