export const site = {
  name: "GA5 Tire & Battery Inc",
  shortName: "GA5",

  tagline:
    "Shop Tires & Batteries Online. Delivered to Your Door.",

  description:
    "GA5 Tire & Battery Inc. is an online tire and automotive battery retailer offering nationwide tire delivery and convenient mobile installation in select areas. Shop leading brands, explore manufacturer rebates, and enjoy the convenience of shopping from home.",

  locationLabel: "Metro Detroit, Michigan (Select Areas)",

  baseCity: "Dearborn",
  baseZip: "48141",

  serviceArea:
    "The Box: I-275 on the west, I-94 on the south, M-39 on the east, I-96 on the north",

  serviceAreaNote:
    "Installation outside our designated service area may be available for an additional travel fee.",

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

  responseNote:
    "Mobile installation is available by appointment in select areas throughout Metro Detroit.",

  url: "https://www.ga5tireandbattery.com",

  phone: "(248) 429-7615",
  phoneHref: "tel:+12484297615",
  smsHref: "sms:+12484297615",

  email: "service@ga5tireandbattery.com",
  emailHref: "mailto:service@ga5tireandbattery.com",

  stripeNote:
    "For invoice and deposit payments, please follow the payment instructions provided by GA5.",

  address: {
    street: "Inkster, MI",
    city: "Inkster",
    state: "MI",
    postalCode: "48141",
    full: "Inkster, MI 48141 – Serving Select Metro Detroit Areas",
    mapsHref:
      "https://maps.google.com/?q=Inkster,+MI+48141",
  },

  geo: {
    latitude: 42.2942,
    longitude: -83.3099,
  },

  hours: [
    {
      days: "Monday – Sunday",
      time: "8:00 AM – 8:00 PM",
    },
  ],

  hoursSummary: "Open Daily, 8:00 AM – 8:00 PM",

  mobileServiceFee: "$25",

  /* MAIN NAVIGATION */

  nav: [
    {
      label: "Home",
      href: "/",
    },

    {
      label: "Shop Tires",
      href: "/shop/tires",
      children: [
        {
          label: "Find Your Tires",
          href: "/shop/tires",
        },
        {
          label: "Deals & Rebates",
          href: "/deals",
        },
      ],
    },

    {
      label: "Shop Batteries",
      href: "/shop/batteries",
    },

    {
      label: "Services",
      href: "/services",
      children: [
        {
          label: "Mobile Installation",
          href: "/services",
        },
        {
          label: "Check Your Area",
          href: "/availability",
        },
        {
          label: "Service Pricing",
          href: "/pricing",
        },
        {
          label: "Request Service",
          href: "/request",
        },
      ],
    },

    {
      label: "Deals & Rebates",
      href: "/deals",
    },

    {
      label: "Installer Opportunities",
      href: "/partners",
    },

    {
      label: "FAQ",
      href: "/faq",
    },

    {
      label: "About Us",
      href: "/about",
    },

    {
      label: "Contact Us",
      href: "/contact",
    },
  ],

  /* WEBSITE ROUTES */

  mainRoutes: [
    "/",
    "/shop/tires",
    "/shop/batteries",
    "/deals",
    "/services",
    "/pricing",
    "/request",
    "/availability",
    "/contact",
    "/about",
    "/partners",
    "/faq",
  ] as const,

  /* WEBSITE BUTTON LABELS */

  ctas: {
    shopTires: "Shop Tires",
    shopBatteries: "Shop Batteries",
    roadsideHelp: "Roadside Assistance",
    requestService: "Request Service",
    callNow: "Call Now",
    getDirections: "Check Your Area",
    viewServices: "View Services",
    textShop: "Text Us",
    submitRequest: "Submit Request",
    submitOrder: "Submit Order Request",
    sendMessage: "Send Message",
    payWithStripe: "Make a Payment",
    contactUs: "Contact Us",
    fullRequestForm: "Service Request Form",
  },

  /* FORM MESSAGES */

  forms: {
    demoNote:
      "Our online form is temporarily unavailable. Please call or text us for assistance.",

    liveNote:
      "Our team will review your message during business hours and contact you shortly.",

    requestSuccessDemo:
      "Your request has not been sent. Please contact us directly for assistance.",

    requestSuccessLive:
      "Thank you! Your service request has been submitted. Our team will contact you to confirm availability and scheduling.",

    messageSuccessDemo:
      "Your message has not been sent. Please call or text us for assistance.",

    messageSuccessLive:
      "Thank you for contacting GA5 Tire & Battery! Our team will be in touch shortly.",

    orderSuccessDemo:
      "Your order request has not been submitted. Please contact us directly for assistance.",

    orderSuccessLive:
      "Thank you for your order request! Our team will contact you to confirm the details and next steps.",
  },

} as const;

/* HOMEPAGE — HOW IT WORKS */

export const homeHowItWorks = [
  {
    step: "1",
    title: "Find Your Tires",
    description: "Search by vehicle or tire size.",
  },
  {
    step: "2",
    title: "Choose Your Tires",
    description: "Compare brands, prices, and available offers.",
  },
  {
    step: "3",
    title: "Delivery or Installation",
    description:
      "Choose nationwide tire delivery or local mobile installation, where available.",
  },
  {
    step: "4",
    title: "Submit Your Order",
    description: "Receive confirmation and next steps.",
  },
] as const;

/* HOMEPAGE TRUST POINTS */

export const homeTrustPoints = [
  {
    title: "Nationwide Tire Delivery",
    detail: "Straight to Your Door",
  },
  {
    title: "Mobile Installation",
    detail: "Available in Select Areas",
  },
  {
    title: "Automotive Batteries",
    detail: "Shop Leading Brands",
  },
  {
    title: "Deals & Rebates",
    detail: "Explore Current Offers",
  },
  {
    title: "Professional Service",
    detail: "Convenience You Can Trust",
  },
] as const;

/* SEARCH ENGINE BUSINESS HOURS */

export const openingHoursSpecification = [
  {
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ] as const,

    opens: "08:00",
    closes: "20:00",
  },
] as const;
