"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { navLinks } from "@/data/clinic";

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const close = () => setIsOpen(false);

  function closeOnEscape(event: KeyboardEvent) {
    if (event.key !== "Escape" || !isOpen) return;
    close();
    // The focused link is about to be hidden, so return focus to the button.
    buttonRef.current?.focus();
  }

  return (
    <div className="lg:hidden" onKeyDown={closeOnEscape}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        onClick={() => setIsOpen(!isOpen)}
        className="min-h-11 rounded-full border-2 border-deep px-4 font-semibold"
      >
        {isOpen ? "Close" : "Menu"}
      </button>
      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!isOpen}
        className="menu-open absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b-4 border-deep bg-enamel px-5 pt-2 pb-6"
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
