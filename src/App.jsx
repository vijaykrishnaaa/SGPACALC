import { useState } from 'react'
import SGPA from './components/SGPA'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <SGPA />
    </>
  )
}

export default App
