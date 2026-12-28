import { supplies } from "../content/supplies";
import { SupplyTile } from "./supply-tile";

/** The homepage display of what we deliver. */
export function SupplyShowcase() {
  return (
    <section
      aria-labelledby="showcase-title"
      className="rounded-panel bg-denim p-4 text-white sm:p-7"
    >
      <h2 id="showcase-title" className="px-1 text-2xl sm:text-3xl">
        Some of what we deliver
      </h2>
      <ul className="mt-5 grid grid-cols-2 gap-3 min-[380px]:grid-cols-3">
        {supplies
          .filter((s) => s.featured)
          .map((supply) => (
            <SupplyTile key={supply.id} {...supply} />
          ))}
        <li className="col-span-2 flex items-center rounded-2xl bg-sky p-4 font-bold text-ink min-[380px]:col-span-1 sm:text-xl">
          And anything else your office needs
        </li>
      </ul>
    </section>
  );
}
