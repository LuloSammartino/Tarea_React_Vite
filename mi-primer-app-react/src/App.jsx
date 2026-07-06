import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [color, setColor] = useState('red')

  return (
    <h1 style={{ color}} onClick={() => setColor(color === 'red' ? 'blue' : 'red')}>
      Hola mundo desde React - P3
    </h1>
  )
}

export default App
