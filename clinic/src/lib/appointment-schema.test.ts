import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { appointmentSchema } from "./appointment-schema";

const valid = {
  name: "Asha Kulkarni",
  phone: "9876543210",
  preferredDate: "2030-01-10",
  service: "check-up",
  message: "",
};

function isValid(changes: Record<string, unknown>) {
  return appointmentSchema.safeParse({ ...valid, ...changes }).success;
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2030-01-10T10:00:00Z"));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("appointmentSchema", () => {
  test("accepts a complete request", () => {
    expect(isValid({})).toBe(true);
  });

  test.each(["name", "phone", "preferredDate", "service"])("requires %s", (field) => {
    expect(isValid({ [field]: "" })).toBe(false);
    expect(isValid({ [field]: undefined })).toBe(false);
  });

  test("allows the message to be left out", () => {
    expect(isValid({ message: undefined })).toBe(true);
  });

  test.each(["+91 98765 43210", "098765-43210", "919876543210"])(
    "stores %s as ten digits",
    (phone) => {
      expect(appointmentSchema.parse({ ...valid, phone }).phone).toBe("9876543210");
    },
  );

  test.each(["987654321", "98765432101", "5876543210", "98765abcde"])(
    "rejects the phone number %s",
    (phone) => {
      expect(isValid({ phone })).toBe(false);
    },
  );

  test("accepts today and rejects yesterday", () => {
    expect(isValid({ preferredDate: "2030-01-10" })).toBe(true);
    expect(isValid({ preferredDate: "2030-01-09" })).toBe(false);
  });

  test("rejects dates that do not exist", () => {
    expect(isValid({ preferredDate: "2030-02-30" })).toBe(false);
  });

  test.each(["name", "message"])("rejects a NUL character in %s", (field) => {
    expect(isValid({ [field]: "Test\0Person" })).toBe(false);
  });

  test("rejects a service the clinic does not offer", () => {
    expect(isValid({ service: "haircut" })).toBe(false);
  });
});
