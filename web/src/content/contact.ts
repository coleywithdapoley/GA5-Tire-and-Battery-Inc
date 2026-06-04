import { site } from "@/content/site";

export const contactCopy = {
  heroEyebrow: "Contact & location",
  heroTitle: "Visit GA5 Tire and Battery",
  heroSubtitle:
    "Stop by the shop, call for a quick answer, or send a message below. We are a local tire and battery shop in Duluth — not a call center or online-only retailer.",
  infoTitle: "Shop information",
  infoSubtitle:
    "Everything you need to reach us or plan a visit. For service appointments, use the request form so we have your vehicle details.",
  mapTitle: "Find us on the map",
  mapSubtitle:
    "Map embed ready — replace the placeholder with your Google Maps iframe when you have the final listing URL.",
  mapPlaceholderLabel: "Map embed placeholder",
  mapPlaceholderHint:
    "Drop a Google Maps embed iframe into this container. Until then, use the button below for directions.",
  trustTitle: "Real shop, real people",
  trustBody:
    "You will talk to our team — not a distant support line. Walk-ins are welcome when we have bay availability, but calling ahead helps us serve you faster.",
  serviceAreaTitle: "Service area",
  serviceAreaBody: `We are located in ${site.locationLabel} and regularly help drivers from ${site.serviceArea}.`,
  formTitle: "Send a message",
  formSubtitle:
    "Questions about hours, services, or whether we can help with your vehicle? Leave a note — demo mode until messaging is connected.",
  formDemoNotice: site.demo.formNote,
  formSuccess: site.demo.messageSuccess,
  ctaTitle: "Ready for tire or battery service?",
  ctaSubtitle:
    "Request service online with your vehicle details, or call us to speak with the team today.",
} as const;
