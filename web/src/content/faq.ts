import { site } from "@/content/site";

export type FaqItem = {
  question: string;
  answer: string;
};

export const faqCopy = {
  eyebrow: "Customer Support",
  title: "How Can We Help You?",
  subtitle:
    "Find answers about tire and battery purchases, shipping, service pricing and mobile installation appointments.",
} as const;

export const faqSections: readonly {
  title: string;
  items: readonly FaqItem[];
}[] = [
  {
    title: "About GA5 Tire & Battery",
    items: [
      {
        question: "Who is GA5 Tire & Battery?",
        answer:
          "GA5 Tire & Battery Inc. is a nationwide online tire and battery retailer based in Metro Detroit, Michigan. We offer competitive pricing, leading automotive brands, personalized customer support and convenient mobile installation in select service areas.",
      },
      {
        question: "Why should I shop with GA5?",
        answer:
          "We make purchasing tires and batteries convenient by combining online shopping, trusted brands, competitive pricing, flexible payment options when available and personalized customer assistance. Eligible local customers can also have their purchases professionally installed without visiting a traditional tire shop.",
      },
      {
        question: "Do you have a physical storefront?",
        answer:
          "GA5 operates as an online retailer and mobile installation provider. Customers can shop online without visiting a physical storefront.",
      },
      {
        question: "Do I have to live in Michigan to shop with GA5?",
        answer:
          "No. Customers nationwide can purchase eligible products for delivery. Our mobile installation services are available in select Metro Detroit communities.",
      },
    ],
  },
  {
    title: "Shopping for Tires",
    items: [
      {
        question: "What tire brands do you carry?",
        answer:
          "Our selection includes leading brands such as Michelin, Goodyear, Bridgestone, Continental, Pirelli, Cooper, Hankook, Kumho, General Tire, Falken and Dunlop, subject to availability. We offer options across different budgets and driving needs.",
      },
      {
        question: "How do I find the correct tire size for my vehicle?",
        answer:
          "Use our online tire search tool to search by vehicle or tire size. You can also find your vehicle's recommended tire size on the driver's door information sticker or in your owner's manual.",
      },
      {
        question: "What if I don't know which tires to purchase?",
        answer:
          "Contact our customer support team for assistance exploring suitable tire options based on your vehicle, driving habits, performance preferences and budget.",
      },
      {
        question: "Can I purchase just one tire instead of a complete set?",
        answer:
          "Yes. You may purchase individual tires or multiple tires, depending on availability. Contact our team if you need assistance selecting a compatible replacement.",
      },
      {
        question: "Do you sell both new and used tires?",
        answer:
          "Yes. GA5 offers new tires and select used tires, subject to inventory availability. Contact our team for information about available used tire sizes, condition and pricing.",
      },
      {
        question: "What if the tire I need is not listed online?",
        answer:
          "Submit a product request or contact our customer support team. We will check available inventory and assist you with pricing and ordering options.",
      },
    ],
  },
  {
    title: "Shopping for Batteries",
    items: [
      {
        question: "How do I know which battery fits my vehicle?",
        answer:
          "Provide your vehicle's year, make and model, or your battery group size if known. Our team can assist with identifying a compatible replacement based on your vehicle's requirements.",
      },
      {
        question: "How do I order a battery?",
        answer:
          "Visit our Shop Batteries page and submit a product request. Our team will assist you with battery selection, availability, pricing and delivery or installation options.",
      },
      {
        question: "Can batteries be shipped nationwide?",
        answer:
          "Contact GA5 for battery delivery availability before ordering. Options depend on battery type, destination and applicable carrier restrictions.",
      },
      {
        question: "What is a battery core charge?",
        answer:
          "A core charge is an additional charge associated with certain replacement batteries that encourages customers to return their old battery for recycling. Contact our team to confirm whether a core charge applies to your purchase.",
      },
      {
        question: "Do you offer battery testing and installation?",
        answer:
          "Yes. Battery testing and professional mobile battery installation are available in eligible local service areas.",
      },
    ],
  },
  {
    title: "Ordering & Customer Support",
    items: [
      {
        question: "How do I purchase tires online?",
        answer:
          "Visit our Shop Tires page, search by vehicle or tire size, compare available brands and prices, select your desired quantity and add your tires to the shopping cart. Review available delivery and payment options before completing your purchase.",
      },
      {
        question: "How does the product request form work?",
        answer:
          "Submit your contact information and the product you need. Our team will review your request, confirm availability and pricing, and assist you with the next steps. Submitting a product request does not require payment or commit you to a purchase.",
      },
      {
        question: "Can I order over the phone?",
        answer: `Contact our customer support team at ${site.phone} for assistance with product selection and placing your order.`,
      },
      {
        question: "Can I change or cancel my order?",
        answer:
          "Contact our team as soon as possible. Changes and cancellations depend on whether your order has already been processed or shipped.",
      },
      {
        question: "What are your customer service hours?",
        answer:
          "Our operating hours are 8 AM to 8 PM, seven days a week.",
      },
      {
        question: "How can I contact customer support?",
        answer: `Call or text ${site.phone}, email ${site.email}, or visit our Contact Us page for assistance with products, orders, shipping, installation and other inquiries.`,
      },
    ],
  },
  {
    title: "Payments, Financing & Special Offers",
    items: [
      {
        question: "What payment methods do you accept?",
        answer:
          "Available payment methods are displayed at checkout or provided when your requested product and pricing have been confirmed.",
      },
      {
        question: "Do you offer financing or payment plans?",
        answer:
          "Contact GA5 to confirm whether financing or payment plans are available for your purchase. Any available options are subject to the provider's approval and terms.",
      },
      {
        question: "Do you offer discounts, coupons or manufacturer rebates?",
        answer:
          "Visit our Deals & Rebates page to explore available promotions, manufacturer incentives, seasonal discounts and special offers.",
      },
      {
        question: "How do manufacturer rebates work?",
        answer:
          "Manufacturer rebates are subject to individual eligibility requirements, purchase dates and redemption instructions. A mail-in rebate is generally claimed separately and is not an immediate discount in your shopping cart. Review the specific offer before purchasing and retain your proof of purchase.",
      },
      {
        question: "Can I combine multiple coupons or promotional offers?",
        answer:
          "Promotional eligibility and restrictions vary by offer. Please review the applicable terms or contact our team before completing your purchase.",
      },
    ],
  },
  {
    title: "Shipping, Returns & Warranties",
    items: [
      {
        question: "Where do you ship?",
        answer:
          "GA5 offers nationwide shipping on eligible tire orders. Please contact us to confirm battery delivery availability for your location.",
      },
      {
        question: "How much does shipping cost?",
        answer:
          "GA5 offers free nationwide tire shipping on eligible tire orders. Battery shipping and other delivery costs may vary. Review your order details before completing your purchase.",
      },
      {
        question: "How long will my order take to arrive?",
        answer:
          "Delivery times vary based on product availability, warehouse location, carrier schedules and destination.",
      },
      {
        question: "How can I track my order?",
        answer:
          "Contact our customer support team with your order information for assistance obtaining shipment status and available tracking details.",
      },
      {
        question: "What if I receive the wrong or damaged product?",
        answer:
          "Contact our team as soon as possible. Retain the original packaging and take photographs of the product and any visible shipping damage. Do not install the product until the issue has been reviewed.",
      },
      {
        question: "Can I return tires or batteries?",
        answer:
          "Return eligibility depends on the product, its condition and the applicable return policy. Contact our team before returning merchandise or installing a product you may wish to return.",
      },
      {
        question: "Do your products include warranties?",
        answer:
          "Warranty coverage varies by manufacturer, product and condition. Contact our customer support team for assistance understanding the warranty applicable to your purchase.",
      },
    ],
  },
  {
    title: "Mobile Installation & Service Coverage",
    items: [
      {
        question: "What is mobile installation?",
        answer:
          "Mobile installation brings professional tire and battery services directly to your home, workplace or another eligible location, eliminating the need to visit a traditional tire shop.",
      },
      {
        question: "How do I check standard service coverage?",
        answer:
          "Visit our Check Your Area page and enter the ZIP code where your vehicle will be serviced. ZIP codes help screen for coverage; your physical address and technician availability must be reviewed before service is confirmed.",
      },
      {
        question: "Which areas do you service?",
        answer: `Our local service coverage includes select communities in and around ${site.serviceAreaCitiesPlain}. Eligible addresses within our standard service area have no additional travel charge. The $25 mobile service fee and any applicable installation or service charges still apply. Enter your ZIP code on our availability page or contact us to confirm installation for your address.`,
      },
      {
        question: "Can I request installation outside the standard service area?",
        answer:
          "Service outside our standard coverage area may be accommodated depending on location, technician availability and applicable travel fees.",
      },
      {
        question: "Can I purchase tires or batteries without installation?",
        answer:
          "Absolutely. Mobile installation is optional. You can purchase eligible products directly from GA5 for delivery and arrange installation separately.",
      },
      {
        question: "Do you install tires or batteries purchased elsewhere?",
        answer:
          "Contact our team to confirm installation availability, pricing and product compatibility for tires or batteries purchased from another retailer.",
      },
      {
        question: "Is mobile installation included in the product price?",
        answer:
          "Installation is generally priced separately unless specifically included in a qualifying promotional offer. Visit our Pricing page for current installation rates.",
      },
      {
        question: "How does the mobile service fee work?",
        answer:
          "Our standard $25 mobile service fee applies once per service visit, not per tire, battery or individual service. The fee applies within our standard service area, including qualifying free battery installation visits. Additional travel charges may apply outside standard coverage.",
      },
      {
        question: "How much does standard tire installation cost?",
        answer:
          "Standard mounting, balancing and installation costs $35 for one tire, $60 for two, $80 for three or $100 for four. With the $25 mobile service fee, starting totals are $60, $85, $105 and $125 respectively. Tires are sold separately. Additional travel or specialty service charges may apply.",
      },
      {
        question: "Do you offer free battery installation?",
        answer:
          "Purchase a qualifying battery from GA5 and receive free standard installation in eligible mobile service areas. The $25 mobile service fee still applies. The battery is sold separately, and additional travel or nonstandard service charges may apply.",
      },
      {
        question: "How do I schedule mobile installation?",
        answer:
          "Visit Request Service, select your service, provide vehicle and location details, choose an appointment preference and submit your contact information. GA5 will review availability and pricing before confirming an appointment.",
      },
      {
        question: "Does submitting a service request confirm my appointment?",
        answer:
          "No. Submitting a request lets GA5 review your service needs, location and preferences. Your appointment is confirmed after our team contacts you.",
      },
      {
        question: "Do I need to pay to submit a service request?",
        answer:
          "No payment is required to submit a service request. GA5 will explain any applicable deposit or payment requirements before confirming service.",
      },
      {
        question: "Can I request same-day installation?",
        answer:
          "Yes. You can request same-day service, subject to technician availability, service location and the work required.",
      },
      {
        question: "Can you install tires and a battery during the same visit?",
        answer:
          "Yes, subject to product and technician availability. Let our team know which products and services you need when requesting your appointment.",
      },
    ],
  },
  {
    title: "Roadside Assistance",
    items: [
      {
        question: "Do you provide roadside assistance?",
        answer:
          "Yes. GA5 provides select roadside assistance services within eligible local coverage areas, subject to technician availability.",
      },
      {
        question: "What roadside services do you offer?",
        answer:
          "Available services include flat tire repair, spare tire changes, tire replacement, battery jump-starts, battery replacement, vehicle lockouts and emergency fuel delivery.",
      },
      {
        question: "How do I request roadside assistance?",
        answer: `Call or text ${site.phone} with your location, vehicle information and the service you need. Our team will confirm technician availability and applicable pricing.`,
      },
      {
        question: "How much does roadside assistance cost?",
        answer:
          "Pricing varies by service, location and any necessary replacement products or parts. Visit our Pricing page for standard service rates. Fuel and replacement products are sold separately.",
      },
      {
        question: "Is roadside assistance available 24/7?",
        answer:
          "No. Our operating hours are 8 AM to 8 PM, seven days a week. Roadside assistance depends on service area and technician availability.",
      },
      {
        question: "Do you provide roadside assistance on interstate highways?",
        answer:
          "No. GA5 does not perform roadside services on interstate highways. Services are available at eligible locations including driveways, public parking lots and local streets when conditions permit.",
      },
    ],
  },
];

export const faqItems = faqSections.flatMap(
  (section) => section.items
);
