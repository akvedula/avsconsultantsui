import { Link } from "react-router";
import { Chip } from "../components/chip";
import { CopyValue } from "../components/copy-value";
import { Delivery } from "../components/delivery";
import { Enquiry } from "../components/enquiry";
import { HowToOrder } from "../components/how-to-order";
import { ServiceArt } from "../components/service-art";
import { SupplyShowcase } from "../components/supply-showcase";
import { company } from "../content/company";
import { enquiryHref } from "../content/enquiry";
import { officeSupplies } from "../content/services";

export const meta = () => [
  { title: "Office supplies for public agencies | AVS Consultants LLC" },
  {
    name: "description",
    content:
      "AVS Consultants LLC supplies government agencies in the Bay Area, Sacramento and across California with stationery, devices and cleaning products. We also provide FPGA porting, ASIC verification and web design.",
  },
];

export default function Home() {
  return (
    <>
      <div className="bg-navy text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pt-10 pb-16 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:pt-10 lg:pb-20">
          <div>
            <h1 className="text-5xl text-silver sm:text-6xl xl:text-7xl">
              Office supplies for public agencies
            </h1>
            <p className="mt-7 max-w-lg text-xl leading-relaxed">
              {company.name} supplies school districts, sheriff's offices and
              state government buildings across the Bay Area and Sacramento with
              stationery, devices, cleaning products and anything else an office
              needs.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a
                href={enquiryHref(company.email, officeSupplies)}
                className="rounded-full bg-white px-7 py-4 text-lg font-semibold text-ink hover:bg-silver"
              >
                Email a request
              </a>
              <Link
                to="/office-supplies"
                className="py-2 text-lg font-semibold underline underline-offset-4"
              >
                See what we deliver
              </Link>
            </div>
          </div>
          <SupplyShowcase />
        </div>
      </div>

      <section id="credentials" className="bg-brushed">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1fr_2fr] lg:items-center">
          <h2 className="text-4xl">For procurement teams</h2>
          <dl className="grid gap-8 md:grid-cols-2">
            {company.identifiers.map((id) => (
              <div key={id.label}>
                <dt className="text-lg">{id.label}</dt>
                <dd className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <span className="text-4xl font-bold tabular-nums sm:text-5xl">
                    {id.value}
                  </span>
                  <CopyValue label={id.label} value={id.value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-20 px-5 pt-20 sm:px-8 lg:pt-28">
        <HowToOrder />
        <Delivery />
      </div>

      <section
        id="technology"
        className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28"
      >
        <h2 className="text-4xl sm:text-5xl">We also do technology</h2>
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <article className="grid items-center gap-10 rounded-panel bg-silver p-7 sm:p-10 lg:col-span-2 lg:grid-cols-[1fr_23rem]">
            <div>
              <h3 className="text-3xl sm:text-4xl">FPGA porting</h3>
              <p className="mt-3 max-w-md text-lg">
                Move an existing design to a different FPGA device or family.
                Switch chips to see what changes.
              </p>
            </div>
            <Chip />
          </article>
          <article className="flex flex-col gap-10 rounded-panel bg-navy p-7 text-white sm:p-10">
            <div>
              <h3 className="text-3xl sm:text-4xl">ASIC verification</h3>
              <p className="mt-3 max-w-md text-lg">
                Check that a chip design does what its specification says before
                it is manufactured.
              </p>
            </div>
            <ServiceArt id="asic" />
          </article>
          <article className="flex flex-col gap-10 rounded-panel bg-mist p-7 sm:p-10">
            <div>
              <h3 className="text-3xl sm:text-4xl">Web design</h3>
              <p className="mt-3 max-w-md text-lg">
                Design and build a website that works on every screen.
              </p>
            </div>
            <ServiceArt id="web" />
          </article>
        </div>
      </section>

      <section id="contact" className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <h2 className="text-4xl sm:text-6xl">Tell us what you need</h2>
          <Enquiry />
        </div>
      </section>
    </>
  );
}
