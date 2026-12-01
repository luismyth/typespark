import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <div className="card bg-base-200 shadow-xl w-full max-w-sm">
        <div className="card-body items-center text-center gap-6">

          <div className="flex gap-4">
            <a href="https://vite.dev" target="_blank" rel="noreferrer">
              <img src={viteLogo} className="h-16 hover:drop-shadow-lg transition-all" alt="Vite logo" />
            </a>
            <a href="https://react.dev" target="_blank" rel="noreferrer">
              <img src={reactLogo} className="h-16 hover:drop-shadow-lg transition-all" alt="React logo" />
            </a>
          </div>
          <h1>Hello App</h1>
          <h2>Vite + React + DaisyUI</h2>
          <p className="text-xl font-medium">...wrapped with Typespark</p>

          <div className="flex items-center gap-3">
            <button className="btn btn-primary" onClick={() => setCount(c => c - 1)} aria-label="Decrease count">−</button>
            <span className="badge badge-outline badge-lg text-lg w-16 justify-center">{count}</span>
            <button className="btn btn-primary" onClick={() => setCount(c => c + 1)} aria-label="Increase count">+</button>
          </div>

          <p className="text-base-content/60 text-sm">
            Edit <code className="kbd kbd-sm">src/App.tsx</code> and save to test HMR
          </p>

        </div>
      </div>
    </main>
  )
}

export default App
