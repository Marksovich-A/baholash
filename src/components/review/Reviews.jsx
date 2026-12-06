import { useState } from "react"
import StarInput from "./StarInput"

function Reviews({ setIsModal, item, variants }) {
    const [stars, setStars] = useState(0)

  return (
    <div className="fixed inset-0 z-10 flex items-end justify-center bg-sky-950/70 md:items-center">
      <div role="dialog" className="w-full max-h-[92vh] overflow-y-auto p-6 rounded-t-[28px] bg-white md:max-w-130 md:rounded-[28px]">
        <h2 className="text-3xl font-bold text-sky-950">Izoh qoldirish</h2>
        <p className="text-sm text-slate-500">{item.name} • {variants.name}</p>

        <form className="flex flex-col gap-4 mt-4">
            {/* //yulduzlar chizilishi */}
          <StarInput stars={stars} setStars={setStars}/>

          <label className="font-semibold text-sky-950">
            <span>Fikringiz</span>
            <textarea className="block w-full min-h-26 mt-1.5 px-3.5 py-3 rounded-[14px] border border-sky-200 font-normal resize-y"/>
          </label>

          <div className="grid gap-2.5 sm:grid-cols-2">
            <button className="min-h-12 rounded-full border font-semibold bg-emerald-100 border-emerald-700 text-emerald-700">Narxiga arziydi</button>
            <button className="min-h-12 rounded-full border font-semibold bg-slate-100 border-slate-600 text-slate-600">Narxiga arzimaydi</button>
          </div>

          <div className="grid gap-2.5">
            <button className="min-h-13 rounded-full bg-sky-500 font-semibold text-white">Yuborish</button>

            <button type="button" onClick={() => setIsModal(false)} className="min-h-13 rounded-full bg-white border border-sky-200 font-semibold text-sky-950">
            Bekor qilish
          </button>
          </div>

        </form>
      </div>
    </div>
  )
}

export default Reviews