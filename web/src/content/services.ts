export type Service = {
  id: string;
  name: string;
  description: string;
  benefit: string;
  icon: string;
  image: string;
  imageAlt: string;
};

export const mobileServices: Service[] = [
  {
    id: "flat-assistance",
    name: "Flat Tire Assistance",
    description:
      "Convenient mobile assistance for unexpected flat tires at eligible locations.",
    benefit:
      "Our team will assess your tire and recommend available repair or replacement options.",
    icon: "repair",
    image: "/images/service-flat-tire.jpg",
    imageAlt: "Mobile flat tire assistance",
  },
  {
    id: "tire-change",
    name: "Spare Tire Installation",
    description:
      "Professional installation of your usable spare tire when you experience a flat or damaged tire.",
    benefit:
      "Convenient on-site assistance without visiting a traditional tire shop.",
    icon: "tire",
    image: "/images/service-tire-change-branded.jpg",
    imageAlt: "Professional mobile spare tire installation",
  },
  {
    id: "tire-repair",
    name: "Professional Tire Repair",
    description:
      "On-site tire inspection and puncture repair when the tire is eligible for safe repair.",
    benefit:
      "Receive an honest assessment of whether your tire can be repaired or needs replacement.",
    icon: "repair",
    image: "/images/service-tire-repair.jpg",
    imageAlt: "Professional automotive tire puncture repair",
  },
  {
    id: "batteries",
    name: "Battery Testing & Installation",
    description:
      "Professional automotive battery testing, replacement and mobile installation in select service areas.",
    benefit:
      "Find the right replacement battery and enjoy convenient installation at your location.",
    icon: "battery",
    image: "/images/service-batteries-branded.jpg",
    imageAlt: "Mobile automotive battery testing and installation",
  },
  {
    id: "jump-starts",
    name: "Battery Jump-Start",
    description:
      "Mobile jump-start assistance for vehicles experiencing a discharged battery.",
    benefit:
      "Convenient local assistance, subject to technician availability.",
    icon: "jump",
    image: "/images/service-jump-start.jpg",
    imageAlt: "Mobile vehicle battery jump-start service",
  },
  {
    id: "fuel-delivery",
    name: "Emergency Fuel Delivery",
    description:
      "Local fuel delivery assistance when your vehicle runs out of fuel at an eligible location.",
    benefit:
      "Get assistance without having to leave your vehicle to find a gas station. Fuel costs are additional.",
    icon: "fuel",
    image: "/images/service-fuel-branded.jpg",
    imageAlt: "Emergency vehicle fuel delivery service",
  },
  {
    id: "lockouts",
    name: "Vehicle Lockout Assistance",
    description:
      "Professional assistance when your keys are locked inside your vehicle.",
    benefit:
      "Convenient on-site assistance without an unnecessary trip to a repair shop.",
    icon: "lockout",
    image: "/images/service-lockout-branded.jpg",
    imageAlt: "Professional vehicle lockout assistance",
  },
  {
    id: "mount-balance",
    name: "Mobile Tire Installation",
    description:
      "Professional tire mounting, balancing and installation brought directly to your eligible location.",
    benefit:
      "Skip the tire shop and enjoy convenient installation with our fully equipped mobile service truck.",
    icon: "mount",
    image: "/images/service-mount-balance-branded.jpg",
    imageAlt: "Mobile tire mounting, balancing and installation",
  },
];

export type ServiceCategory = {
  id: string;
  title: string;
  subtitle: string;
  services: Service[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "mobile",
    title: "Mobile Installation & Maintenance",
    subtitle:
      "Professional tire and battery installation brought directly to your home, workplace or another eligible location throughout The Box and select surrounding communities.",
    services: [
      mobileServices[7],
      mobileServices[3],
      mobileServices[2],
    ],
  },
  {
    id: "roadside",
    title: "Roadside Assistance",
    subtitle:
      "Convenient local assistance when unexpected vehicle problems occur. Services are subject to location eligibility and technician availability. Interstate highway service is not available.",
    services: [
      mobileServices[0],
      mobileServices[1],
      mobileServices[4],
      mobileServices[5],
      mobileServices[6],
    ],
  },
];

export const featuredServices: Service[] = [
  mobileServices[7],
  mobileServices[3],
  mobileServices[2],
  mobileServices[1],
];
