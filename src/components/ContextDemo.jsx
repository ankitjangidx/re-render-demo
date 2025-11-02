import React, { createContext, useContext, useMemo, useState, memo } from 'react';

const CounterContext = createContext(null);

function CounterProvider({ children }) {
  const [count, setCount] = useState(0);
  const value = useMemo(() => ({ count, setCount }), [count]);
  console.log('[ContextDemo] Provider rendered');
  return (
    <CounterContext.Provider value={value}>{children}</CounterContext.Provider>
  );
}

const ConsumerPanel = memo(function ConsumerPanel({ label }) {
  const { count, setCount } = useContext(CounterContext);
  console.log(`[ContextDemo] Consumer ${label} rendered`);
  return (
    <div style={{ padding: 8, border: '1px solid #eee', borderRadius: 6 }}>
      <strong>{label} sees count:</strong> {count}
      <div style={{ marginTop: 8 }}>
        <button onClick={() => setCount((v) => v + 1)}>Increment</button>
      </div>
    </div>
  );
});

export default function ContextDemo() {
  return (
    <section style={{ border: '1px solid #ddd', padding: 12, borderRadius: 8, marginBottom: 16 }}>
      <h3>React Context: shared value causes all consumers to re-render</h3>
      <p>When the context value changes, all consuming components re-render, even if they don't directly change props.</p>
      <CounterProvider>
        <div style={{ display: 'flex', gap: 16 }}>
          <ConsumerPanel label="A" />
          <ConsumerPanel label="B" />
        </div>
      </CounterProvider>
    </section>
  );
}
