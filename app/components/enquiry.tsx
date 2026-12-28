import { useState } from "react";
import { company, telHref } from "../content/company";
import { enquiryHref } from "../content/enquiry";
import { type ServiceId, services } from "../content/services";

export function Enquiry() {
  const [selected, setSelected] = useState<ServiceId>("office");
  const service = services.find((s) => s.id === selected);
  if (!service) return null;

  return (
    <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
      <fieldset>
        <legend className="mb-4 text-lg">What do you need help with?</legend>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {services.map((s) => (
            <label
              key={s.id}
              className="rounded-2xl bg-white/10 px-6 py-5 text-xl font-semibold transition-colors hover:bg-white/20 has-checked:bg-sky has-checked:text-ink"
            >
              <input
                type="radio"
                name="service"
                className="sr-only"
                checked={s.id === selected}
                onChange={() => setSelected(s.id)}
              />
              {s.name}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col rounded-panel bg-white p-7 text-ink sm:p-10">
        <div aria-live="polite">
          <h3 className="text-2xl">Helpful details to include</h3>
          <ul className="mt-5 list-disc space-y-2 pl-5 text-lg marker:text-denim">
            {service.include.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="mt-auto pt-8">
          <a
            href={enquiryHref(company.email, service)}
            className="inline-block rounded-full bg-navy px-7 py-4 text-lg font-semibold text-white hover:bg-denim"
          >
            Write the email
          </a>
          <p className="mt-6">
            Or write to{" "}
            <a
              className="font-semibold break-words underline underline-offset-4"
              href={`mailto:${company.email}`}
            >
              {company.email}
            </a>{" "}
            or call{" "}
            <a
              className="font-semibold whitespace-nowrap underline underline-offset-4"
              href={telHref(company.phone)}
            >
              {company.phone}
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
