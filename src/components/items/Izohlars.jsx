import React from 'react'

function Izohlars({ izoh, isUser, toggleUser }) {
    console.log( izoh, isUser, toggleUser)

  return (
    <section className="mt-6 flex flex-col gap-4">
      <div className="flex items-baseline gap-2">
        {/* MANTIQ 2: "Original" va "60" ni o'zgaruvchidan oling */}
        <h2 className="text-2xl font-extrabold leading-tight text-sky-950">
          Izohlar: 
        </h2>
        <span className="text-sm font-semibold text-slate-500">{izoh.length}</span>
      </div>

      {/* Almashtirgich (ixtiyoriy). MANTIQ 3: onClick va tanlangan/tanlanmagan class */}
      <div className="flex p-1 rounded-full bg-white/70 border border-white">
        <button
          type="button"
          className="flex-1 h-9 rounded-full text-sm font-semibold active:scale-95 bg-sky-500 text-white shadow-md shadow-sky-500/30"
        >
          Shu tur
        </button>
        <button
          type="button"
          className="flex-1 h-9 rounded-full text-sm font-semibold active:scale-95 text-sky-950 hover:bg-white"
        >
          Umumiy
        </button>
      </div>

      {/* MANTIQ 4: uch holat. Mehmon bo'lsa shu p, izoh yo'q bo'lsa ham shu classlar:
      <p className="p-4 rounded-[20px] bg-white/70 border border-sky-200 text-center text-slate-500">
        Izohlarni o'qish uchun ro'yxatdan o'ting
      </p>
      */}

      <ul className="flex flex-col gap-3">
        {/* MANTIQ 5: bitta li ni izohlar.map ga o'rang, key ni unutmang.
            Hozir hammasi qotirilgan matn, faqat dizayn. */}
        <li className="flex flex-col gap-3 p-4 rounded-3xl bg-white/70 border border-white shadow-lg shadow-sky-900/10">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-full bg-sky-200 font-bold text-sky-950">
              J
            </span>
            <div>
              <p className="text-sm font-bold leading-tight text-sky-950">
                Jasur
              </p>
              <p className="mt-1 text-xs leading-none">
                <span className="text-amber-500">★★★</span>
                <span className="text-slate-300">★★</span>
              </p>
            </div>
            <span className="ml-auto text-xs text-slate-500">27-noyabr</span>
          </div>

          <p className="text-sm leading-snug text-slate-700 break-words">
            Klassik ta'mi menga eng ma'quli.
          </p>

          <div className="flex items-center justify-between">
            {/* MANTIQ 6: arziydi yoki arzimaydi. Arzimaydi rangi: bg-slate-100 text-slate-600 */}
            <span className="inline-flex h-6 items-center gap-1 rounded-full px-3 text-xs font-semibold bg-emerald-100 text-emerald-700">
              ✓ Arziydi
            </span>
            <button
              type="button"
              className="text-xs text-slate-500 underline underline-offset-2 hover:text-sky-950"
            >
              Shikoyat qilish
            </button>
          </div>
        </li>
      </ul>
    </section>
  )
}

export default Izohlars