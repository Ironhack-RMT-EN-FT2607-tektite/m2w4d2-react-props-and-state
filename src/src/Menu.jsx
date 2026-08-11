import Header from "./Header"
import MenuItem from "./MenuItem"

function Menu() {

  return (
    <>

      <Header />

      <MenuItem foodName={"Pabellon Criollo"} price={16}/>
      <MenuItem foodName={"Cachapas con Todo"} price={12}/>
      <MenuItem foodName={"Arepas con pabellon"} price={14}/>

      {/* <div className="food-card">
        <h4>Cachapas con Todo</h4>
        <p>price: 12 euros</p>
        <button>Order</button>
      </div>

      <div className="food-card">
        <h4>Arepas con pabellon</h4>
        <p>price: 14 euros</p>
        <button>Order</button>
      </div> */}

    </>
  )

}

export default Menu