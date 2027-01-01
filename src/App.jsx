import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Card from './component/Card'

function App() {
  const [count, setCount] = useState(0)
 
  return (
    <>
      <Card username="Vishal Chandra" BtnText="Click me!!"/>
      <Card username="Babla" BtnText="visit me!!"/>
    </>
  )
}

export default App
