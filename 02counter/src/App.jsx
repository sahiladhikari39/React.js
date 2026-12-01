import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0);

  const increase = () =>{
    setCount(count+1)
  }

  // const increase = () =>{
  //   setCount(count+1)
  //   setCount(count+1)
  //   setCount(count+1)
  //   setCount(count+1)
  // }    //--------------------------what this will do is nothing the update still happens once as react updates in batches and each one will look at usestate for same value


  // const increase = () =>{
  //   setCount(count => count+1)   //this finds prev value and updates the thing is => this does everything for finding prev value
  //   setCount(count => count+1)
  //   setCount(count => count+1)
  //   setCount(count => count+1)
  // }    //--------------------------what this will do is nothing the update still happens once as react updates in batches and each one will look at usestate for same value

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
