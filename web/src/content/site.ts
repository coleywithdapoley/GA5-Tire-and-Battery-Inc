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
    { label: "Tires", href: "/shop/tires" },
    { label: "Batteries", href: "/shop/batteries" },
    { label: "Services", href: "/services" },
    { label: "Pricing", href: "/pricing" },
    { label: "Request", href: "/request" },
    { label: "Service Area", href: "/contact" },
    { label: "Partners", href: "/partners" },
  ],
  mainRoutes: [
    "/",
    "/shop/tires",
    "/shop/batteries",
    "/services",
    "/pricing",
    "/request",
    "/contact",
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

/** Homepage quick services — keep short and scannable */
export const homeServiceIcons = [
  {
    id: "tires",
    label: "Tires",
    detail: "Order & install",
    icon: "tire",
    /** Prefills the request form */
    requestServiceId: "tire-change",
    image: "/images/service-tire-change-branded.jpg",
    imageAlt: "On-site tire service",
  },
  {
    id: "batteries",
    label: "Batteries",
    detail: "Order & install",
    icon: "battery",
    requestServiceId: "batteries",
    image: "/images/service-batteries-branded.jpg",
    imageAlt: "Mobile battery service",
  },
  {
    id: "jumps",
    label: "Jump Starts",
    detail: "Get going",
    icon: "jump",
    requestServiceId: "jump-starts",
    image: "/images/service-jump-start.jpg",
    imageAlt: "Mobile jump start",
  },
  {
    id: "fuel",
    label: "Fuel Delivery",
    detail: "Out of gas",
    icon: "fuel",
    requestServiceId: "fuel-delivery",
    image: "/images/service-fuel-branded.jpg",
    imageAlt: "Emergency fuel delivery",
  },
  {
    id: "lockouts",
    label: "Lockouts",
    detail: "Locked out",
    icon: "lockout",
    requestServiceId: "lockouts",
    image: "/images/service-lockout-branded.jpg",
    imageAlt: "Vehicle lockout service",
  },
  {
    id: "mount",
    label: "Mount & Balance",
    detail: "On-site",
    icon: "mount",
    requestServiceId: "mount-balance",
    image: "/images/service-mount-balance-branded.jpg",
    imageAlt: "Mobile mount and balance",
  },
] as const;

export const homeHowItWorks = [
  {
    step: "1",
    title: "Choose a path",
    description: "Shop tires, shop batteries, or request roadside help.",
  },
  {
    step: "2",
    title: "We confirm",
    description:
      "For tires and batteries we confirm fitment and availability within about 24 hours, then set your install time.",
  },
  {
    step: "3",
    title: "You pay when it ships",
    description:
      "We do not charge your credit card until your product ships. Roadside jobs are confirmed before we roll.",
  },
  {
    step: "4",
    title: "We come to you",
    description:
      "The truck meets you at home, work, or roadside. Battery installation is free in The Box when you buy the battery from GA5. Tire installation is charged by vehicle class.",
  },
] as const;

export const homeTrustPoints = [
  "Professional & reliable",
  "Fair pricing",
  "Fully equipped mobile truck",
  "Detroit rooted",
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
