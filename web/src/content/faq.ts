import { site } from "@/content/site";

/**
 * Free installation is only a battery bought from GA5 and installed inside The Box.
 * Tire mount, balance, and install stays $18 / $20 / $22 / $25 per tire.
 * A set of 4 tires is $50 off from $450 to $749, or $100 off at $750 or more.
 */
export type FaqItem = {
  question: string;
  answer: string;
};

export const faqCopy = {
  eyebrow: "FAQ",
  title: "Frequently Asked Questions",
  subtitle:
    "Mobile tires, batteries, and roadside help inside The Box. Battery installation is free in The Box when you buy the battery from GA5.",
} as const;

export const faqSections: readonly {
  title: string;
  items: readonly FaqItem[];
}[] = [
  {
    title: "Services & Coverage",
    items: [
      {
        question: "What mobile services does GA5 Tire and Battery Inc offer?",
        answer:
          "We come to you inside The Box for tire sales, mobile mounting and balancing, flat tire repair, seasonal tire swaps, spare tire installation, battery replacement, jump starts, fuel delivery, and lockout assistance. Prices on the shop pages are starting prices. We confirm the tire or battery before we roll.",
      },
      {
        question: "Where do you offer mobile service?",
        answer: `Homes, workplaces, and public parking lots inside The Box: ${site.serviceAreaCitiesPlain}. The highways around that area are I-96 on the north, I-275 on the west, I-94 on the south, and M-39 on the east. Outside The Box is still available. A travel fee may apply.`,
      },
      {
        question: "Do you offer emergency roadside service?",
        answer:
          "Yes, in driveways, public parking lots, and on city streets. Our insurance does not cover roadside work on the Interstate Highway System.",
      },
      {
        question: "Can you install both tires and a new battery in the same visit?",
        answer:
          "Yes. Say so when you call or submit a request. We can handle both in one stop once the parts are confirmed.",
      },
    ],
  },
  {
    title: "Tires, Batteries & Warranties",
    items: [
      {
        question: "Do you sell both new and used tires?",
        answer:
          "Yes. We sell new and used car and light truck tires. Tell us the size, or your vehicle’s year, make, and model, and we will confirm what we can get. The shop page shows starting prices, not a live warehouse count.",
      },
      {
        question: "Do you charge extra to install tires I bought somewhere else?",
        answer:
          "Mount, balance, and install is the same rate whether you buy the tires from GA5 or bring your own: $18, $20, $22, or $25 per tire by vehicle class. A set of 4 tires priced from $450 to $749 is $50 off the tires. A set of 4 priced at $750 or more is $100 off the tires. Installation is still charged.",
      },
      {
        question: "Do your used tires come with a warranty?",
        answer: "Yes. Used tires we sell are backed by a 90-day limited warranty.",
      },
      {
        question: "What kind of warranty comes with a new battery?",
        answer:
          "Every new battery we install includes an 18- to 48-month replacement warranty, depending on the battery you choose.",
      },
      {
        question: "Where can I find my tire size?",
        answer:
          "On the sidewall of your current tire, or on the sticker inside the driver’s door jamb.",
      },
    ],
  },
  {
    title: "Pricing, Payments & Booking",
    items: [
      {
        question: "How much does installation cost?",
        answer:
          "Battery installation is free in The Box when you buy the battery from us. We bring the battery, install it, and take the old one. If you bought the battery somewhere else, or we install it outside The Box, the price is the $25 call-out, plus installation from $49, plus the battery. Tire mount, balance, and install is $18 per tire on small compacts, $20 on sedans and mid-size two-door vehicles, $22 on smaller SUVs, and $25 on large SUVs, pickup trucks, and cargo vans. Roadside prices on the Pricing page already include the $25 road service charge.",
      },
      {
        question: "What payment methods do you accept?",
        answer:
          "Major credit and debit cards through Stripe. GA5 sends a Stripe payment link for a deposit or invoice. We do not charge your card until your product ships. Roadside jobs are confirmed before we roll.",
      },
      {
        question: "When do you charge my card?",
        answer:
          "On a tire or battery order, we do not charge your credit card until your product ships. On roadside help, we confirm the job with you before we come out. Pay with Stripe only when GA5 asks for a deposit or invoice payment.",
      },
      {
        question: "How fast can you get to me?",
        answer:
          "Roadside help inside The Box is typically within 45 minutes from Inkster. A tire or battery order is different: we confirm fitment and availability within about 24 hours, then set your install time. Ordering a tire is not the same as a jump start.",
      },
      {
        question: "How do I book an appointment or get a quote?",
        answer: `Call ${site.phone}, email ${site.email}, or submit a request on this site with your vehicle’s year, make, and model and where you are. We confirm fitment, then dispatch.`,
      },
    ],
  },
];

export const faqItems = faqSections.flatMap((section) => section.items);
