/** Colour themes. The colours for each id are in globals.css. */
export const flavours = [
  { id: "bubblegum", name: "Bubblegum", swatch: "#ff9ec4" },
  { id: "mint", name: "Mint", swatch: "#5fe0b0" },
  { id: "mango", name: "Mango", swatch: "#ffb92e" },
] as const;

export type FlavourId = (typeof flavours)[number]["id"];
