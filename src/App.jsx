import { useState } from "react"

function App() {
    const [count, setCount] = useState(0)
    return (
        <main className="app">
            <h1>React + Webpack</h1>
            <h2>This is app.jsx</h2>
            <p className="count">{count}</p>
            <button onClick={() => setCount(prev => prev + 1)}>Increase Count</button>
            <button onClick={() => setCount(prev => prev - 1)}>Decrease Count</button>
        </main>
    )
}

export default App