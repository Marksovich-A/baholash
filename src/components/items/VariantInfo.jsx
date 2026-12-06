function VariantInfo({ variant }) {

  const stars = variant.ratingCount > 0 ? (variant.ratingSum / variant.ratingCount).toFixed(1) : 0
  const wortPrecent = variant.worthYes ? Math.round((variant.worthYes / (variant.worthYes + variant.worthNo)) * 100) : 0

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-3.5">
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

      {variant.ratingCount > 0 && (
        <div className="p-4.5 rounded-[20px] bg-white/75 border border-sky-100">
          <p className="font-semibold text-sky-700">
            <span className="text-[34px]">{wortPrecent}%</span> narxiga arziydi
          </p>

          <div className="h-3 mt-2 mb-3 rounded-full bg-sky-100 overflow-hidden">
            <div className="h-full rounded-full bg-linear-to-r from-sky-300 to-sky-600" style={{ width: `${wortPrecent}%` }} />
          </div>

          {variant.worthYes > 0 && <span className="inline-block mr-2 py-1 px-3 rounded-full bg-emerald-100 text-[13px] font-semibold text-emerald-700">✓ Arziydi: {variant.worthYes}</span>}
          {variant.worthNo > 0 && <span className="inline-block py-1 px-3 rounded-full bg-slate-100 text-[13px] font-semibold text-slate-600">✕ Arzimaydi: {variant.worthNo}</span>}
        </div>
      )}
    </div>
  )
}

export default VariantInfo