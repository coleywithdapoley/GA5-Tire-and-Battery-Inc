export type Service = {
  id: string;
  name: string;
  description: string;
  benefit: string;
  icon: string;
};

export type ServiceCategory = {
  id: string;
  title: string;
  subtitle: string;
  services: Service[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "tires",
    title: "Tire services",
    subtitle:
      "From new tires to rotations and repairs — we help you stay safe and get more miles from every set.",
    services: [
      {
        id: "tire-sales",
        name: "Tire Sales",
        description:
          "Quality tire brands for cars, SUVs, and light trucks — sized and recommended for how you actually drive.",
        benefit:
          "You leave with tires that match your vehicle and budget, not a one-size-fits-all pitch.",
        icon: "sales",
      },
      {
        id: "tire-install",
        name: "Tire Installation",
        description:
          "Professional mounting and installation with attention to torque specs and safety checks.",
        benefit:
          "Peace of mind knowing your new tires are on right before you hit the road.",
        icon: "tire",
      },
      {
        id: "tire-rotation",
        name: "Tire Rotation",
        description:
          "Scheduled rotations following recommended patterns for your vehicle.",
        benefit:
          "More even tread wear, which helps your tires last longer and perform consistently.",
        icon: "rotation",
      },
      {
        id: "tire-balancing",
        name: "Tire Balancing",
        description:
          "Precision balancing to reduce vibration and uneven wear after install or repair.",
        benefit:
          "A smoother ride and less strain on suspension parts over time.",
        icon: "balance",
      },
      {
        id: "flat-repair",
        name: "Flat Tire Repair",
        description:
          "Puncture assessment and repair when the tire can be safely serviced.",
        benefit:
          "An honest answer fast — repair when it makes sense, replacement when it does not.",
        icon: "repair",
      },
    ],
  },
  {
    id: "batteries",
    title: "Battery services",
    subtitle:
      "Testing, replacement, and charging system checks so you are not caught off guard by a dead battery.",
    services: [
      {
        id: "battery-testing",
        name: "Battery Testing",
        description:
          "Voltage and load testing to check battery health and charging performance.",
        benefit:
          "Know where you stand before a weak battery leaves you stranded.",
        icon: "test",
      },
      {
        id: "battery-replacement",
        name: "Battery Replacement",
        description:
          "Replacement batteries installed with terminal cleaning and system verification.",
        benefit:
          "Reliable starts and confidence that your electrical system is supporting the battery.",
        icon: "battery",
      },
    ],
  },
  {
    id: "preventive",
    title: "Seasonal & preventive checks",
    subtitle:
      "Practical inspections that catch small issues before they turn into bigger repair bills.",
    services: [
      {
        id: "seasonal-checks",
        name: "Seasonal & Preventive Checks",
        description:
          "Tire condition, pressure, battery health, and visual checks suited to the season ahead.",
        benefit:
          "Fewer surprises when weather changes — especially before summer heat and winter cold.",
        icon: "preventive",
      },
    ],
  },
];

/** Featured on the homepage */
export const featuredServices: Service[] = [
  serviceCategories[0].services[1], // install
  serviceCategories[1].services[1], // battery replacement
  serviceCategories[0].services[2], // rotation
  serviceCategories[0].services[4], // flat repair
];
