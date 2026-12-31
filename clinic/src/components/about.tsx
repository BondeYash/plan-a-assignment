import Image from "next/image";
import { clinic } from "@/data/clinic";
import consultation from "@/images/consultation.jpg";

export function About() {
  return (
    <section id="about" className="py-16 lg:py-24">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <figure>
          <Image
            src={consultation}
            alt="A patient in a dental chair looking at an X-ray on screen during a consultation"
            placeholder="blur"
            sizes="(min-width: 1152px) 540px, (min-width: 1024px) 45vw, 100vw"
            className="rounded-3xl"
          />
          <figcaption className="mt-3 text-base">
            Going through an X-ray together. Stock photo, not {clinic.doctor}.
          </figcaption>
        </figure>
        <div>
          <h2 className="text-4xl font-bold lg:text-5xl">About {clinic.doctor}</h2>
          <div className="mt-5 max-w-prose space-y-4">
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
