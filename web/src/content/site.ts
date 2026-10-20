export const site = {
  name: "GA5 Tire and Battery Inc",
  shortName: "GA5",
  tagline: "Mobile tire and battery roadside assistance — we come to you",
  description:
    "GA5 Tire and Battery Inc provides mobile tire and battery roadside assistance across Detroit and Metro Detroit. Flat tires, batteries, jump starts, fuel delivery, and more — at home, work, or roadside.",
  locationLabel: "Detroit & Metro Detroit",
  baseCity: "Inkster",
  baseZip: "48141",
  serviceArea:
    "Detroit, Inkster, Dearborn, Westland, Livonia, Taylor, Allen Park, Southgate, Romulus, and surrounding Metro Detroit",
  serviceAreaCities: [
    "Detroit",
    "Inkster",
    "Dearborn",
    "Westland",
    "Livonia",
    "Taylor",
    "Allen Park",
    "Southgate",
    "Romulus",
  ] as const,
  responseNote: "Typically within 45 minutes from Inkster (48141)",
  url: "https://www.ga5tireandbattery.com",
  phone: "(248) 429-7615",
  phoneHref: "tel:+12484297615",
  smsHref: "sms:+12484297615",
  email: "service@ga5tireandbattery.com",
  emailHref: "mailto:service@ga5tireandbattery.com",
  /**
   * Fallback PayPal link when NEXT_PUBLIC_PAYPAL_URL is not set.
   * Replace with the business PayPal.me or hosted button URL in Vercel env for production.
   */
  paypalHref: "https://www.paypal.com/paypalme",
  paypalNote:
    "For deposits or invoices as directed by GA5. Call us if you are unsure what to pay.",
  address: {
    street: "Inkster, MI",
    city: "Inkster",
    state: "MI",
    postalCode: "48141",
    full: "Inkster, MI 48141 — Mobile service across Metro Detroit",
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
  hoursSummary: "Same-day mobile service in most Detroit-area locations",
  mobileServiceFee: "$25",
  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Pricing", href: "/pricing" },
    { label: "Request", href: "/request" },
    { label: "Service Area", href: "/contact" },
  ],
  mainRoutes: ["/", "/services", "/pricing", "/request", "/contact"] as const,
  ctas: {
    requestService: "Request Service",
    callNow: "Call Now",
    getDirections: "Service Area",
    viewServices: "View Services",
    textShop: "Text Us",
    submitRequest: "Submit Request",
    sendMessage: "Send Message",
    payWithPaypal: "Pay with PayPal",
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
  },
} as const;

/** Homepage quick services — keep short and scannable */
export const homeServiceIcons = [
  {
    id: "tires",
    label: "Tires",
    detail: "New & used",
    icon: "tire",
    /** Prefills the request form */
    requestServiceId: "tire-change",
    image: "/images/service-tire-change-branded.jpg",
    imageAlt: "On-site tire service",
  },
  {
    id: "batteries",
    label: "Batteries",
    detail: "Test & replace",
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
    title: "Request service",
    description: "Tell us what you need and where you are.",
  },
  {
    step: "2",
    title: "We confirm",
    description: "We confirm availability, pricing, and arrival time.",
  },
  {
    step: "3",
    title: "We come to you",
    description: "Fully equipped truck comes to your location.",
  },
  {
    step: "4",
    title: "Back on the road",
    description: "No towing, no unnecessary trips — we get you moving.",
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
