import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
          <h1>Searching app</h1>
          <div className="row">          
          <input type="text" placeholder="input query" />
          <button>🔍</button>
          </div>

      </section>
    </>
  )
}

export default App
