
function ItemActions({isFavorite, onToggle, setIsModal}) {
  return (
    <div className="flex flex-col gap-3">
        <button onClick={() => setIsModal(true)} className="min-h-13 rounded-full bg-sky-500 font-semibold text-white">
            Izoh qoldirish
        </button>

        <button onClick={onToggle} className="min-h-13 rounded-full bg-white border border-sky-200 font-semibold text-sky-950">
            {isFavorite ? "♥ Sevimlilarda" : "♡ Sevimlilarga qo'shish"}
        </button>
    </div>
  )
}

export default ItemActions