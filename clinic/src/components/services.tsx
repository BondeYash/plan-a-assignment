import { services } from "@/data/services";

export function Services() {
  return (
    <section id="services" className="bg-mint py-16 lg:py-24">
      <div className="container-page">
        <h2 className="text-4xl font-bold lg:text-5xl">What we treat</h2>
        <ul className="mt-8 grid gap-x-16 md:grid-cols-2 lg:mt-12">
          {services.map((service) => (
            <li key={service.id} className="border-t-2 border-beet/20 py-6">
              <h3 className="text-2xl font-semibold">{service.name}</h3>
              <p className="mt-2">{service.description}</p>
              <p className="mt-2 font-semibold text-scrub">{service.duration}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
