import React, { memo } from 'react';
import useCounter from '../hooks/useCounter';

const Panel = memo(function Panel({ label }) {
  const { count, inc, dec, reset } = useCounter(0);
  console.log(`[HookDemo] ${label} rendered`);
  return (
    <div style={{ padding: 8, border: '1px solid #eee', borderRadius: 6 }}>
      <strong>{label} local count:</strong> {count}
      <div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
        <button onClick={inc}>+1</button>
        <button onClick={dec}>-1</button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
});

export default function HookDemo() {
  console.log('[HookDemo] parent rendered');
  return (
    <section style={{ border: '1px solid #ddd', padding: 12, borderRadius: 8, marginBottom: 16 }}>
      <h3>Custom Hook: isolated state per hook usage</h3>
      <p>Each usage of the custom hook has its own independent state. Updating one does not re-render the other.</p>
      <div style={{ display: 'flex', gap: 16 }}>
        <Panel label="Hook A" />
        <Panel label="Hook B" />
      </div>
    </section>
  );
}
