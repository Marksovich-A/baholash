// import { items } from "../data/items"

import ItemCard from "../components/items/ItemCard"

//qidruv
import { searchItems } from "../utils/search"

// zustand
import { useDataStore } from "../store/useDataStore"

function HomePage() {

  const {items, query} = useDataStore()
  const filteredItems = searchItems(items, query);

  return (
    <>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">
        {query ? `"${query} bo'yicha natijlar"` : "Barcha suvlar"}
      </h1>

    {filteredItems.length === 0 ? (
      <div className="text-center py-12 text-slate-500">
          <p className="text-lg font-medium">Hech narsa topilmadi</p>
          <p className="text-sm mt-1">Boshqa so‘z bilan qidirib ko‘ring</p>
        </div>
    ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {filteredItems.map((item) => {
      return <ItemCard key={item.id} item = {item}/>
    })}
    </div>
    )}

    </>
  )
}

export default HomePage