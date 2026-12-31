import "server-only";
import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { neon } from "@neondatabase/serverless";
import type { AppointmentInput } from "@/lib/appointment-schema";

type Appointment = AppointmentInput & { id: string; createdAt: string };

const DATA_FILE = path.join(process.cwd(), ".data", "appointments.json");

async function saveToDatabase(databaseUrl: string, appointment: Appointment) {
  const sql = neon(databaseUrl);
  // Values in this tagged template are sent as query parameters, not joined
  // into the SQL text, which prevents SQL injection.
  await sql`
    INSERT INTO appointments
      (id, name, phone, preferred_date, service, message, created_at)
    VALUES
      (${appointment.id}, ${appointment.name}, ${appointment.phone},
       ${appointment.preferredDate}, ${appointment.service},
       ${appointment.message}, ${appointment.createdAt})
  `;
}

async function readFileAppointments(): Promise<Appointment[]> {
  try {
    return JSON.parse(await readFile(DATA_FILE, "utf8"));
  } catch (error) {
    // No file yet just means no appointments yet. Anything else is a real error.
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

async function addToFile(appointment: Appointment) {
  const appointments = await readFileAppointments();
  await mkdir(path.dirname(DATA_FILE), { recursive: true });
  await writeFile(DATA_FILE, JSON.stringify([...appointments, appointment], null, 2));
}

let lastWrite: Promise<void> = Promise.resolve();

/**
 * Runs file writes one after another. Without this, two bookings at the same
 * moment would both read the old list, and one would overwrite the other.
 */
function saveToFile(appointment: Appointment): Promise<void> {
  const write = lastWrite.then(() => addToFile(appointment));
  // A failed write is reported to its own caller but must not block later ones.
  lastWrite = write.catch(() => {});
  return write;
}

/** Saves to Postgres when DATABASE_URL is set, or to a local JSON file in development. */
export async function saveAppointment(input: AppointmentInput): Promise<void> {
  const appointment: Appointment = {
    ...input,
    id: randomUUID(),
    createdAt: new Date().toISOString(),
  };

  const databaseUrl = process.env.DATABASE_URL;
  if (databaseUrl) return saveToDatabase(databaseUrl, appointment);

  // Vercel does not keep files between requests, so fail instead of losing bookings.
  if (process.env.VERCEL) throw new Error("DATABASE_URL is not set");
  return saveToFile(appointment);
}
