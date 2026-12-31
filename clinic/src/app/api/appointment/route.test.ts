import { beforeEach, expect, test, vi } from "vitest";
import { saveAppointment } from "@/lib/appointments";
import { POST } from "./route";

vi.mock("@/lib/appointments", () => ({ saveAppointment: vi.fn() }));

const valid = {
  name: "Asha Kulkarni",
  phone: "+91 98765 43210",
  preferredDate: "2999-01-10",
  service: "check-up",
};

function post(body: string) {
  return POST(new Request("http://localhost/api/appointment", { method: "POST", body }));
}

beforeEach(() => {
  vi.mocked(saveAppointment).mockReset();
});

test("saves a valid request with a cleaned phone number", async () => {
  const response = await post(JSON.stringify(valid));

  expect(response.status).toBe(201);
  expect(await response.json()).toMatchObject({ ok: true });
  expect(saveAppointment).toHaveBeenCalledWith({ ...valid, phone: "9876543210", message: "" });
});

test("returns 400 when the body is not JSON", async () => {
  const response = await post("not json");

  expect(response.status).toBe(400);
  expect(saveAppointment).not.toHaveBeenCalled();
});

test("returns 422 with an error for each invalid field, and saves nothing", async () => {
  const response = await post(
    JSON.stringify({ ...valid, phone: "12345", preferredDate: "2020-01-01" }),
  );
  const { fieldErrors } = await response.json();

  expect(response.status).toBe(422);
  expect(Object.keys(fieldErrors).sort()).toEqual(["phone", "preferredDate"]);
  expect(saveAppointment).not.toHaveBeenCalled();
});

test("returns 500 without showing the internal error when saving fails", async () => {
  const log = vi.spyOn(console, "error").mockImplementation(() => {});
  vi.mocked(saveAppointment).mockRejectedValue(new Error("secret database detail"));

  const response = await post(JSON.stringify(valid));

  expect(response.status).toBe(500);
  expect(await response.text()).not.toContain("secret database detail");
  expect(log).toHaveBeenCalled();
  log.mockRestore();
});
