import { Link } from "react-router-dom";

function ItemCard({item}) {
  console.log(item)
  const minPrice = Math.min(...item.variants.map(variant => variant.price))
  const rating = item.ratingCount > 0 
    ? (item.ratingSum / item.ratingCount).toFixed(1) 
    : 0;

    const totalVotes = item.worthYes + item.worthNo
    const totalWorthPrecent = totalVotes > 0 ? Math.round((item.worthYes / totalVotes) * 100) : 0

  return (
    <Link to={`/items/${item.id}`} className="bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group cursor-pointer">
     
     {/* //rasm uchun */}
     <div className="w-full h-48 bg-slate-50 flex flex-col items-center justify-center text-slate-400 group-hover:bg-slate-100 transition-colors"> 
      <svg className="w-12 h-12 mb-2 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
           </svg>
           <span className="text-sm font-medium">{item.name} rasmi</span>
     </div>

     {/* //malumot uchun */}
     <div className="p-5 flex flex-col flex-grow">
      <div className="flex justify-between">
        <h3>{item.name}</h3>
        <p>{item.type}</p>
      </div>

      {/* 3-QO'SHILGAN QISM: Foizni ekranga chiqarish */}
      {totalWorthPrecent > 0 && (
          <div className="mt-2 text-green-600 font-bold">
              👍 {totalWorthPrecent}% arziydi
          </div>
      )}

      <br />

      <div className="flex justify-between">
        <span className="flex flex-col">
          <span>Rating</span>
          <span>⭐ {rating}</span>
        </span>

        <span className="flex flex-col">
          <span>Narxi:</span>
          <span>{minPrice}</span>
        </span>
      </div>
     </div>
    </Link>
  )
}

export default ItemCard