import React, { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <main className="app">
      <div className="card">
        <span className="eyebrow">Vite + React</span>
        <h1>Hello, React!</h1>
        <p>Your React project is ready. Edit <code>src/App.jsx</code> to get started.</p>
        <div className="counter">
          <button onClick={() => setCount((value) => value - 1)} aria-label="Decrease count">−</button>
          <strong>{count}</strong>
          <button onClick={() => setCount((value) => value + 1)} aria-label="Increase count">+</button>
        </div>
        <p className="hint">Try clicking the buttons to update the counter.</p>
      </div>
    </main>
  );
}
