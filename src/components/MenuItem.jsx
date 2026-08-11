function MenuItem( props ) {
  console.log(props)
  // props is an object that receives multiple values from the component invocation
  return (
    <div className="food-card">
      <h4>{props.foodName}</h4>
      <p>price: {props.price} euros</p>
      <button>Order</button>
    </div>
  );
}
export default MenuItem;



function sumTwoNumbers( number1, number2 ) {

}

sumTwoNumbers(10, 12)
