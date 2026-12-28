import { describe, expect, it } from "vitest";
import { company, telHref } from "./company";

describe("telHref", () => {
  it("formats the company number", () => {
    expect(telHref(company.phone)).toBe("tel:+14086215125");
  });

  it("rejects numbers that are not 10 digits", () => {
    expect(() => telHref("621-5125")).toThrow("10-digit");
  });
});
