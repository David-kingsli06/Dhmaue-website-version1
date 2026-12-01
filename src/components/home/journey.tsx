const stops = ["left-[12.5%] top-[30%]", "left-[37.5%] top-[70%]", "left-[62.5%] top-[30%]", "left-[87.5%] top-[70%]"];

/** The four project stages on one line that draws itself as the visitor reads. */
export function Journey({ steps }: { steps: { name: string; text: string }[] }) {
  return (
    <div data-route className="mt-14 lg:mt-20">
      <div aria-hidden className="relative hidden h-40 lg:block">
        <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className="draw-across absolute inset-0 h-full w-full overflow-visible">
          <path d="M0 62 C50 62 70 30 125 30 S300 70 375 70 S550 30 625 30 S800 70 875 70 S960 48 1000 40" fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        </svg>
        {stops.map((s) => <span key={s} className={`absolute size-3.5 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-bronze bg-stone ${s}`} />)}
      </div>
      <div className="relative mx-auto max-w-xl lg:max-w-none">
        <span aria-hidden className="draw-down absolute top-1 bottom-1 left-[6px] w-px bg-bronze lg:hidden" />
        <ol data-reveal="stagger" className="grid gap-12 lg:grid-cols-4 lg:gap-8">
          {steps.map((s) => (
            <li key={s.name} className="relative pl-10 lg:pl-0 lg:text-center">
              <span aria-hidden className="absolute top-2.5 left-0 size-3.5 rotate-45 border border-bronze bg-stone lg:hidden" />
              <h3 className="font-serif text-2xl leading-tight font-light">{s.name}</h3>
              <p className="mt-3 max-w-[34ch] text-soft lg:mx-auto">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
