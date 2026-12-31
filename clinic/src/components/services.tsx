import { ServiceList } from "@/components/service-list";

export function Services() {
  return (
    <section id="services" className="bg-bright py-16 lg:py-24">
      <div className="container-page">
        <h2 className="heading-section">What we treat</h2>
        <p className="mt-6 max-w-prose text-xl">Open a treatment to see what happens, step by step.</p>
        <ServiceList />
      </div>
    </section>
  );
}
