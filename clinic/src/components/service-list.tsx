"use client";

import { useState } from "react";
import { useBooking } from "@/components/booking-context";
import { ServiceTooth } from "@/components/service-tooth";
import { services } from "@/data/services";

export function ServiceList() {
  const [openId, setOpenId] = useState<string | null>(services[0].id);
  const { setServiceId } = useBooking();

  return (
    <ul className="mt-10 space-y-3">
      {services.map((service) => {
        const isOpen = service.id === openId;
        const panelId = `steps-${service.id}`;

        return (
          <li
            key={service.id}
            className={`group reveal-rise rounded-[2rem] transition-colors duration-300 ${
              isOpen ? "bg-enamel" : "bg-soft hover:bg-enamel"
            }`}
          >
            <div className="relative flex items-center gap-4 p-4 sm:gap-8 sm:px-8">
              <ServiceTooth
                serviceId={service.id}
                className={`size-16 shrink-0 transition-transform duration-500 ease-spring group-hover:-rotate-12 sm:size-24 ${
                  isOpen ? "scale-110 -rotate-6" : ""
                }`}
              />
              <div className="grow">
                <h3 className="text-2xl sm:text-3xl">
                  {/* The ::after layer makes the whole row clickable. */}
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : service.id)}
                    className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-[2rem] focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:outline-deep"
                  >
                    {service.name}
                  </button>
                </h3>
                <p className="mt-1">{service.description}</p>
              </div>
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className={`size-7 shrink-0 fill-none stroke-deep stroke-3 transition-transform duration-300 ${
                  isOpen ? "rotate-45" : ""
                }`}
              >
                <path d="M12 3v18M3 12h18" strokeLinecap="round" />
              </svg>
            </div>

            {/* Animating the grid row from 0fr to 1fr opens the panel to its natural height. */}
            <div
              id={panelId}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows] duration-500 ease-out motion-reduce:transition-none ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-4 pb-6 sm:pr-8 sm:pb-8 sm:pl-40">
                  <ol className="max-w-2xl space-y-3">
                    {service.steps.map((step, index) => (
                      <li key={step} className="flex gap-4">
                        <span
                          aria-hidden="true"
                          className="w-6 shrink-0 text-2xl leading-tight font-extrabold text-action"
                        >
                          {index + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <a
                      href="#appointment"
                      onClick={() => setServiceId(service.id)}
                      className="button-primary"
                    >
                      Book this treatment
                    </a>
                    <p className="font-semibold">{service.duration}</p>
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
