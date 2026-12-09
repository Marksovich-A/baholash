function VariantInfo({ variant }) {

  const stars = variant.ratingCount > 0 ? (variant.ratingSum / variant.ratingCount).toFixed(1) : 0
  const wortPrecent = variant.worthYes ? Math.round((variant.worthYes / (variant.worthYes + variant.worthNo)) * 100) : 0

  return (
    <div className="flex flex-col gap-5 md:flex-row md:items-center md:gap-8 lg:flex-col lg:items-stretch lg:gap-5">
      <div className="flex items-center gap-3.5 md:shrink-0">
        {stars > 0 && <div className="text-[56px] leading-none font-extrabold text-sky-950">{stars}</div>}

        <div>
          <div className="relative w-fit text-[22px] leading-none tracking-[2px] text-slate-200">
            ★★★★★
            <span className="absolute top-0 left-0 overflow-hidden whitespace-nowrap text-amber-500" style={{ width: `${stars * 20}%` }}>
              ★★★★★
            </span>
          </div>
          <p className="text-sm text-slate-500">
            {variant.name}: {variant.ratingCount > 0 ? `Baholar soni ${variant.ratingCount}` : "Hali baho berilmagan"}
          </p>
        </div>
      </div>

      {variant.ratingCount > 0 ? (
        <div className="p-4.5 rounded-[20px] bg-white/75 border border-sky-100 md:flex-1 lg:flex-none">
          <p className="font-semibold text-sky-700">
            <span className="text-[34px]">{wortPrecent}%</span> narxiga arziydi
          </p>

          <div className="h-3 mt-2 mb-3 rounded-full bg-sky-100 overflow-hidden">
            <div className="h-full rounded-full bg-linear-to-r from-sky-300 to-sky-600" style={{ width: `${wortPrecent}%` }} />
          </div>

          {variant.worthYes > 0 && <span className="inline-block mr-2 py-1 px-3 rounded-full bg-emerald-100 text-[13px] font-semibold text-emerald-700">✓ Arziydi: {variant.worthYes}</span>}
          {variant.worthNo > 0 && <span className="inline-block py-1 px-3 rounded-full bg-slate-100 text-[13px] font-semibold text-slate-600">✕ Arzimaydi: {variant.worthNo}</span>}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center gap-1 p-4.5 min-h-40.75 text-center rounded-[20px] bg-white/75 border border-sky-100 md:min-h-37.25 md:flex-1 lg:min-h-40.75 lg:flex-none">
          <span aria-hidden="true" className="flex size-12 mb-1 -rotate-6 items-center justify-center rounded-full bg-sky-100 border-2 border-white shadow-md shadow-sky-500/20">
            <svg viewBox="0 0 24 24" className="size-7 text-sky-500" fill="currentColor">
              <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-4.2 3.6c-.6.5-1.5.1-1.5-.7V16H6.5A2.5 2.5 0 0 1 4 13.5v-8Z" />
              <circle cx="8.5" cy="9.5" r="1.2" className="fill-white" />
              <circle cx="12" cy="9.5" r="1.2" className="fill-white" />
              <circle cx="15.5" cy="9.5" r="1.2" className="fill-white" />
            </svg>
          </span>
          <p className="font-bold text-sky-950">Hali baho yo'q</p>
          <p className="text-sm text-slate-500">Baholashda yordam bering</p>
        </div>
      )}
    </div>
  )
}

export default VariantInfo