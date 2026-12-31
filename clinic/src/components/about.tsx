import Image from "next/image";
import { clinic } from "@/data/clinic";
import treatmentRoom from "@/images/treatment-room.jpg";

export function About() {
  return (
    <section id="about" className="overflow-hidden py-16 lg:py-24">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="mask-tooth reveal-tooth aspect-square w-full max-w-lg justify-self-center overflow-hidden lg:max-w-none">
          <Image
            src={treatmentRoom}
            alt="Bright treatment room with a teal dental chair beside a large window"
            placeholder="blur"
            sizes="(min-width: 1024px) 760px, 150vw"
            className="h-full w-full object-cover"
          />
        </div>
        <div>
          <h2 className="heading-section">Meet {clinic.doctor}</h2>
          <div className="mt-6 max-w-prose space-y-4 text-xl">
            <p>
              {clinic.doctor} is a general and family dentist. She opened this clinic in
              Kothrud for people who avoid the dentist because no one ever told them what was
              going on.
            </p>
            <p>
              Your first visit is a conversation. You see your own X-rays, hear every option
              including waiting, and leave with the costs in writing.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
