import { Link } from "react-router";
import { company } from "../content/company";

const links = [
  { to: "/office-supplies", label: "Supplies" },
  { to: "/#technology", label: "Technology" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 bg-navy text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-3 sm:px-8">
        <Link
          to="/"
          className="py-2 text-lg font-bold tracking-tight"
          aria-label={`${company.name}, home`}
        >
          AVS<span className="hidden sm:inline"> Consultants</span>
        </Link>
        <nav
          aria-label="Main"
          className="flex items-center gap-3 text-sm font-semibold sm:gap-8 sm:text-base"
        >
          {links.map((link) => (
            <Link
              key={link.to}
              className="py-2 underline-offset-4 hover:underline"
              to={link.to}
            >
              {link.label}
            </Link>
          ))}
          <Link
            className="rounded-full bg-white px-3.5 py-2.5 text-ink hover:bg-silver sm:px-5"
            to="/#contact"
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
