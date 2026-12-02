import { items } from "../data/items"
import ItemCard from "../components/items/ItemCard"

function HomePage() {
  return (
    <>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Barcha suvlar</h1>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {items.map((item) => {
      return <ItemCard key={item.id} item = {item}/>
    })}
    </div>

    </>
  )
}

export default HomePage