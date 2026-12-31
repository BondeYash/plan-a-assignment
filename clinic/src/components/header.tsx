import { MobileMenu } from "@/components/mobile-menu";
import { clinic, navLinks } from "@/data/clinic";

export function Header() {
  return (
    <header className="sticky top-0 z-10 bg-gum">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <a href="#top" className="font-display text-lg leading-tight font-bold sm:text-xl">
          {clinic.name}
        </a>
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="hover:underline">
              {link.label}
            </a>
          ))}
          <a href="#appointment" className="button-primary">
            Book Appointment
          </a>
        </nav>
        <MobileMenu />
      </div>
    </header>
  );
}
