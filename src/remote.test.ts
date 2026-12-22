import {afterEach, expect, it, vi} from "vitest";
import {mount} from "./remote";

afterEach(() => document.body.replaceChildren());

it("draws a calculator, and removes it", async () => {
  const element = document.body.appendChild(document.createElement("div"));
  const unmount = await mount(element, "track-fuel-economy");

  // 20 minutes of 1:35 laps is 12.63 laps, or 25.26 miles. At 4.5 mpg, six sessions use 33.68 gallons at $3.499.
  await vi.waitFor(() => expect(element.textContent).toContain("117.86"));

  unmount();
  expect(element.childElementCount).toBe(0);
});

it("rejects a calculator that doesn't exist", async () => {
  await expect(mount(document.createElement("div"), "toString")).rejects.toThrow(/no calculator called "toString"/);
});
