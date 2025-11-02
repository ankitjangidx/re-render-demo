import React from 'react'
import LocalStateDemo from './components/LocalStateDemo'
import ContextDemo from './components/ContextDemo'
import HookDemo from './components/HookDemo'
import ZustandDemo from './components/ZustandDemo'

function App() {
  return (
    <div style={{ fontFamily: 'sans-serif', padding: 16, lineHeight: 1.4 }}>
      <h1>React Re-rendering Patterns</h1>
      <p>Use the buttons below in each section and watch your browser console to see which components re-render.</p>
      <LocalStateDemo />
      <ContextDemo />
      <HookDemo />
      <ZustandDemo />
    </div>
  )
}

export default App