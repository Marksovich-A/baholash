import { items } from "../data/data"
import Cards from "./cards/Cards"

function Homepage() {
  return (
    <>
    {items.map((item) => {
      return <Cards key={item.id} item = {item}/>
    })}
    </>
  )
}

export default Homepage