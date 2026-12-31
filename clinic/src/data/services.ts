export type Service = {
  id: string;
  name: string;
  description: string;
  duration: string;
};

export const services: Service[] = [
  {
    id: "check-up",
    name: "Check-up and cleaning",
    description: "A full look at your teeth and gums, then a scale and polish.",
    duration: "About 40 minutes",
  },
  {
    id: "fillings",
    name: "Tooth-coloured fillings",
    description: "Repairs decay with a filling matched to the shade of your tooth.",
    duration: "About 45 minutes",
  },
  {
    id: "root-canal",
    name: "Root canal treatment",
    description: "Treats the infection under local anaesthetic so you can keep the tooth.",
    duration: "1 to 2 visits",
  },
  {
    id: "braces-aligners",
    name: "Braces and aligners",
    description: "Straightens crowded or gapped teeth, with a plan you see before you start.",
    duration: "Monthly visits",
  },
  {
    id: "implants",
    name: "Dental implants",
    description: "Replaces a missing tooth with one that is fixed in place.",
    duration: "3 to 6 months",
  },
  {
    id: "children",
    name: "Children's dentistry",
    description: "Short, unhurried visits that help children feel at ease in the chair.",
    duration: "About 30 minutes",
  },
];
