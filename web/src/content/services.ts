export type Service = {
  id: string;
  name: string;
  description: string;
  benefit: string;
  icon: string;
  image: string;
  imageAlt: string;
};

/** Mobile roadside services — tap-what-you-need grid */
export const mobileServices: Service[] = [
  {
    id: "flat-assistance",
    name: "Flat Tire Assistance",
    description:
      "On-site help when you have a flat — at home, work, or roadside.",
    benefit: "We come to you so you are not stuck waiting on a tow.",
    icon: "repair",
    image: "/images/service-flat-tire.jpg",
    imageAlt: "Flat tire roadside assistance",
  },
  {
    id: "tire-change",
    name: "Tire Change",
    description:
      "Swap a spare or mount a replacement tire where your vehicle is.",
    benefit: "Get back moving without driving on a damaged tire.",
    icon: "tire",
    image: "/images/service-tire-change-branded.jpg",
    imageAlt: "On-site tire change service",
  },
  {
    id: "tire-repair",
    name: "Tire Repair",
    description:
      "Puncture assessment and repair when the tire can be safely fixed.",
    benefit: "Honest call — repair when it makes sense, replace when it does not.",
    icon: "repair",
    image: "/images/service-tire-repair.jpg",
    imageAlt: "Professional tire puncture repair",
  },
  {
    id: "batteries",
    name: "Batteries",
    description:
      "Testing and replacement so a weak battery does not leave you stranded.",
    benefit: "Know if you need a new battery before you are stuck.",
    icon: "battery",
    image: "/images/service-batteries-branded.jpg",
    imageAlt: "Mobile car battery testing and replacement",
  },
  {
    id: "jump-starts",
    name: "Jump Starts",
    description: "Mobile jump start when your vehicle will not turn over.",
    benefit: "Quick help when you just need to get going again.",
    icon: "jump",
    image: "/images/service-jump-start.jpg",
    imageAlt: "Mobile jump start service",
  },
  {
    id: "fuel-delivery",
    name: "Fuel Delivery",
    description: "Emergency fuel when you run out away from a station.",
    benefit: "We bring enough fuel to get you to a safe fill-up.",
    icon: "fuel",
    image: "/images/service-fuel-branded.jpg",
    imageAlt: "Emergency fuel delivery",
  },
  {
    id: "lockouts",
    name: "Lockout Service",
    description: "Help when your keys are locked inside the vehicle.",
    benefit: "Professional unlock service without unnecessary damage.",
    icon: "lockout",
    image: "/images/service-lockout-branded.jpg",
    imageAlt: "Vehicle lockout unlock service",
  },
  {
    id: "mount-balance",
    name: "Mounting & Balancing",
    description: "On-site mounting and balancing with our mobile truck.",
    benefit: "Shop-quality work brought to your location.",
    icon: "mount",
    image: "/images/service-mount-balance-branded.jpg",
    imageAlt: "Mobile tire mounting and balancing",
  },
];

/** Kept for request form options and any legacy imports */
export type ServiceCategory = {
  id: string;
  title: string;
  subtitle: string;
  services: Service[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "mobile",
    title: "Mobile roadside services",
    subtitle: "We come to you across Detroit and Metro Detroit.",
    services: mobileServices,
  },
];

export const featuredServices: Service[] = [
  mobileServices[0],
  mobileServices[3],
  mobileServices[4],
  mobileServices[5],
];
