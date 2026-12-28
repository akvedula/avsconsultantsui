import { company, telHref } from "../content/company";
import { officeSupplies } from "../content/services";
import { EmailLink } from "./email-link";

/** Laid out like the company's business card. */
export function SiteFooter() {
  const link = "underline-offset-4 hover:underline";
  return (
    <footer className="relative overflow-hidden bg-mist">
      <svg
        viewBox="0 0 300 260"
        className="absolute right-0 bottom-0 hidden h-full lg:block"
        aria-hidden="true"
      >
        <path d="M300 40V260H80z" className="fill-navy" />
        <path d="M172 140h52L104 260H52z" className="fill-azure" />
      </svg>
      <div className="relative mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 sm:flex-row sm:items-center sm:gap-10 sm:px-8">
        <img
          src="/logo.webp"
          alt="AVS, Always For You"
          width="540"
          height="540"
          className="size-48 sm:size-56"
        />
        <div className="border-azure sm:border-l-4 sm:py-3 sm:pl-10">
          <p className="text-2xl font-bold sm:text-3xl">{company.name}</p>
          <p className="mt-1 text-lg text-denim">{company.tagline}</p>
          <address className="mt-5 space-y-2 text-lg not-italic">
            <p>
              <a className={link} href={telHref(company.phone)}>
                {company.phone}
              </a>
            </p>
            <p className="wrap-anywhere">
              <EmailLink service={officeSupplies} className={link}>
                {company.email}
              </EmailLink>
            </p>
            <p>{company.location}</p>
          </address>
        </div>
      </div>
    </footer>
  );
}
