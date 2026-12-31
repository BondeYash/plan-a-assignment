export const clinic = {
  name: "Dr. Nilanjana's Dental Care",
  doctor: "Dr. Nilanjana",
  description:
    "Gentle, clearly explained dental care in Kothrud, Pune. Check-ups, root canals, braces and children's dentistry. Request an appointment online.",
  phone: { display: "+91 90000 00000", href: "tel:+919000000000", e164: "+919000000000" },
  address: {
    street: "12 Sample Residency, Paud Road",
    locality: "Kothrud",
    city: "Pune",
    region: "Maharashtra",
    postalCode: "411038",
    country: "IN",
  },
  geo: { latitude: 18.5074, longitude: 73.8077 },
  hours: [
    { label: "Morning", opens: "10:00", closes: "13:30", display: "10:00 am to 1:30 pm" },
    { label: "Evening", opens: "17:00", closes: "20:30", display: "5:00 pm to 8:30 pm" },
  ],
  openDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
} as const;

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
] as const;
