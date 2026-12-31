import { Logo } from "@/components/logo";
import { clinic } from "@/data/clinic";

export function Footer() {
  const { address, hours, openDays, phone } = clinic;

  return (
    <footer className="bg-soft py-12 lg:py-16">
      <div className="container-page">
        <Logo />
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          <section>
            <h2 className="text-2xl">Address</h2>
            <address className="mt-2 not-italic">
              {address.street}
              <br />
              {address.locality}, {address.city} {address.postalCode}
            </address>
          </section>
          <section>
            <h2 className="text-2xl">Opening hours</h2>
            <p className="mt-2">
              {openDays[0]} to {openDays[openDays.length - 1]}
            </p>
            {hours.map((session) => (
              <p key={session.label}>{session.display}</p>
            ))}
            <p>Sunday closed</p>
          </section>
          <section>
            <h2 className="text-2xl">Phone</h2>
            <a
              href={phone.href}
              className="mt-2 inline-block py-1 underline underline-offset-4"
            >
              {phone.display}
            </a>
          </section>
        </div>
        <p className="mt-10 text-base">
          This is a demo site. The clinic, doctor and reviews are fictional.
        </p>
      </div>
    </footer>
  );
}
