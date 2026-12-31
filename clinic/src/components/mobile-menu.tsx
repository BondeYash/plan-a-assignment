"use client";

import { useState } from "react";
import { navLinks } from "@/data/clinic";

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        onClick={() => setIsOpen(!isOpen)}
        className="min-h-11 rounded-full border-2 border-beet px-4 font-semibold"
      >
        {isOpen ? "Close" : "Menu"}
      </button>
      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!isOpen}
        className="absolute inset-x-0 top-full border-b-4 border-beet bg-enamel px-5 pt-2 pb-6"
      >
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={close} className="block py-3 text-xl">
            {link.label}
          </a>
        ))}
        <a href="#appointment" onClick={close} className="button-primary mt-3 w-full">
          Book Appointment
        </a>
      </nav>
    </div>
  );
}
