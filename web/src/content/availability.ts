export const availabilityHref = "/availability";

export const availabilityCopy = {
  eyebrow: "Mobile Installation",
  title: "Check Installation Availability",
  subtitle:
    "Enter your ZIP code to see whether you are in The Box. Matching ZIP codes can get mobile installation with no additional travel charge.",
  formTitle: "ZIP Code Checker",
  formSubtitle:
    "If your ZIP code is in The Box, mobile installation is available with no additional travel charge. ZIP results are a guide — we confirm your exact address when you request service.",
  zipLabel: "ZIP code",
  zipHelper: "Enter a five-digit U.S. ZIP code.",
  submit: "Check Availability",
  invalidZip: "Please enter a valid five-digit ZIP code.",
  inBoxTitle: "You're in The Box",
  inBoxBody:
    "This ZIP code is in The Box. You can get mobile tire and battery installation with no additional travel charge. Request service and our team will confirm scheduling for your address.",
  zipListTitle: "ZIP codes in The Box",
  zipListIntro:
    "If your ZIP code is on this list, you are in The Box and can get serviced with no additional travel charge.",
  nearbyTitle: "Nearby — travel fee may apply",
  nearbyBody:
    "This ZIP code is outside The Box. Mobile installation may still be available depending on location, technician availability, and an additional travel fee.",
  outsideTitle: "Outside our standard installation area",
  outsideBody:
    "Mobile installation is not standard in this ZIP code. You can still shop tires with nationwide delivery, or contact us to ask about installation.",
  disclaimer:
    "ZIP results are a guide. Our team confirms installation eligibility for your exact address when you request service.",
  requestCta: "Request Service",
  shopCta: "Shop Tires",
  contactCta: "Contact Us",
  mapCta: "View The Box map",
} as const;

export type ServiceZip = {
  zip: string;
  city: string;
};

/**
 * ZIP codes for communities inside The Box.
 * A match means standard mobile installation with no additional travel charge.
 */
export const inBoxZips: readonly ServiceZip[] = [
  { zip: "48125", city: "Dearborn Heights" },
  { zip: "48127", city: "Dearborn Heights" },
  { zip: "48135", city: "Garden City" },
  { zip: "48136", city: "Garden City" },
  { zip: "48141", city: "Inkster" },
  { zip: "48150", city: "Livonia" },
  { zip: "48151", city: "Livonia" },
  { zip: "48152", city: "Livonia" },
  { zip: "48153", city: "Livonia" },
  { zip: "48154", city: "Livonia" },
  { zip: "48184", city: "Wayne" },
  { zip: "48185", city: "Westland" },
  { zip: "48186", city: "Westland" },
  { zip: "48239", city: "Redford Twp" },
  { zip: "48240", city: "Redford Twp" },
] as const;

export const inBoxZipsByCity = inBoxZips.reduce<
  { city: string; zips: string[] }[]
>((groups, entry) => {
  const existing = groups.find((group) => group.city === entry.city);
  if (existing) {
    existing.zips.push(entry.zip);
    return groups;
  }
  groups.push({ city: entry.city, zips: [entry.zip] });
  return groups;
}, []);

/**
 * Nearby ZIPs, including partial-coverage communities listed on the flyer
 * (Canton east side, Detroit west side) and surrounding Metro Detroit areas.
 */
export const nearbyZips: readonly ServiceZip[] = [
  { zip: "48187", city: "Canton" },
  { zip: "48188", city: "Canton" },
  { zip: "48228", city: "Detroit" },
  { zip: "48227", city: "Detroit" },
  { zip: "48223", city: "Detroit" },
  { zip: "48219", city: "Detroit" },
  { zip: "48235", city: "Detroit" },
  { zip: "48238", city: "Detroit" },
  { zip: "48204", city: "Detroit" },
  { zip: "48120", city: "Dearborn" },
  { zip: "48124", city: "Dearborn" },
  { zip: "48126", city: "Dearborn" },
  { zip: "48128", city: "Dearborn" },
  { zip: "48122", city: "Melvindale" },
  { zip: "48101", city: "Allen Park" },
  { zip: "48180", city: "Taylor" },
  { zip: "48174", city: "Romulus" },
  { zip: "48111", city: "Belleville" },
  { zip: "48170", city: "Plymouth" },
  { zip: "48167", city: "Northville" },
  { zip: "48168", city: "Northville" },
  { zip: "48331", city: "Farmington" },
  { zip: "48334", city: "Farmington" },
  { zip: "48335", city: "Farmington Hills" },
  { zip: "48336", city: "Farmington Hills" },
  { zip: "48374", city: "Novi" },
  { zip: "48375", city: "Novi" },
  { zip: "48033", city: "Southfield" },
  { zip: "48034", city: "Southfield" },
  { zip: "48075", city: "Southfield" },
  { zip: "48076", city: "Southfield" },
] as const;
