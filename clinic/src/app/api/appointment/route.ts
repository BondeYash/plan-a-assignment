import { z } from "zod";
import { clinic } from "@/data/clinic";
import { appointmentSchema, type AppointmentResponse } from "@/lib/appointment-schema";
import { saveAppointment } from "@/lib/appointments";

function respond(body: AppointmentResponse, status: number) {
  return Response.json(body, { status });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return respond({ ok: false, message: "The request was not valid JSON." }, 400);
  }

  const result = appointmentSchema.safeParse(body);
  if (!result.success) {
    return respond(
      {
        ok: false,
        message: "Check the highlighted fields and try again.",
        fieldErrors: z.flattenError(result.error).fieldErrors,
      },
      422,
    );
  }

  try {
    await saveAppointment(result.data);
  } catch (error) {
    console.error("Could not save appointment", error);
    return respond(
      {
        ok: false,
        message: `Your request was not saved. Try again, or call us on ${clinic.phone.display}.`,
      },
      500,
    );
  }

  return respond(
    { ok: true, message: "We have your request and will call you to confirm a time." },
    201,
  );
}
