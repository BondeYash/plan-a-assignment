export type Service = {
  /** Saved with each appointment. */
  id: string;
  name: string;
  description: string;
  duration: string;
  /** What happens at the clinic, in order. */
  steps: string[];
};

export const services: Service[] = [
  {
    id: "check-up",
    name: "Check-up and cleaning",
    description: "A full look at your teeth and gums, then a scale and polish.",
    duration: "About 40 minutes",
    steps: [
      "We ask about any pain, medicines and past treatment.",
      "We check every tooth and your gums, and take an X-ray only if it is needed.",
      "We remove hardened plaque and polish your teeth.",
      "You see what we found and decide what to do next.",
    ],
  },
  {
    id: "fillings",
    name: "Tooth-coloured fillings",
    description: "Repairs decay with a filling matched to the shade of your tooth.",
    duration: "About 45 minutes",
    steps: [
      "We numb the tooth and wait until you cannot feel it.",
      "We remove the decay and clean the space.",
      "We build up the filling in layers and set each one with a light.",
      "We check your bite and smooth the surface.",
    ],
  },
  {
    id: "root-canal",
    name: "Root canal treatment",
    description: "Treats the infection under local anaesthetic so you can keep the tooth.",
    duration: "1 to 2 visits",
    steps: [
      "We take an X-ray and show you where the infection is.",
      "We numb the tooth fully before starting.",
      "We remove the infected tissue and clean the canals inside the roots.",
      "We seal the tooth, then usually protect it with a crown.",
    ],
  },
  {
    id: "braces-aligners",
    name: "Braces and aligners",
    description: "Straightens crowded or gapped teeth, with a plan you see before you start.",
    duration: "Monthly visits",
    steps: [
      "We take photos, X-rays and a scan of your teeth.",
      "You see the plan, the expected time and the full cost.",
      "We fit your braces, or give you your first set of aligners.",
      "We check progress about once a month.",
      "You wear a retainer afterwards to keep your teeth in place.",
    ],
  },
  {
    id: "implants",
    name: "Dental implants",
    description: "Replaces a missing tooth with one that is fixed in place.",
    duration: "3 to 6 months",
    steps: [
      "We scan your jaw to check there is enough bone.",
      "We place a small titanium post under local anaesthetic.",
      "The bone heals around the post over the next few months.",
      "We attach a crown matched to your other teeth.",
    ],
  },
  {
    id: "children",
    name: "Children's dentistry",
    description: "Short, unhurried visits that help children feel at ease in the chair.",
    duration: "About 30 minutes",
    steps: [
      "Your child explores the room and rides the chair up and down.",
      "We count their teeth together and check for early decay.",
      "We show them how to brush, using a model.",
      "You hear what we found and how to help at home.",
    ],
  },
];
