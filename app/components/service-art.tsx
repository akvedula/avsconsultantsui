import type { ReactNode } from "react";
import type { ServiceId } from "../content/services";

/** Expected and actual signals, with the cycle where they disagree marked. */
const asic = (
  <>
    <rect x="310" y="10" width="60" height="208" rx="10" className="fill-sky" />
    <g fill="none" strokeWidth="7" strokeLinejoin="round">
      <path
        d="M10 88H150V34H200V88H250V34H370V88H430V34H490V88H550"
        className="stroke-white"
      />
      <path
        d="M10 200H150V146H200V200H250V146H310V200H430V146H490V200H550"
        className="stroke-silver"
      />
    </g>
    <g className="fill-white text-[26px] font-semibold">
      <text x="8" y="68">
        Expected
      </text>
      <text x="8" y="180">
        Actual
      </text>
    </g>
  </>
);

/** One page shown on a large screen and on a phone. */
const web = (
  <>
    <rect x="10" y="10" width="400" height="230" rx="14" className="fill-ink" />
    <rect x="22" y="34" width="376" height="206" className="fill-white" />
    <rect x="22" y="34" width="376" height="104" className="fill-denim" />
    <rect x="44" y="60" width="150" height="16" rx="3" className="fill-white" />
    <rect x="44" y="84" width="104" height="16" rx="3" className="fill-white" />
    <circle cx="330" cy="112" r="50" className="fill-sky" />
    <rect x="44" y="160" width="100" height="60" rx="6" className="fill-mist" />
    <rect
      x="160"
      y="160"
      width="100"
      height="60"
      rx="6"
      className="fill-silver"
    />
    <rect
      x="276"
      y="160"
      width="100"
      height="60"
      rx="6"
      className="fill-mist"
    />
    <rect
      x="430"
      y="50"
      width="112"
      height="200"
      rx="18"
      className="fill-ink"
    />
    <rect
      x="438"
      y="60"
      width="96"
      height="190"
      rx="8"
      className="fill-white"
    />
    <path
      d="M438 68a8 8 0 0 1 8-8h80a8 8 0 0 1 8 8v66h-96z"
      className="fill-denim"
    />
    <rect x="448" y="76" width="56" height="9" rx="2" className="fill-white" />
    <rect x="448" y="90" width="38" height="9" rx="2" className="fill-white" />
    <circle cx="506" cy="124" r="20" className="fill-sky" />
    <rect x="448" y="154" width="76" height="34" rx="5" className="fill-mist" />
    <rect
      x="448"
      y="196"
      width="76"
      height="34"
      rx="5"
      className="fill-silver"
    />
  </>
);

type ArtId = Extract<ServiceId, "asic" | "web">;

const art: Record<ArtId, { viewBox: string; content: ReactNode }> = {
  asic: { viewBox: "0 0 560 228", content: asic },
  web: { viewBox: "0 0 552 250", content: web },
};

export function ServiceArt({ id }: { id: ArtId }) {
  return (
    <svg
      viewBox={art[id].viewBox}
      className="mt-auto w-full max-w-xl"
      aria-hidden="true"
    >
      {art[id].content}
    </svg>
  );
}
