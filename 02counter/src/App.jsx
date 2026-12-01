import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0);

  const increase = () =>{
    setCount(count+1)
  }

  const decrease = () =>{
    setCount(count-1)
  }

  return (
    <>
      <h1>Counter</h1>
      <h2>Counter value: {count}</h2> 
      <button onClick={increase}>Increase</button>
      <button onClick={decrease}>Decrease</button>
    </>
  )
}

export default App
