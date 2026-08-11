// rfce or rfc

function Header() {

  const today = new Date()
  console.log(today)
  // const someString = { name:"bob", address: "barcelona"}
  
  return (
    <header>
        <h2>Menu for Today: {today.toLocaleDateString(undefined, {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        })}</h2>
        <h3>The best in Venezuela Cuisine</h3>
      </header>
  )
}
export default Header