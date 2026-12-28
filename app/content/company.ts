export const company = {
  name: "AVS Consultants LLC",
  tagline: "Success begins with a single choice.",
  email: "avsconsultantsllc@gmail.com",
  phone: "408-621-5125",
  // UEI, certification type and address are awaiting confirmation (plan.md, section 2).
  identifiers: [
    { label: "CAGE code", value: "9EDT0" },
    { label: "California certification ID", value: "2030853" },
  ],
} as const;

/** Converts a 10-digit US phone number to a tel: link. */
export function telHref(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length !== 10) {
    throw new Error(`Expected a 10-digit US phone number, got "${phone}"`);
  }
  return `tel:+1${digits}`;
}
