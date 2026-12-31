import { FlavourPicker } from "@/components/flavour-picker";
import { Teeth } from "@/components/teeth";
import { clinic } from "@/data/clinic";

/** The hero is an open mouth. On load the jaws start closed, then open on the headline. */
export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden bg-deep py-28 text-enamel sm:py-36 lg:py-36 short:py-14"
    >
      <div className="container-page">
        <h1 className="text-[clamp(3.5rem,min(14vw,20svh),11rem)] leading-[0.95] tracking-[-0.04em] short:text-5xl">
          <span className="mb-4 block text-xl leading-tight tracking-normal sm:text-2xl short:mb-1 short:text-base">
            Dentist in {clinic.address.locality}, {clinic.address.city}
          </span>{" "}
          Open wide,
          <br />
          <span className="lg:ml-[1.9em]">Kothrud.</span>
        </h1>
        <div className="mt-8 short:mt-4 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="max-w-xl text-xl">
              {clinic.doctor} is the dentist who shows you what she sees, what it costs and what
              it will feel like, before anything starts.
            </p>
            <div className="mt-6 short:mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href="#appointment" className="button-bright">
                Book Appointment
              </a>
              <a
                href={clinic.phone.href}
                className="py-2 font-semibold underline underline-offset-4 focus-visible:outline-enamel"
              >
                Call {clinic.phone.display}
              </a>
            </div>
          </div>
          <FlavourPicker />
        </div>
      </div>

      <div className="jaw-upper absolute inset-x-0 top-0">
        <div className="absolute inset-x-0 bottom-full h-svh bg-bright" />
        <Teeth />
      </div>
      <div className="jaw-lower absolute inset-x-0 bottom-0">
        <Teeth className="-scale-y-100" />
        <div className="absolute inset-x-0 top-full h-svh bg-bright" />
      </div>
    </section>
  );
}
