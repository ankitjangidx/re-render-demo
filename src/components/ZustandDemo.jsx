import React, { memo } from 'react';
import { useZustandCounter } from '../store/useZustandCounter';

const PanelA = memo(function PanelA() {
  const countA = useZustandCounter((s) => s.countA);
  const incA = useZustandCounter((s) => s.incA);
  console.log('[ZustandDemo] PanelA rendered');
  return (
    <div style={{ padding: 8, border: '1px solid #eee', borderRadius: 6 }}>
      <strong>A (selector countA):</strong> {countA}
      <div style={{ marginTop: 8 }}>
        <button onClick={incA}>Increment A</button>
      </div>
    </div>
  );
});

const PanelB = memo(function PanelB() {
  const countB = useZustandCounter((s) => s.countB);
  const incB = useZustandCounter((s) => s.incB);
  console.log('[ZustandDemo] PanelB rendered');
  return (
    <div style={{ padding: 8, border: '1px solid #eee', borderRadius: 6 }}>
      <strong>B (selector countB):</strong> {countB}
      <div style={{ marginTop: 8 }}>
        <button onClick={incB}>Increment B</button>
      </div>
    </div>
  );
});

const Reset = memo(function Reset() {
  const reset = useZustandCounter((s) => s.reset);
  console.log('[ZustandDemo] Reset rendered');
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end' }}>
      <button onClick={reset}>Reset A & B</button>
    </div>
  );
});

export default function ZustandDemo() {
  console.log('[ZustandDemo] parent rendered');
  return (
    <section style={{ border: '1px solid #ddd', padding: 12, borderRadius: 8, marginBottom: 16 }}>
      <h3>Zustand (global store): selectors limit re-renders to subscribed slices</h3>
      <p>Incrementing A re-renders only PanelA; B remains untouched, and vice-versa.</p>
      <div style={{ display: 'flex', gap: 16 }}>
        <PanelA />
        <PanelB />
        <Reset />
      </div>
    </section>
  );
}
