function Events() {

  const handleClickButton = () => {
    console.log("clicking")
  }

  const handleMouseEnterH2 = () => {
    console.log("mouse over the h2")
  }

  const handleMouseLeaveH2 = () => {
    console.log("mouse leaving the h2")
  }

  const handleChangeInput = (event) => {
    // console.log(event)
    console.log(event.target.value)
  }

  return (
    <div>
      
      <h2 onMouseEnter={ handleMouseEnterH2 } onMouseLeave={ handleMouseLeaveH2 }>Title</h2>
      
      <button onClick={ handleClickButton }>Click</button>

      <br />

      <input type="text" onChange={ handleChangeInput }/>

    </div>
  )
}
export default Events