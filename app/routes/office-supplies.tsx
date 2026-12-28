import { Delivery } from "../components/delivery";
import { HowToOrder } from "../components/how-to-order";
import { SupplyTile } from "../components/supply-tile";
import { company } from "../content/company";
import { enquiryHref } from "../content/enquiry";
import { officeSupplies } from "../content/services";
import { supplies } from "../content/supplies";

export const meta = () => [
  { title: "Office supplies for public agencies | AVS Consultants LLC" },
  {
    name: "description",
    content:
      "Email us the brand and product code of any office item for a quote. We deliver to government agencies in the Bay Area, Sacramento and across California.",
  },
];

export default function OfficeSupplies() {
  return (
    <>
      <div className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-5 pt-10 pb-14 sm:px-8 lg:pt-16 lg:pb-20">
          <h1 className="max-w-4xl text-5xl text-silver sm:text-6xl xl:text-7xl">
            If your office needs it, ask us
          </h1>
          <p className="mt-7 max-w-2xl text-xl leading-relaxed">
            Send us the brand and product code of any office item. We will find
            it and quote you a price.
          </p>
          <a
            href={enquiryHref(company.email, officeSupplies)}
            className="mt-9 inline-block rounded-full bg-white px-7 py-4 text-lg font-semibold text-ink hover:bg-silver"
          >
            Email a request
          </a>
        </div>
      </div>

      <div className="mx-auto max-w-7xl space-y-20 px-5 py-16 sm:px-8 lg:space-y-28 lg:py-24">
        <section>
          <h2 className="text-4xl sm:text-5xl">Some of what we deliver</h2>
          <p className="mt-4 max-w-2xl text-lg">
            Most orders are stationery, but we aren't limited to what you see
            here. If it belongs in an office, you can ask for it.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {supplies.map((supply) => (
              <SupplyTile key={supply.id} {...supply} />
            ))}
          </ul>
        </section>
        <HowToOrder />
        <Delivery />
      </div>
    </>
  );
}
