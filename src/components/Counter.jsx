import { useState } from "react"

function Counter() {

  // let counterValue = 0;
  const [ counterValue, setCounterValue ] = useState(0)
  const [ recordedValue, setRecordedValue ] = useState(null)

  const handleIncreaseCounter = () => {
    console.log("trying to increase the counter")
    // counterValue += 1
    //! WE SHOULD NEVER DIRECTLY MUTATE THE STATE
    setCounterValue(counterValue + 1)
    // these set functions do two things:
    //1. update the value of the state with the provided in the ()
    //2. cause a re-render of the component, using the new value.
    console.log(counterValue)
  }

  const handleDecreaseCounter = () => {

    if (counterValue <= 0) {
      return 
    }

    setCounterValue(counterValue - 1)
  }

  const handleRecordValue = () => {
    setRecordedValue( counterValue )
  }

  return (
    <div>
      
      <h2>Counter</h2>

      <h1>{counterValue}</h1>

      <button disabled={counterValue <= 0} onClick={ handleDecreaseCounter }>Decrease</button>
      <button onClick={ handleIncreaseCounter }>Increase</button>

      <br />
      <br />

      <button onClick={handleRecordValue}>Recording current value</button>
      <p>The recorded value is: {recordedValue}</p>

    </div>
  )
}
export default Counter