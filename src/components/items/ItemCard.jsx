import { Link } from "react-router-dom";

function ItemCard({item}) {
  console.log(item)
  const minPrice = Math.min(...item.variants.map(variant => variant.price))

   const ratingCount = item.variants.reduce((sum, v) => sum + v.ratingCount, 0)
  const ratingSum = item.variants.reduce((sum, v) => sum + v.ratingSum, 0)
  const worthYes = item.variants.reduce((sum, v) => sum + v.worthYes, 0)
  const worthNo = item.variants.reduce((sum, v) => sum + v.worthNo, 0)


  const rating = ratingCount > 0 
    ? (ratingSum / ratingCount).toFixed(1) 
    : 0;

    const totalVotes = item.worthYes + item.worthNo
    const totalWorthPrecent = totalVotes > 0 ? Math.round((item.worthYes / totalVotes) * 100) : 0

  return (
    <Link to={`/items/${item.id}`} className="group flex flex-col overflow-hidden rounded-[26px] bg-white/70 border border-white shadow-lg shadow-sky-900/10 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-sky-900/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500">
     
     {/* //rasm uchun */}
     <div className="w-full h-48 bg-linear-to-b from-sky-100 to-sky-50 flex flex-col items-center justify-center text-slate-500 transition-colors group-hover:from-sky-200"> 
      <svg className="w-12 h-12 mb-2 text-sky-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
           </svg>
           <span className="text-sm font-medium">{item.name} rasmi</span>
     </div>

     {/* //malumot uchun */}
     <div className="p-5 flex flex-col grow gap-2">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-xl font-bold leading-tight text-sky-950">{item.name}</h3>
        <p className="text-sm text-right text-slate-500">{item.type}</p>
      </div>

      {/* 3-QO'SHILGAN QISM: Foizni ekranga chiqarish */}
      {totalWorthPrecent > 0 && (
          <div className="w-fit px-2.5 py-1 rounded-full bg-emerald-100 text-xs font-semibold text-emerald-700">
              👍 {totalWorthPrecent}% arziydi
          </div>
      )}

      <br />

      <div className="mt-auto flex items-end justify-between pt-3 border-t border-sky-100">
        <span className="flex flex-col">
          <span className="text-xs text-slate-500">Rating</span>
          <span className="font-bold text-sky-950">⭐ {rating}</span>
        </span>

        <span className="flex flex-col items-end">
          <span className="text-xs text-slate-500">Narxi:</span>
          <span className="font-bold text-sky-700">{minPrice}</span>
        </span>
      </div>
     </div>
    </Link>
  )
}

export default ItemCard