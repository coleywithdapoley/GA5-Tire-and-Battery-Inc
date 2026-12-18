export const site = {
  name: "GA5 Tire and Battery Inc",
  shortName: "GA5",
  tagline:
    "Shop tires and batteries. We install them where you are — plus roadside help in The Box around Inkster.",
  description:
    "GA5 Tire and Battery Inc sells tires and batteries with mobile installation in The Box around Inkster. Order a tire or battery — we do not charge your credit card until your product ships — then we come to you. Flat tires, jump starts, fuel delivery, and lockouts stay available.",
  locationLabel: "Inkster & The Box",
  baseCity: "Inkster",
  baseZip: "48141",
  serviceArea:
    "The Box: I-275 on the west, I-94 on the south, M-39 on the east, I-96 on the north",
  serviceAreaNote:
    "Outside The Box is still available. An additional travel fee may apply.",
  /** Cities inside The Box radius from granddad’s map, plus edge communities on the flyer list. */
  serviceAreaCities: [
    "Westland",
    "Garden City",
    "Inkster",
    "Wayne",
    "Livonia",
    "Dearborn Heights",
    "Redford Twp",
    "Canton (east side)",
    "Detroit (west side)",
  ] as const,
  serviceAreaCitiesPlain:
    "Westland, Garden City, Inkster, Wayne, Livonia, Dearborn Heights, Redford Twp, Canton (east side), and Detroit (west side)",
  responseNote: "Typically within 45 minutes from Inkster (48141)",
  url: "https://www.ga5tireandbattery.com",
  phone: "(248) 429-7615",
  phoneHref: "tel:+12484297615",
  smsHref: "sms:+12484297615",
  email: "service@ga5tireandbattery.com",
  emailHref: "mailto:service@ga5tireandbattery.com",
  stripeNote:
    "For deposits or invoices as directed by GA5. Call us if you are unsure what to pay.",
  address: {
    street: "Inkster, MI",
    city: "Inkster",
    state: "MI",
    postalCode: "48141",
    full: "Inkster, MI 48141 — Mobile service in The Box",
    mapsHref:
      "https://maps.google.com/?q=Inkster,+MI+48141",
  },
  geo: {
    latitude: 42.2942,
    longitude: -83.3099,
  },
  hours: [
    { days: "Mon – Sat", time: "Same-day service in most areas" },
    { days: "Sunday", time: "Call for availability" },
  ],
  hoursSummary: "Same-day mobile service in most of The Box",
  mobileServiceFee: "$25",
  nav: [
    { label: "Home", href: "/" },
    {
      label: "Shop Tires",
      href: "/shop/tires",
      children: [
        { label: "Find your tires", href: "/shop/tires" },
        { label: "Deals & Rebates", href: "/deals" },
      ],
    },
    {
      label: "Shop Batteries",
      href: "/shop/batteries",
      children: [{ label: "Request a battery", href: "/shop/batteries" }],
    },
    {
      label: "Services",
      href: "/services",
      children: [
        { label: "Mobile installation", href: "/services" },
        { label: "Service pricing", href: "/pricing" },
        { label: "Request service", href: "/request" },
      ],
    },
    { label: "Deals & Rebates", href: "/deals" },
    { label: "Installation", href: "/services#installation" },
    { label: "FAQ", href: "/faq" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  mainRoutes: [
    "/",
    "/shop/tires",
    "/shop/batteries",
    "/deals",
    "/services",
    "/pricing",
    "/request",
    "/contact",
    "/about",
    "/partners",
    "/faq",
  ] as const,
  ctas: {
    shopTires: "Shop Tires",
    shopBatteries: "Shop Batteries",
    roadsideHelp: "Roadside help",
    requestService: "Request Service",
    callNow: "Call Now",
    getDirections: "Service Area",
    viewServices: "View Services",
    textShop: "Text Us",
    submitRequest: "Submit Request",
    submitOrder: "Submit order request",
    sendMessage: "Send Message",
    payWithStripe: "Pay with Stripe",
    contactUs: "Contact Us",
    fullRequestForm: "Full Request Form",
  },
  forms: {
    demoNote:
      "Form delivery is not connected yet. Set NEXT_PUBLIC_FORMSPREE_ID in Vercel to email the shop. Call or text for immediate help.",
    liveNote: "We will review your message during business hours and follow up by phone or text.",
    requestSuccessDemo:
      "Thank you. Your request was recorded on this device (demo). Please call us to confirm — we come to you.",
    requestSuccessLive:
      "Thank you. Your request was sent. We will call or text to confirm — we come to you.",
    messageSuccessDemo:
      "Thank you. Your message was recorded on this device (demo). Call us if you need help today.",
    messageSuccessLive:
      "Thank you. Your message was sent. We will follow up as soon as we can.",
    orderSuccessDemo:
      "Thank you. Your order request was recorded on this device (demo). Please call us so we can confirm. We do not charge your credit card until your product ships.",
    orderSuccessLive:
      "Thank you. Your order request was sent. We will reply within 24 hours. We do not charge your credit card until your product ships.",
  },
} as const;

export const homeHowItWorks = [
  {
    step: "1",
    title: "Find your tires",
    description: "Search by vehicle or tire size.",
  },
  {
    step: "2",
    title: "Select products",
    description: "Review fitment and price. We confirm availability within about 24 hours.",
  },
  {
    step: "3",
    title: "Choose fulfillment",
    description:
      "Delivery where we can ship, or mobile installation in The Box. Tire installation is charged by vehicle class.",
  },
  {
    step: "4",
    title: "Complete the order",
    description:
      "We do not charge your credit card until your product ships. Battery installation is free in The Box when you buy the battery from GA5.",
  },
] as const;

export const homeTrustPoints = [
  "Nationwide tire shipping",
  "Mobile installation in select areas",
  "Tires in the search",
  "Coupons and rebates",
  "Call or text for help",
] as const;

/** Schema.org opening hours — mobile business; refine when hours are finalized */
export const openingHoursSpecification = [
  {
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ] as const,
    opens: "08:00",
    closes: "20:00",
  },
] as const;
