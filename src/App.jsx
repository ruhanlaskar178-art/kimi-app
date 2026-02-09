import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background text-foreground">
      <h1 className="text-4xl font-bold mb-4">Predictive Capacity Planning Engine</h1>
      <p className="mb-4 text-muted-foreground">
        App converted to JavaScript.
      </p>
      <div className="card border p-6 rounded-lg shadow-sm">
        <button
          className="bg-primary text-primary-foreground px-4 py-2 rounded hover:opacity-90 transition-opacity"
          onClick={() => setCount((count) => count + 1)}
        >
          count is {count}
        </button>
      </div>
    </div>
  )
}

export default App
