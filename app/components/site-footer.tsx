import { company } from "../content/company";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-x-8 gap-y-2 px-5 py-10 sm:px-8">
        <p className="font-semibold">{company.name}</p>
        <p>{company.tagline}</p>
      </div>
    </footer>
  );
}
