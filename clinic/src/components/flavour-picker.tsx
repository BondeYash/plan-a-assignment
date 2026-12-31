"use client";

import { useState } from "react";
import { flavours, type FlavourId } from "@/data/flavours";

/** Recolours the page, with the new colours spreading out from the pressed button. */
function applyFlavour(id: FlavourId, button: HTMLElement) {
  const page = document.documentElement;
  const { left, top, width, height } = button.getBoundingClientRect();
  page.style.setProperty("--spread-x", `${left + width / 2}px`);
  page.style.setProperty("--spread-y", `${top + height / 2}px`);

  const setFlavour = () => {
    page.dataset.flavour = id;
  };
  // Older browsers change colour without the animation.
  if (document.startViewTransition) document.startViewTransition(setFlavour);
  else setFlavour();
}

export function FlavourPicker() {
  const [selected, setSelected] = useState<FlavourId>("bubblegum");

  return (
    <div role="group" aria-label="Toothpaste flavour, changes the page colours" className="flex flex-wrap gap-2">
      {flavours.map((flavour) => (
        <button
          key={flavour.id}
          type="button"
          aria-pressed={selected === flavour.id}
          onClick={(event) => {
            setSelected(flavour.id);
            applyFlavour(flavour.id, event.currentTarget);
          }}
          className="flex min-h-11 items-center gap-2 rounded-full border-2 border-enamel/40 px-3 text-base text-enamel transition-colors hover:border-enamel focus-visible:outline-enamel aria-pressed:border-enamel aria-pressed:bg-enamel aria-pressed:text-deep"
        >
          <span
            aria-hidden="true"
            className="size-5 rounded-full"
            style={{ backgroundColor: flavour.swatch }}
          />
          {flavour.name}
        </button>
      ))}
    </div>
  );
}
