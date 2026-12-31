import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

// "server-only" throws outside a Next.js server build, so replace it here.
vi.mock("server-only", () => ({}));

const input = {
  name: "Asha Kulkarni",
  phone: "9876543210",
  preferredDate: "2030-01-10",
  service: "check-up",
  message: "",
};

let folder: string;

beforeEach(async () => {
  folder = await mkdtemp(path.join(tmpdir(), "appointments-"));
  vi.spyOn(process, "cwd").mockReturnValue(folder);
  vi.stubEnv("DATABASE_URL", "");
  vi.stubEnv("VERCEL", "");
  vi.resetModules();
});

afterEach(async () => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
  await rm(folder, { recursive: true });
});

test("keeps every booking when many arrive at once", async () => {
  const { saveAppointment } = await import("./appointments");
  await Promise.all(Array.from({ length: 25 }, () => saveAppointment(input)));

  const saved = JSON.parse(
    await readFile(path.join(folder, ".data", "appointments.json"), "utf8"),
  );
  expect(saved).toHaveLength(25);
});

test("refuses to save to a file on Vercel", async () => {
  vi.stubEnv("VERCEL", "1");
  const { saveAppointment } = await import("./appointments");
  await expect(saveAppointment(input)).rejects.toThrow("DATABASE_URL is not set");
});
