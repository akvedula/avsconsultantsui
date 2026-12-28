export type SupplyId =
  | "paper"
  | "pens"
  | "notebooks"
  | "folders"
  | "notes"
  | "printers"
  | "toner"
  | "headphones"
  | "flash"
  | "tissues"
  | "wipes"
  | "wheelchairs";

export type Supply = { id: SupplyId; name: string; featured?: boolean };

/** Examples only. The site must always say we aren't limited to these. */
export const supplies: Supply[] = [
  { id: "paper", name: "Paper", featured: true },
  { id: "pens", name: "Pens", featured: true },
  { id: "notebooks", name: "Notebooks" },
  { id: "folders", name: "Folders", featured: true },
  { id: "notes", name: "Sticky notes" },
  { id: "printers", name: "Printers", featured: true },
  { id: "toner", name: "Toner" },
  { id: "headphones", name: "Headphones", featured: true },
  { id: "tissues", name: "Tissues" },
  { id: "flash", name: "Flash drives", featured: true },
  { id: "wipes", name: "Wipes", featured: true },
  { id: "wheelchairs", name: "Wheelchairs", featured: true },
];
