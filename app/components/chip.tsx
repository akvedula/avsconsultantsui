import { useState } from "react";

type Box = [x: number, y: number, w: number, h: number];
type Device = 0 | 1;

const GRID = 12;
const pct = (n: number) => `${(n / GRID) * 100}%`;

/** Each block has a position on the original device and on the new one. */
const blocks: { name: string; color: string; at: [Box, Box] }[] = [
  {
    name: "Processor",
    color: "bg-sky",
    at: [
      [1, 1, 5, 4],
      [5, 1, 6, 3],
    ],
  },
  {
    name: "Memory",
    color: "bg-mist",
    at: [
      [7, 1, 4, 5],
      [1, 1, 3, 6],
    ],
  },
  {
    name: "DSP",
    color: "bg-silver",
    at: [
      [1, 6, 3, 5],
      [1, 8, 6, 3],
    ],
  },
  {
    name: "Ethernet",
    color: "bg-white",
    at: [
      [5, 7, 3, 4],
      [8, 5, 3, 3],
    ],
  },
  {
    name: "PCIe",
    color: "bg-steel",
    at: [
      [9, 7, 2, 4],
      [8, 9, 3, 2],
    ],
  },
];

const wires: [string[], string[]] = [
  [
    "M6 2.5H7",
    "M6 3.5H7",
    "M2.5 5V6",
    "M5.5 5V7",
    "M8 9H9",
    "M4 8.5H5",
    "M10 6V7",
  ],
  [
    "M4 2H5",
    "M4 3H5",
    "M2.5 7V8",
    "M9.5 4V5",
    "M9.5 8V9",
    "M7 9.8H8",
    "M6 4V8",
    "M4 6H8",
  ],
];

/** Columns of dedicated memory and DSP tiles, which differ between devices. */
const columns: [number[], number[]] = [
  [2, 6, 9],
  [0, 4, 7, 11],
];

const cells = Array.from({ length: GRID * GRID }, (_, i) => ({
  x: i % GRID,
  y: Math.floor(i / GRID),
}));

export function Chip() {
  const [device, setDevice] = useState<Device>(0);

  return (
    <figure className="w-full">
      <div
        className="relative aspect-square rounded-panel bg-ink p-[5%]"
        aria-hidden="true"
      >
        <div className="relative size-full rounded-lg bg-navy">
          <svg
            viewBox={`0 0 ${GRID} ${GRID}`}
            className="absolute inset-0 size-full"
            aria-hidden="true"
          >
            {([0, 1] as const).map((d) => (
              <g
                key={d}
                className={`chip-layer ${d === device ? "opacity-100" : "opacity-0"}`}
              >
                {cells.map(({ x, y }) => (
                  <rect
                    key={`${x}-${y}`}
                    x={x + 0.14}
                    y={y + 0.14}
                    width="0.72"
                    height="0.72"
                    rx={d === 0 ? 0.08 : 0.36}
                    className={
                      columns[d].includes(x) ? "fill-white/30" : "fill-white/10"
                    }
                  />
                ))}
                {wires[d].map((path) => (
                  <path
                    key={path}
                    d={path}
                    strokeWidth="0.16"
                    className="stroke-sky"
                  />
                ))}
              </g>
            ))}
          </svg>
          {blocks.map(({ name, color, at }, i) => {
            const [x, y, w, h] = at[device];
            return (
              <div
                key={name}
                className={`chip-block rounded-md p-[2%] text-[13px] font-semibold sm:text-base ${color}`}
                style={
                  {
                    left: pct(x),
                    top: pct(y),
                    width: pct(w),
                    height: pct(h),
                    "--delay": `${i * 70}ms`,
                  } as React.CSSProperties
                }
              >
                {name}
              </div>
            );
          })}
        </div>
      </div>
      <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <p className="max-w-60 text-sm">
          The same five blocks, placed and wired again for a new chip.
        </p>
        <fieldset className="flex rounded-full bg-white p-1 text-sm font-semibold">
          <legend className="sr-only">Show the design on</legend>
          {(["Original chip", "New chip"] as const).map((label, i) => (
            <label
              key={label}
              className="rounded-full px-4 py-2.5 has-checked:bg-navy has-checked:text-white"
            >
              <input
                type="radio"
                name="device"
                className="sr-only"
                checked={device === i}
                onChange={() => setDevice(i as Device)}
              />
              {label}
            </label>
          ))}
        </fieldset>
      </figcaption>
    </figure>
  );
}
