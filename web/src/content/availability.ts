export const availabilityHref = "/availability";

export const availabilityCopy = {
  eyebrow: "Metro Detroit Service Coverage",

  title: "Is Mobile Installation Available Near You?",

  subtitle:
    "Check your ZIP code to explore local GA5 coverage, extended travel and service partner options.",

  formTitle: "Check Your ZIP Code",

  formSubtitle:
    "Find the coverage option for your location.",

  zipLabel: "ZIP code",

  zipHelper:
    "Enter your five-digit ZIP code or ZIP+4.",

  submit: "Check Availability",

  invalidZip:
    "Enter a valid five-digit ZIP code or ZIP+4.",

  inBoxTitle:
    "You're in our standard service area!",

  inBoxBody:
    "Your ZIP code is in a GA5 standard coverage community. No additional travel charge applies to eligible standard-area addresses. Service and installation charges still apply. Request service so we can confirm your address and appointment.",

  zipListTitle:
    "Explore Our Standard Coverage Communities",

  zipListIntro:
    "Choose your city and select a ZIP code to check coverage.",

  nearbyTitle:
    "Extended travel may be available",

  nearbyBody:
    "Your ZIP code is in a surrounding community. We may be able to travel to your location for an additional fee, depending on the address and technician availability. Request a quote before scheduling.",

  outsideTitle:
    "Let's explore your installation options",

  outsideBody:
    "This ZIP code isn't in our confirmed direct-service coverage list. Ask us about a service partner, installation resources, or possible extended travel. You can still shop tires online with nationwide delivery.",

  reviewTitle:
    "Let's confirm your exact location",

  reviewBody:
    "Some addresses in this ZIP code may be eligible for standard coverage, while others may require extended travel. Contact GA5 with the service address so we can confirm coverage and any travel charge.",

  poBoxTitle:
    "A physical service address is needed",

  poBoxBody:
    "This ZIP code is associated with a post office box. Please enter the ZIP code of the physical location where your vehicle will be serviced, or contact us for help.",

  disclaimer:
    "ZIP code results are preliminary. GA5 confirms the physical address, suitable service location, pricing and technician availability before an appointment is scheduled.",

  requestCta: "Request Service",
  shopCta: "Shop Tires",
  contactCta: "Contact GA5",
  mapCta: "Explore Coverage Communities",
} as const;

export type ServiceZip = {
  zip: string;
  city: string;
};

// STANDARD COVERAGE COMMUNITIES

export const inBoxZips: readonly ServiceZip[] = [
  { zip: "48120", city: "Dearborn" },
  { zip: "48124", city: "Dearborn" },
  { zip: "48126", city: "Dearborn" },
  { zip: "48128", city: "Dearborn" },

  { zip: "48125", city: "Dearborn Heights" },
  { zip: "48127", city: "Dearborn Heights" },

  { zip: "48135", city: "Garden City" },

  { zip: "48141", city: "Inkster" },

  { zip: "48150", city: "Livonia" },
  { zip: "48152", city: "Livonia" },
  { zip: "48154", city: "Livonia" },

  { zip: "48239", city: "Redford Township" },
  { zip: "48240", city: "Redford Township" },

  { zip: "48184", city: "Wayne" },

  { zip: "48185", city: "Westland" },
  { zip: "48186", city: "Westland" },
];

export const inBoxZipsByCity = inBoxZips.reduce<
  { city: string; zips: string[] }[]
>((groups, entry) => {
  const existing = groups.find(
    (group) => group.city === entry.city
  );

  if (existing) {
    existing.zips.push(entry.zip);
  } else {
    groups.push({
      city: entry.city,
      zips: [entry.zip],
    });
  }

  return groups;
}, []);

// COMMUNITIES REQUIRING ADDRESS REVIEW

export const addressReviewZips: readonly ServiceZip[] = [
  { zip: "48187", city: "Canton" },
  { zip: "48188", city: "Canton" },

  { zip: "48228", city: "Detroit" },
  { zip: "48227", city: "Detroit" },
  { zip: "48223", city: "Detroit" },
  { zip: "48219", city: "Detroit" },
  { zip: "48235", city: "Detroit" },
  { zip: "48238", city: "Detroit" },
  { zip: "48204", city: "Detroit" },
];

// POST OFFICE BOX ZIP CODES

export const poBoxZips: readonly ServiceZip[] = [
  { zip: "48136", city: "Garden City" },
  { zip: "48151", city: "Livonia" },
  { zip: "48153", city: "Livonia" },
];

// EXTENDED TRAVEL COVERAGE

export const nearbyZips: readonly ServiceZip[] = [
  { zip: "48122", city: "Melvindale" },
  { zip: "48101", city: "Allen Park" },
  { zip: "48180", city: "Taylor" },
  { zip: "48174", city: "Romulus" },
  { zip: "48111", city: "Belleville" },
  { zip: "48170", city: "Plymouth" },
  { zip: "48167", city: "Northville" },
  { zip: "48168", city: "Northville" },
  { zip: "48331", city: "Farmington area" },
  { zip: "48334", city: "Farmington area" },
  { zip: "48335", city: "Farmington area" },
  { zip: "48336", city: "Farmington area" },
  { zip: "48374", city: "Novi" },
  { zip: "48375", city: "Novi" },
  { zip: "48033", city: "Southfield" },
  { zip: "48034", city: "Southfield" },
  { zip: "48075", city: "Southfield" },
  { zip: "48076", city: "Southfield" },
];
