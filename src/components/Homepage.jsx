import { items } from "../data/data"
import Cards from "./cards/Cards"

function Homepage() {
  return (
    <>
    {items.map((item) => {
      <Cards item = {item}/>
    })}
    </>
  )
}

export default Homepage