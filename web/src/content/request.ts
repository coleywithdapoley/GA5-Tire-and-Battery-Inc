import { serviceCategories } from "@/content/services";
import { site } from "@/content/site";

export const serviceRequestOptions = [
  ...serviceCategories.flatMap((category) =>
    category.services.map((service) => ({
      value: service.id,
      label: service.name,
    })),
  ),
  { value: "general", label: "General question / not sure yet" },
];

export const preferredTimeOptions = [
  { value: "morning", label: "Morning (8:00 AM – 11:00 AM)" },
  { value: "midday", label: "Midday (11:00 AM – 2:00 PM)" },
  { value: "afternoon", label: "Afternoon (2:00 PM – 6:00 PM)" },
  { value: "flexible", label: "Flexible — shop will suggest a time" },
];

export const whatHappensNext = [
  {
    step: "1",
    title: "We review your request",
    description:
      "A team member looks at your vehicle details, service needed, and preferred timing.",
  },
  {
    step: "2",
    title: "We contact you to confirm",
    description:
      "Expect a call or text to confirm availability and answer any quick questions.",
  },
  {
    step: "3",
    title: "You visit the shop",
    description:
      "Bring your vehicle in at the agreed time — we get to work and explain anything we find.",
  },
];

export const requestCopy = {
  heroTitle: "Request service",
  heroSubtitle:
    "Tell us what you need and when you would like to come in. We will contact you to confirm your appointment — no online payment or automated scheduling yet.",
  formTitle: "Service request form",
  formSubtitle:
    "Fields marked with * are required. This form is demo-ready; submissions stay on your device until live booking is connected.",
  trustNote:
    "We read every request during business hours. If something is urgent — a flat tire or a dead battery — call us directly for the fastest help.",
  demoNotice: site.demo.formNote,
  successMessage: site.demo.requestSuccess,
  callPrompt: "Prefer to talk to someone now?",
} as const;
