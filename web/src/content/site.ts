export const site = {
  name: "GA5 Tire and Battery Inc",
  tagline: "Tires, batteries, and dependable auto service in North Georgia",
  description:
    "GA5 Tire and Battery Inc provides tire install, battery replacement, rotations, flat repair, and trusted local auto service in Duluth, GA.",
  locationLabel: "Duluth, GA",
  serviceArea:
    "Duluth, Norcross, Peachtree Corners, Lawrenceville, Suwanee, and North Metro Atlanta",
  url: "https://www.ga5tireandbattery.com",
  phone: "(770) 555-0142",
  phoneHref: "tel:+17705550142",
  smsHref: "sms:+17705550142",
  email: "service@ga5tireandbattery.com",
  emailHref: "mailto:service@ga5tireandbattery.com",
  address: {
    street: "2840 Peachtree Industrial Blvd",
    city: "Duluth",
    state: "GA",
    postalCode: "30097",
    full: "2840 Peachtree Industrial Blvd, Duluth, GA 30097",
    mapsHref:
      "https://maps.google.com/?q=GA5+Tire+and+Battery+Inc,2840+Peachtree+Industrial+Blvd,Duluth,GA+30097",
  },
  /** Approximate coordinates for Duluth shop — update when final address is confirmed */
  geo: {
    latitude: 33.9634,
    longitude: -84.1318,
  },
  hours: [
    { days: "Mon – Fri", time: "8:00 AM – 6:00 PM" },
    { days: "Saturday", time: "8:00 AM – 2:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
  hoursSummary: "Mon–Fri 8:00 AM – 6:00 PM · Sat 8:00 AM – 2:00 PM · Sun closed",
  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Request", href: "/request" },
    { label: "Contact", href: "/contact" },
  ],
  mainRoutes: ["/", "/services", "/request", "/contact"] as const,
  ctas: {
    requestService: "Request Service",
    callNow: "Call Now",
    getDirections: "Get Directions",
    viewServices: "View All Services",
    textShop: "Text the Shop",
    submitDemo: "Submit Request (Demo)",
    sendMessageDemo: "Send Message (Demo)",
    contactUs: "Contact Us",
    fullRequestForm: "Full Request Form",
  },
  demo: {
    formNote:
      "Demo mode: submissions stay on your device until live booking is connected. Call or text for immediate help.",
    requestSuccess:
      "Thank you. Your request was saved in demo mode only. Please call us to confirm your visit.",
    messageSuccess:
      "Thank you. Your message was saved in demo mode only. Call the shop if you need help today.",
  },
} as const;

/** Schema.org opening hours — keep in sync with `hours` display copy */
export const openingHoursSpecification = [
  {
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
    ] as const,
    opens: "08:00",
    closes: "18:00",
  },
  {
    dayOfWeek: "Saturday" as const,
    opens: "08:00",
    closes: "14:00",
  },
] as const;
