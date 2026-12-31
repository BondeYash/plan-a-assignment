import { z } from "zod";
import { services } from "@/data/services";
import { todayInIndia } from "@/lib/dates";

const serviceIds = services.map((service) => service.id);

/** Removes spaces and hyphens, then a leading +91, 91 or 0 if ten digits follow it. */
function normalisePhone(value: string): string {
  return value.replace(/[\s-]/g, "").replace(/^(?:\+91|91|0)(?=\d{10}$)/, "");
}

/** Postgres text columns cannot store the invisible NUL character. */
function hasNoNulCharacter(value: string): boolean {
  return !value.includes("\0");
}

/** The single source of truth for validation: the form and the API both use it. */
export const appointmentSchema = z.object({
  name: z
    .string("Enter your name")
    .trim()
    .min(2, "Enter your name")
    .max(80, "Use 80 characters or fewer")
    .refine(hasNoNulCharacter, "Remove any special characters"),
  phone: z
    .string("Enter your mobile number")
    .transform(normalisePhone)
    .pipe(
      z.string().regex(/^[6-9]\d{9}$/, "Enter a 10-digit Indian mobile number"),
    ),
  preferredDate: z.iso
    .date("Choose a date")
    // YYYY-MM-DD strings sort in date order, so they can be compared directly.
    .refine((date) => date >= todayInIndia(), "Choose today or a later date"),
  service: z
    .string("Choose a service")
    .refine((id) => serviceIds.includes(id), "Choose a service"),
  message: z
    .string()
    .trim()
    .max(500, "Use 500 characters or fewer")
    .refine(hasNoNulCharacter, "Remove any special characters")
    .default(""),
});

export type AppointmentInput = z.infer<typeof appointmentSchema>;
export type AppointmentField = keyof AppointmentInput;
export type FieldErrors = Partial<Record<AppointmentField, string[]>>;

export type AppointmentResponse =
  | { ok: true; message: string }
  | { ok: false; message: string; fieldErrors?: FieldErrors };
