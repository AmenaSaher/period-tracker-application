import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div style={{ padding: "2rem" }}>
        <h1>Period Tracker</h1>
        <label>
          Period start date: <input type="date"/>
        </label>
        <br /><br />

      <button>Save</button>
      </div>
      
    </>
  )
}

export default App
