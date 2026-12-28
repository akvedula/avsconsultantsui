import { company } from "../content/company";
import { enquiryHref } from "../content/enquiry";
import { officeSupplies } from "../content/services";

const steps = [
  {
    title: "Email us what you need",
    text: "Include the brand, product code and quantity for each item.",
  },
  {
    title: "We find it and send a price",
    text: "You get a quote for the items you asked for.",
  },
  {
    title: "We deliver it",
    text: "It ships straight to your building, or we bring it to you.",
  },
];

const example = [
  { label: "Item", value: "Copy paper, letter size" },
  { label: "Brand", value: "Your preferred brand" },
  { label: "Product code", value: "ABC-1234" },
  { label: "Quantity", value: "40 boxes" },
];

export function HowToOrder() {
  return (
    <section className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
      <div>
        <h2 className="text-4xl sm:text-5xl">How to order</h2>
        <ol className="mt-8 space-y-7">
          {steps.map((step, i) => (
            <li key={step.title} className="flex gap-5">
              <span
                aria-hidden="true"
                className="flex size-12 shrink-0 items-center justify-center rounded-full bg-navy text-xl font-bold text-white"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="text-2xl">{step.title}</h3>
                <p className="mt-1 text-lg">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="rounded-panel bg-brushed p-3 sm:p-10">
        <div className="rounded-2xl bg-white p-5 sm:p-8">
          <h3 className="text-2xl">Example request</h3>
          <dl className="mt-5 divide-y divide-silver text-lg">
            {example.map(({ label, value }) => (
              <div
                key={label}
                className="grid gap-x-4 py-3 sm:grid-cols-[9rem_1fr]"
              >
                <dt>{label}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
          <a
            href={enquiryHref(company.email, officeSupplies)}
            className="mt-6 inline-block rounded-full bg-navy px-7 py-4 text-lg font-semibold text-white hover:bg-denim"
          >
            Email a request
          </a>
          <p className="mt-4 text-sm wrap-anywhere sm:text-base">
            {company.email}
          </p>
        </div>
      </div>
    </section>
  );
}
