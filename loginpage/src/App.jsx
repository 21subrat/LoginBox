import { useState } from 'react'
import LoginBox from './LoginBox'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <LoginBox />
    </>
  )
}

export default App
