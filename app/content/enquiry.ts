import type { Service } from "./services";

export type Message = { subject: string; body: string };

/** Writes a message with a prompt for each detail the service needs. */
export function enquiryMessage(service: Service): Message {
  return {
    subject: `${service.name} enquiry`,
    body: [
      "Hello,",
      "",
      ...service.include.flatMap((item) => [`${item}:`, ""]),
    ].join("\r\n"),
  };
}

/** Links that open the message in a mail app or in webmail. */
export function composeLinks(email: string, { subject, body }: Message) {
  const to = encodeURIComponent(email);
  const su = encodeURIComponent(subject);
  const text = encodeURIComponent(body);
  return {
    mailApp: `mailto:${email}?subject=${su}&body=${text}`,
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${su}&body=${text}`,
    outlook: `https://outlook.office.com/mail/deeplink/compose?to=${to}&subject=${su}&body=${text}`,
  };
}
