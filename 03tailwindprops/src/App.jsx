import { useState } from 'react'
import Card from './components/card'

function App() {

  return (
    <>
    <h1 className='bg-green-400 text-black p-4 rounded-xl'>Tailwind test</h1>
    <Card title="Card-1" />
    <Card  title="Card-2" />
    </>
  )
}

export default App
