function Container(props) {
  console.log(props)
  return (
    <div style={{backgroundColor: props.color}}>
      
      {props.children}
      <p>{props.color}</p>

    </div>
  )
}
export default Container