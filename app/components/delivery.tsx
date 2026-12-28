export function Delivery() {
  return (
    <article className="@container rounded-panel bg-brushed p-7 sm:p-10">
      <div className="flex h-full flex-col gap-10 @4xl:flex-row @4xl:items-center">
        <div>
          <h2 className="text-3xl sm:text-4xl">
            Delivered across the Bay Area
          </h2>
          <p className="mt-4 max-w-md text-lg">
            We also deliver to Sacramento and other parts of California. Some
            orders ship straight to your building, and others we bring to you
            ourselves.
          </p>
        </div>
        <svg
          viewBox="0 0 480 190"
          className="mt-auto w-full max-w-xl @4xl:mt-0 @4xl:ml-auto"
          aria-hidden="true"
        >
          <path d="M0 176h480" strokeWidth="8" className="stroke-ink" />
          <path
            d="M250 50h72l46 52h26a14 14 0 0 1 14 14v44H250z"
            className="fill-sky"
          />
          <path d="M270 66h44l32 36h-76z" className="fill-white" />
          <rect
            x="60"
            y="22"
            width="196"
            height="138"
            rx="10"
            className="fill-denim"
          />
          <path
            d="M60 126h196v24a10 10 0 0 1-10 10H70a10 10 0 0 1-10-10z"
            className="fill-ink"
          />
          <rect x="120" y="52" width="72" height="54" className="fill-mist" />
          <rect x="148" y="52" width="16" height="54" className="fill-sky" />
          {[116, 344].map((x) => (
            <g key={x}>
              <circle cx={x} cy="154" r="26" className="fill-ink" />
              <circle cx={x} cy="154" r="10" className="fill-white" />
            </g>
          ))}
        </svg>
      </div>
    </article>
  );
}
