import { expect, it } from "vitest";
import { composeLinks, enquiryMessage } from "./enquiry";

const message = enquiryMessage({
  id: "web",
  name: "Web & design",
  include: ["Launch date", "Budget"],
});
const links = composeLinks("a@example.com", message);

it("fills in the subject and a prompt for each detail", () => {
  const url = new URL(links.mailApp);
  expect(url.pathname).toBe("a@example.com");
  expect(url.searchParams.get("subject")).toBe("Web & design enquiry");
  expect(url.searchParams.get("body")).toBe(
    "Hello,\r\n\r\nLaunch date:\r\n\r\nBudget:\r\n",
  );
});

it("carries the same message into webmail", () => {
  const gmail = new URL(links.gmail).searchParams;
  const outlook = new URL(links.outlook).searchParams;
  for (const params of [gmail, outlook]) {
    expect(params.get("to")).toBe("a@example.com");
    expect(params.get("body")).toBe(message.body);
  }
  expect(gmail.get("su")).toBe(message.subject);
  expect(outlook.get("subject")).toBe(message.subject);
});
