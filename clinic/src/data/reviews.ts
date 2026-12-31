export type Review = {
  id: string;
  name: string;
  area: string;
  treatment: string;
  quote: string;
};

export const reviews: Review[] = [
  {
    id: "sample-1",
    name: "Asha K.",
    area: "Kothrud",
    treatment: "Root canal treatment",
    quote:
      "I had put this off for a year. She showed me the X-ray, told me what each step would feel like, and stopped whenever I raised my hand.",
  },
  {
    id: "sample-2",
    name: "Rohan P.",
    area: "Karve Nagar",
    treatment: "Children's dentistry",
    quote: "My daughter now asks when we are going back. That says enough.",
  },
  {
    id: "sample-3",
    name: "Meera S.",
    area: "Bavdhan",
    treatment: "Tooth-coloured fillings",
    quote: "Seen on time, and the cost was exactly what I was told at the first visit.",
  },
];
