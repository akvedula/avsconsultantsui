import { expect, it } from "vitest";
import { enquiryHref } from "./enquiry";

it("fills in the subject and a prompt for each detail", () => {
  const url = new URL(
    enquiryHref("a@example.com", {
      id: "web",
      name: "Web & design",
      include: ["Launch date", "Budget"],
    }),
  );
  expect(url.pathname).toBe("a@example.com");
  expect(url.searchParams.get("subject")).toBe("Web & design enquiry");
  expect(url.searchParams.get("body")).toBe(
    "Hello,\r\n\r\nLaunch date:\r\n\r\nBudget:\r\n",
  );
});
