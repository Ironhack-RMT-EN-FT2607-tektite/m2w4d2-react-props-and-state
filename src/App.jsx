import Container from "./components/Container"
import Counter from "./components/Counter"
import Events from "./components/Events"
import Menu from "./components/Menu"

import ReactPlayer from 'react-player'

function App() {

  return (
    <>
      <h1>Props and State</h1>

      {/* <Menu /> */}

      {/* <Container color="yellow">
        Something
      </Container>

      <Container color="purple">
        <h2>Something else</h2>
      </Container>

      <Container color="orange">
        <div>
          <label htmlFor="">some label</label>
          <input type="text" />
        </div>
      </Container>

      <Container color="blue">
        <Menu />
      </Container> */}

      {/* <ReactPlayer src='https://youtu.be/dQw4w9WgXcQ' volume={0.1} controls={true} width={"500px"}/> */}

      {/* <Events /> */}

      <Counter />

    </>
  )
}

export default App
