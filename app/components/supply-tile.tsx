import type { Supply, SupplyId } from "../content/supplies";
import { SupplyArt } from "./supply-art";

const color: Record<SupplyId, string> = {
  paper: "bg-steel",
  pens: "bg-silver",
  notebooks: "bg-mist",
  folders: "bg-mist",
  notes: "bg-steel",
  printers: "bg-silver",
  toner: "bg-mist",
  headphones: "bg-steel",
  tissues: "bg-silver",
  flash: "bg-mist",
  wipes: "bg-steel",
  wheelchairs: "bg-silver",
};

export function SupplyTile({ id, name }: Supply) {
  return (
    <li
      className={`flex flex-col justify-between gap-3 rounded-2xl px-2 pt-4 pb-3 text-center text-sm font-semibold text-ink sm:text-base ${color[id]}`}
    >
      <SupplyArt id={id} />
      {name}
    </li>
  );
}
