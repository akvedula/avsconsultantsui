export const company = {
  name: "AVS Consultants LLC",
  tagline: "Reliable supply, expert solutions, always for you.",
  email: "avsconsultantsllc@gmail.com",
  phone: "408-621-5125",
  location: "Livermore, California",
  // The certification type is awaiting confirmation (plan.md, section 2).
  identifiers: [
    { label: "Unique Entity ID (UEI)", value: "CLCVAEQ9MCB4" },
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
