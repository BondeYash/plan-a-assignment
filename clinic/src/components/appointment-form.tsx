"use client";

import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { z } from "zod";
import { useBooking } from "@/components/booking-context";
import { FormField } from "@/components/form-field";
import { ServiceTooth } from "@/components/service-tooth";
import { clinic } from "@/data/clinic";
import { services } from "@/data/services";
import {
  appointmentSchema,
  type AppointmentInput,
  type AppointmentResponse,
  type FieldErrors,
} from "@/lib/appointment-schema";
import { todayInIndia } from "@/lib/dates";

type Status = "idle" | "submitting" | "success";

const CONNECTION_ERROR = `We could not reach the clinic. Check your connection and try again, or call ${clinic.phone.display}.`;

async function sendAppointment(input: AppointmentInput): Promise<AppointmentResponse> {
  try {
    const response = await fetch("/api/appointment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    return await response.json();
  } catch {
    return { ok: false, message: CONNECTION_ERROR };
  }
}

/** The form disappears on success, so focus moves to the confirmation instead. */
function focusOnMount(element: HTMLElement | null) {
  element?.focus();
}

export function AppointmentForm() {
  const { serviceId, setServiceId } = useBooking();
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  function showErrors(form: HTMLFormElement, errors: FieldErrors, text: string) {
    setFieldErrors(errors);
    setMessage(text);
    // Move focus to the first field that needs fixing.
    const firstInvalid = Array.from(form.elements).find(
      (element) => (element.getAttribute("name") ?? "") in errors,
    );
    if (firstInvalid instanceof HTMLElement) firstInvalid.focus();
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const form = event.currentTarget;
    const result = appointmentSchema.safeParse(Object.fromEntries(new FormData(form)));
    if (!result.success) {
      const errors = z.flattenError(result.error).fieldErrors;
      showErrors(form, errors, "Check the highlighted fields and try again.");
      return;
    }

    setStatus("submitting");
    setFieldErrors({});
    setMessage("");

    const response = await sendAppointment(result.data);
    if (response.ok) {
      setStatus("success");
      setMessage(response.message);
      setServiceId("");
    } else {
      setStatus("idle");
      showErrors(form, response.fieldErrors ?? {}, response.message);
    }
  }

  function clearFieldError(event: ChangeEvent<HTMLFormElement>) {
    const { name } = event.target;
    setFieldErrors((current) => ({ ...current, [name]: undefined }));
  }

  if (status === "success") {
    return (
      <div role="status">
        <ServiceTooth serviceId="check-up" className="pop-in mb-4 size-24" />
        <h3 ref={focusOnMount} tabIndex={-1} className="text-4xl">Request received</h3>
        <p className="mt-3">{message}</p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setMessage("");
          }}
          className="mt-6 min-h-11 font-semibold underline underline-offset-4"
        >
          Request another appointment
        </button>
      </div>
    );
  }

  const isSubmitting = status === "submitting";

  return (
    // noValidate turns off the browser's own pop-ups so our messages are shown.
    // method="post" keeps names and phone numbers out of the URL if someone
    // submits before the JavaScript has loaded.
    <form
      method="post"
      onSubmit={handleSubmit}
      onChange={clearFieldError}
      noValidate
      className="space-y-5"
    >
      <FormField name="name" label="Name" error={fieldErrors.name?.[0]}>
        {(props) => <input {...props} type="text" autoComplete="name" required />}
      </FormField>

      <FormField name="phone" label="Mobile number" error={fieldErrors.phone?.[0]}>
        {(props) => <input {...props} type="tel" autoComplete="tel" required />}
      </FormField>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          name="preferredDate"
          label="Preferred date"
          error={fieldErrors.preferredDate?.[0]}
        >
          {(props) => (
            <input
              {...props}
              type="date"
              required
              // Set on focus because this page is built ahead of time, so a date
              // rendered into the HTML would go out of date.
              onFocus={(event) => {
                event.currentTarget.min = todayInIndia();
              }}
            />
          )}
        </FormField>

        <FormField
          name="service"
          label="Service"
          // The services list can also choose a service, which fires no change event here.
          error={serviceId ? undefined : fieldErrors.service?.[0]}
        >
          {(props) => (
            <select
              {...props}
              className={`${props.className} select-chevron`}
              value={serviceId}
              onChange={(event) => setServiceId(event.target.value)}
              required
            >
              <option value="" disabled>
                Choose a service
              </option>
              {services.map((service) => (
                <option key={service.id} value={service.id}>
                  {service.name}
                </option>
              ))}
            </select>
          )}
        </FormField>
      </div>

      <FormField name="message" label="Message (optional)" error={fieldErrors.message?.[0]}>
        {(props) => <textarea {...props} rows={4} />}
      </FormField>

      <div role="alert" className="text-error empty:hidden">
        {message}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="button-primary w-full disabled:cursor-wait disabled:opacity-70"
      >
        {isSubmitting ? "Sending request…" : "Request appointment"}
      </button>
    </form>
  );
}
