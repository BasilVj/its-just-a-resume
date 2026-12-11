export const PricingFooter = () => {
  return (
    <footer className="mx-auto flex w-full max-w-4xl flex-col items-center justify-between gap-4 pb-12 font-mono text-xs text-neutral-500 sm:flex-row">
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:justify-start">
        <span className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-emerald-500" />
          No surprise renewals
        </span>
        <span className="text-neutral-300">•</span>
        <span className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-emerald-500" />
          Zero data mining
        </span>
        <span className="text-neutral-300">•</span>
        <span className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-emerald-500" />
          Direct LaTeX source export
        </span>
      </div>
      <span className="text-center text-neutral-400 sm:text-right">
        Protected by standard MIT / BSD open-source principles.
      </span>
    </footer>
  )
}
