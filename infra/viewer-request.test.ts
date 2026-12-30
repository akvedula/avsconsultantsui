import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync(
  new URL("./viewer-request.js", import.meta.url),
  "utf8",
);
const handler = new Function(`${source}; return handler;`)();

const visit = (uri: string, host = "www.avsconsultantsllc.com") =>
  handler({ request: { uri, headers: { host: { value: host } } } });

describe("viewer request", () => {
  it("avoids syntax that CloudFront's runtime rejects", () => {
    expect(source).not.toMatch(/\?\.|\?\?/);
  });

  it.each([
    ["/", "/index.html"],
    ["/office-supplies", "/office-supplies/index.html"],
    ["/office-supplies/", "/office-supplies/index.html"],
    ["/no-such-page", "/no-such-page/index.html"],
    ["/assets/root-BWvowweX.css", "/assets/root-BWvowweX.css"],
    ["/robots.txt", "/robots.txt"],
  ])("reads %s from %s", (uri, file) => {
    expect(visit(uri).uri).toBe(file);
  });

  it.each([
    ["/book-online", "/"],
    ["/service-page/corporate-services", "/office-supplies"],
    ["/service-page/technology-services/", "/"],
  ])("redirects the old address %s to %s", (uri, target) => {
    const response = visit(uri);
    expect(response.statusCode).toBe(301);
    expect(response.headers.location.value).toBe(target);
  });

  it.each([
    ["/", "/"],
    ["/office-supplies", "/office-supplies"],
    ["/service-page/corporate-services", "/office-supplies"],
  ])("sends the bare domain's %s to www in one step", (uri, target) => {
    const response = visit(uri, "avsconsultantsllc.com");
    expect(response.statusCode).toBe(301);
    expect(response.headers.location.value).toBe(
      `https://www.avsconsultantsllc.com${target}`,
    );
  });

  it("serves the CloudFront address directly, for testing", () => {
    expect(visit("/", "d111111abcdef8.cloudfront.net").uri).toBe("/index.html");
  });
});
