import { expect, test } from "vitest";
import { todayInIndia } from "./dates";

test("uses India's date when UTC is still on the previous day", () => {
  // 19:00 UTC is 00:30 the next day in India.
  expect(todayInIndia(new Date("2030-01-10T19:00:00Z"))).toBe("2030-01-11");
});

test("matches the UTC date when both are on the same day", () => {
  expect(todayInIndia(new Date("2030-01-10T10:00:00Z"))).toBe("2030-01-10");
});
