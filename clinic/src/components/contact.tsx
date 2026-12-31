import { AppointmentForm } from "@/components/appointment-form";
import { clinic } from "@/data/clinic";

export function Contact() {
  return (
    <section id="contact" className="bg-mint py-16 lg:py-24">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <div>
          <h2 className="text-4xl font-bold lg:text-5xl">Book an appointment</h2>
          <p className="mt-5 max-w-prose">
            Tell us which day suits you. We will call to agree on a time, and nothing is
            confirmed until we have spoken.
          </p>
          <p className="mt-5">
            In pain now? Call{" "}
            <a href={clinic.phone.href} className="font-semibold underline underline-offset-4">
              {clinic.phone.display}
            </a>
            .
          </p>
        </div>
        <div id="appointment" className="rounded-3xl bg-enamel p-5 sm:p-8">
          <AppointmentForm />
        </div>
      </div>
    </section>
  );
}
