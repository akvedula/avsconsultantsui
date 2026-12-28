import type { Service } from "./services";

/** Builds an email with a prompt for each detail the service needs. */
export function enquiryHref(email: string, service: Service): string {
  const body = [
    "Hello,",
    "",
    ...service.include.flatMap((item) => [`${item}:`, ""]),
  ].join("\r\n");
  const subject = `${service.name} enquiry`;
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
