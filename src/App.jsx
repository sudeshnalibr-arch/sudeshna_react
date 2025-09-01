import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ColorPicker from './hooks/useState/colorPicker'
import CountryCapital from './hooks/useState/countryCapital'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <CountryCapital/>
    </>
  )
}

export default App
