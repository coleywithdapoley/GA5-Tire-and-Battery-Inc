import { mobileServices } from "@/content/services";

export const serviceRequestOptions = [
  ...mobileServices.map((service) => ({
    value: service.id,
    label: service.name,
  })),
  {
    value: "general",
    label: "Not sure - I need assistance",
  },
];

export const preferredTimeOptions = [
  { value: "asap", label: "As soon as possible" },
  { value: "morning", label: "Morning" },
  { value: "afternoon", label: "Afternoon" },
  { value: "evening", label: "Evening" },
  { value: "flexible", label: "Flexible availability" },
];

export const whatHappensNext = [
  {
    step: "1",
    title: "Submit Your Request",
    description:
      "Tell us which service you need, provide your vehicle information and preferred service location.",
  },
  {
    step: "2",
    title: "Confirm Pricing & Availability",
    description:
      "Our team will contact you to review your request, confirm pricing and discuss technician availability.",
  },
  {
    step: "3",
    title: "Schedule Your Service",
    description:
      "Once your service is confirmed, we arrange an appointment at your preferred eligible location.",
  },
  {
    step: "4",
    title: "We Bring the Service to You",
    description:
      "Enjoy convenient professional mobile service without the hassle of visiting a traditional tire shop.",
  },
];

export const requestCopy = {
  heroTitle: "Request Mobile Installation or Service",

  heroSubtitle:
    "Schedule convenient mobile tire and battery installation or request roadside assistance throughout The Box and select surrounding Metro Detroit communities.",

  formTitle: "How Can We Help You?",

  formSubtitle:
    "Complete the service request below. Our team will contact you to confirm pricing, coverage and availability.",

  trustNote:
    "For immediate assistance with a flat tire, dead battery or vehicle lockout, please call us directly to check technician availability. Submitting a request does not guarantee an appointment or immediate dispatch.",

  callPrompt: "Need Immediate Roadside Assistance?",
} as const;
