import type { ReactNode } from "react";
import type { SupplyId } from "../content/supplies";

const art: Record<SupplyId, ReactNode> = {
  printers: (
    <>
      <rect x="32" y="8" width="56" height="34" className="fill-white" />
      <rect
        x="10"
        y="34"
        width="100"
        height="44"
        rx="8"
        className="fill-denim"
      />
      <path
        d="M10 58h100v12a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8z"
        className="fill-ink"
      />
      <rect x="28" y="62" width="64" height="32" className="fill-white" />
      <path d="M38 73h44M38 83h28" strokeWidth="5" className="stroke-silver" />
      <circle cx="96" cy="46" r="5" className="fill-sky" />
    </>
  ),
  headphones: (
    <>
      <path
        d="M26 62V50a34 34 0 0 1 68 0v12"
        fill="none"
        strokeWidth="10"
        className="stroke-ink"
      />
      <rect
        x="14"
        y="54"
        width="24"
        height="38"
        rx="10"
        className="fill-denim"
      />
      <rect
        x="82"
        y="54"
        width="24"
        height="38"
        rx="10"
        className="fill-denim"
      />
      <rect x="32" y="56" width="10" height="34" rx="5" className="fill-sky" />
      <rect x="78" y="56" width="10" height="34" rx="5" className="fill-sky" />
    </>
  ),
  flash: (
    <g transform="rotate(-24 60 50)">
      <rect x="84" y="36" width="28" height="28" className="fill-white" />
      <rect x="94" y="41" width="10" height="7" className="fill-ink" />
      <rect x="94" y="52" width="10" height="7" className="fill-ink" />
      <rect
        x="10"
        y="28"
        width="76"
        height="44"
        rx="9"
        className="fill-denim"
      />
      <path
        d="M10 52h76v11a9 9 0 0 1-9 9H19a9 9 0 0 1-9-9z"
        className="fill-ink"
      />
      <circle cx="26" cy="50" r="7" className="fill-mist" />
    </g>
  ),
  tissues: (
    <>
      <path
        d="M40 46C34 30 46 26 44 10c14 2 16 12 26 6 2 12 14 16 10 30z"
        className="fill-white"
      />
      <path
        d="M62 46c4-12-2-18 8-30 2 12 14 16 10 30z"
        className="fill-silver"
      />
      <rect
        x="12"
        y="44"
        width="96"
        height="48"
        rx="5"
        className="fill-denim"
      />
      <path
        d="M12 74h96v13a5 5 0 0 1-5 5H17a5 5 0 0 1-5-5z"
        className="fill-ink"
      />
      <ellipse cx="60" cy="46" rx="30" ry="5" className="fill-sky" />
    </>
  ),
  wipes: (
    <>
      <path
        d="M50 26c-4-12 8-10 6-22 12 2 18 10 14 22z"
        className="fill-white"
      />
      <rect x="30" y="24" width="60" height="14" rx="5" className="fill-ink" />
      <path
        d="M34 38h52v48a8 8 0 0 1-8 8H42a8 8 0 0 1-8-8z"
        className="fill-white"
      />
      <rect x="34" y="52" width="52" height="26" className="fill-sky" />
      <path
        d="M60 56c7 8 8 10 8 13a8 8 0 0 1-16 0c0-3 1-5 8-13z"
        className="fill-white"
      />
    </>
  ),
  wheelchairs: (
    <>
      <path
        d="M26 12h14v44h38l12 30h14"
        fill="none"
        strokeWidth="7"
        strokeLinejoin="round"
        strokeLinecap="round"
        className="stroke-ink"
      />
      <rect
        x="40"
        y="18"
        width="10"
        height="34"
        rx="4"
        className="fill-denim"
      />
      <rect
        x="40"
        y="46"
        width="42"
        height="11"
        rx="4"
        className="fill-denim"
      />
      <path
        d="M42 34h30"
        strokeWidth="6"
        strokeLinecap="round"
        className="stroke-ink"
      />
      <circle
        cx="50"
        cy="68"
        r="24"
        fill="none"
        strokeWidth="6"
        className="stroke-white"
      />
      <circle cx="50" cy="68" r="6" className="fill-white" />
      <circle cx="86" cy="88" r="7" className="fill-white" />
    </>
  ),
  paper: (
    <>
      <path d="M14 58l46-20 46 20-46 22z" className="fill-white" />
      <path d="M14 58l46 22v14L14 72z" className="fill-silver" />
      <path d="M106 58L60 80v14l46-22z" className="fill-denim" />
      <path d="M14 34l46-20 46 20-46 22z" className="fill-white" />
      <path d="M14 34l46 22v16L14 50z" className="fill-silver" />
      <path d="M106 34L60 56v16l46-22z" className="fill-denim" />
    </>
  ),
  pens: (
    <>
      <g transform="rotate(-14 50 60)">
        <rect x="42" y="8" width="13" height="60" rx="3" className="fill-sky" />
        <rect x="42" y="8" width="13" height="14" rx="3" className="fill-ink" />
      </g>
      <g transform="rotate(12 72 60)">
        <rect
          x="66"
          y="4"
          width="13"
          height="64"
          rx="3"
          className="fill-white"
        />
        <rect x="66" y="4" width="13" height="14" rx="3" className="fill-ink" />
      </g>
      <path d="M34 44h52l-5 50H39z" className="fill-denim" />
      <path d="M70 44h16l-5 50H70z" className="fill-ink" />
    </>
  ),
  notebooks: (
    <>
      <rect
        x="34"
        y="12"
        width="64"
        height="82"
        rx="5"
        className="fill-white"
      />
      <rect x="26" y="8" width="64" height="82" rx="5" className="fill-denim" />
      <rect x="26" y="8" width="14" height="82" rx="5" className="fill-ink" />
      <rect x="50" y="24" width="30" height="18" rx="3" className="fill-mist" />
    </>
  ),
  folders: (
    <>
      <path d="M12 20h34l8 10h50v56H12z" className="fill-ink" />
      <rect x="22" y="16" width="74" height="50" className="fill-white" />
      <path
        d="M12 42h96v44a6 6 0 0 1-6 6H18a6 6 0 0 1-6-6z"
        className="fill-sky"
      />
      <rect x="24" y="54" width="34" height="8" rx="2" className="fill-ink" />
    </>
  ),
  toner: (
    <>
      <rect x="10" y="34" width="100" height="42" rx="6" className="fill-ink" />
      <rect
        x="10"
        y="62"
        width="100"
        height="18"
        rx="6"
        className="fill-denim"
      />
      <rect
        x="44"
        y="22"
        width="32"
        height="18"
        rx="4"
        className="fill-denim"
      />
      <circle cx="26" cy="50" r="6" className="fill-silver" />
      <circle cx="44" cy="50" r="6" className="fill-sky" />
      <circle cx="62" cy="50" r="6" className="fill-white" />
    </>
  ),
  notes: (
    <>
      <rect x="28" y="24" width="68" height="68" className="fill-denim" />
      <rect x="24" y="18" width="68" height="68" className="fill-sky" />
      <path d="M20 12h68v48L68 80H20z" className="fill-white" />
      <path d="M88 60L68 80V60z" className="fill-silver" />
      <path
        d="M32 32h42M32 46h28"
        strokeWidth="6"
        strokeLinecap="round"
        className="stroke-denim"
      />
    </>
  ),
};

export function SupplyArt({ id }: { id: SupplyId }) {
  return (
    <svg
      viewBox="0 0 120 100"
      className="mx-auto h-20 sm:h-28"
      aria-hidden="true"
    >
      {art[id]}
    </svg>
  );
}
