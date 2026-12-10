import { useState } from "react";

function Izohlars({ item, izoh, isUser, selected, setMode, korsatiladigan }) {
  const [shart, setShart] = useState(true);
  console.log(item)

  const handleSuv = () => {
    setShart(true)
    setMode("tur")
  }

  const handleUmumiy = () => {
    setShart(false)
    setMode("turmas")
  }

  const oylar = [
  "yanvar", "fevral", "mart", "aprel", "may", "iyun",
  "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr",
];

function sanaKorsat(iso) {
  const d = new Date(iso);
  return `${d.getDate()}-${oylar[d.getMonth()]}`;
}

  return (
    <section className="mt-6 flex flex-col gap-4 lg:mt-10">
      <div className="flex items-baseline gap-2">

        <h2 className="text-2xl font-extrabold leading-tight text-sky-950">
          Izohlar: {selected.name}
        </h2>
        <span className="text-sm font-semibold text-slate-500">
          {korsatiladigan.length} ta izoh
        </span>
      </div>


      <div className="flex p-1 rounded-full bg-white/70 border border-white md:max-w-sm">
        <button
          type="button"
          onClick={handleSuv}
          className={`flex-1 h-9 rounded-full text-sm font-semibold active:scale-95 ${
            shart
              ? "bg-sky-500 text-white shadow-md shadow-sky-500/30"
              : "text-sky-950 hover:bg-white"
          }`}
        >
          Shu tur
        </button>
        <button
          type="button"
          onClick={handleUmumiy}
          className={`flex-1 h-9 rounded-full text-sm font-semibold active:scale-95 ${
            !shart
              ? "bg-sky-500 text-white shadow-md shadow-sky-500/30"
              : "text-sky-950 hover:bg-white"
          }`}
        >
          Umumiy
        </button>
      </div>

      {/* MANTIQ 4: uch holat. Mehmon bo'lsa shu p, izoh yo'q bo'lsa ham shu classlar: */}
      {!isUser && <p className="p-4 rounded-[20px] bg-white/70 border border-sky-200 text-center text-slate-500">
        Izohlarni o'qish uchun ro'yxatdan o'ting
      </p>}

       {isUser && korsatiladigan.length === 0 && (
        <div className="flex flex-col items-center gap-2 px-6 py-10 mx-auto w-full text-center rounded-[28px] bg-white/70 border border-white shadow-xl shadow-sky-900/10 md:max-w-lg md:py-12">
                    <span aria-hidden="true" className="flex size-12 mb-1 -rotate-6 items-center justify-center rounded-full bg-sky-100 border-2 border-white shadow-md shadow-sky-500/20">
            <svg viewBox="0 0 24 24" className="size-7 text-sky-500" fill="currentColor">
              <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-4.2 3.6c-.6.5-1.5.1-1.5-.7V16H6.5A2.5 2.5 0 0 1 4 13.5v-8Z" />
              <circle cx="8.5" cy="9.5" r="1.2" className="fill-white" />
              <circle cx="12" cy="9.5" r="1.2" className="fill-white" />
              <circle cx="15.5" cy="9.5" r="1.2" className="fill-white" />
            </svg>
          </span>

          <h3 className="text-2xl font-extrabold leading-tight text-sky-950">
            Birinchi izohni qoldiring!
          </h3>
          <p className="text-sm text-slate-500">
            Hali izoh yozilmagan.
          </p>
        </div>
      )}
     

      {/* izohlar qatori  */}
      <ul className="flex flex-col gap-3 md:grid md:grid-cols-2">
        {korsatiladigan && korsatiladigan.map((s) => {
          const tur = item.variants.find((v) => v.id === s.variantId)

          return (
            <li key={s.id} className="flex flex-col gap-3 p-4 rounded-3xl bg-white/70 border border-white shadow-lg shadow-sky-900/10">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-full bg-sky-200 font-bold text-sky-950">
              {s.userName[0]}
            </span>
            <div>
              
              <p className="text-sm font-bold leading-tight text-sky-950">
                {s.userName}
              </p>

              <p className="mt-1 text-xs leading-none">
                <span className="text-amber-500">{"★".repeat(s.stars)}</span>
                <span className="text-slate-300">{"★".repeat(5 - s.stars)}</span>
              </p>
            </div>

            <span className="ml-auto text-xs text-slate-500">
              {sanaKorsat(s.createdAt)}
            </span>

          </div>

                {!shart && (
            <span className="w-fit px-2.5 py-1 rounded-full bg-sky-100 text-xs font-semibold text-sky-700">
              {tur.name} · {tur.volume}L
            </span>
          )}
          <p className="text-sm leading-snug text-slate-700 break-words">
            {s.text}
          </p>

          <div className="flex items-center justify-between">
            {/* MANTIQ 6: arziydi yoki arzimaydi. Arzimaydi rangi: bg-slate-100 text-slate-600 */}
            {s.worth === "yes" && <span className="inline-flex h-6 items-center gap-1 rounded-full px-3 text-xs font-semibold bg-emerald-100 text-emerald-700">
              ✓ Arziydi
            </span>}

            {s.worth === "no" && <span className="inline-flex h-6 items-center gap-1 rounded-full px-3 text-xs font-semibold bg-slate-100 text-slate-600">
              ✕ Arzimaydi
            </span>}

            <button
              type="button"
              className="text-xs text-slate-500 underline underline-offset-2 hover:text-sky-950"
            >
              Shikoyat qilish
            </button>
          </div>
        </li>
          )
        })}
      </ul>
    </section>
  );
}

export default Izohlars;