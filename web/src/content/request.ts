import { mobileServices } from "@/content/services";
import { site } from "@/content/site";

export const serviceRequestOptions = [
  ...mobileServices.map((service) => ({
    value: service.id,
    label: service.name,
  })),
  { value: "general", label: "Not sure — call me" },
];

export const preferredTimeOptions = [
  { value: "asap", label: "As soon as possible" },
  { value: "morning", label: "Morning" },
  { value: "afternoon", label: "Afternoon" },
  { value: "evening", label: "Evening" },
  { value: "flexible", label: "Flexible — you suggest a time" },
];

export const whatHappensNext = [
  {
    step: "1",
    title: "Request service",
    description: "Tell us what you need, your vehicle, and where you are.",
  },
  {
    step: "2",
    title: "We confirm",
    description: "We call or text to confirm details and arrival window.",
  },
  {
    step: "3",
    title: "We come to you",
    description: "Our mobile truck meets you at home, work, or roadside.",
  },
  {
    step: "4",
    title: "Back on the road",
    description: "No shop wait — we get you moving again.",
  },
];

export const requestCopy = {
  heroTitle: "Request mobile service",
  heroSubtitle:
    "Tell us what you need and where you are. We come to you across Detroit and Metro Detroit — we will call or text to confirm.",
  formTitle: "Service request",
  formSubtitle: "Required fields are marked with *. Urgent? Call us now.",
  trustNote:
    "For flats, dead batteries, or lockouts that need help right away, call — it is faster than the form.",
  callPrompt: "Need help right now?",
} as const;
