
function ItemActions({isFavorite, onToggle, setIsModal}) {
  return (
    <div className="flex flex-col gap-3 md:flex-row">
        <button onClick={() => setIsModal(true)} className="min-h-13 rounded-full bg-sky-500 font-semibold text-white fixed inset-x-4 bottom-4 z-5 shadow-lg shadow-sky-500/30 md:static md:z-auto md:shadow-none md:flex-1">
            Izoh qoldirish
        </button>

        <button onClick={onToggle} className="min-h-13 rounded-full bg-white border border-sky-200 font-semibold text-sky-950 md:flex-1">
            {isFavorite ? "♥ Sevimlilarda" : "♡ Sevimlilarga qo'shish"}
        </button>
    </div>
  )
}

export default ItemActions