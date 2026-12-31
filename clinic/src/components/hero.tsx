import Image from "next/image";
import { Teeth } from "@/components/teeth";
import { clinic } from "@/data/clinic";
import treatmentRoom from "@/images/treatment-room.jpg";

export function Hero() {
  return (
    <section id="top" className="bg-gum">
      <div className="container-page grid items-center gap-10 pt-10 pb-12 lg:grid-cols-[1.15fr_1fr] lg:pt-16 lg:pb-20">
        <div>
          <h1 className="text-5xl font-bold sm:text-6xl lg:text-7xl">
            A dentist in Kothrud who explains first
          </h1>
          <p className="mt-5 max-w-prose text-xl">
            {clinic.doctor} shows you what she sees, what it will cost and what it will feel
            like. Treatment starts when you are ready.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href="#appointment" className="button-primary">
              Book Appointment
            </a>
            <a href={clinic.phone.href} className="py-2 font-semibold underline underline-offset-4">
              Call {clinic.phone.display}
            </a>
          </div>
        </div>
        <Image
          src={treatmentRoom}
          alt="Bright treatment room with a teal dental chair beside a large window"
          preload
          fetchPriority="high"
          placeholder="blur"
          sizes="(min-width: 1152px) 500px, (min-width: 1024px) 45vw, 100vw"
          className="aspect-[4/3] w-full rounded-3xl object-cover"
        />
      </div>
      <Teeth />
    </section>
  );
}
