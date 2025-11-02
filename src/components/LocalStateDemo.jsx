import React, { useState, memo } from 'react';

const RenderCount = memo(function RenderCount({ label }) {
  console.log(`[LocalStateDemo] ${label} rendered`);
  return (
    <span style={{ fontSize: 12, color: '#888', marginLeft: 8 }}>
      (rendered)
    </span>
  );
});

export default function LocalStateDemo() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);

  console.log('[LocalStateDemo] parent rendered');

  return (
    <section style={{ border: '1px solid #ddd', padding: 12, borderRadius: 8, marginBottom: 16 }}>
      <h3>Local State: useState per component</h3>
      <p>Each state lives inside its own component. Updating A will not re-render B and vice-versa.</p>
      <div style={{ display: 'flex', gap: 16 }}>
        <div style={{ padding: 8, border: '1px solid #eee', borderRadius: 6 }}>
          <strong>A:</strong> {a} <RenderCount label="A" />
          <div style={{ marginTop: 8 }}>
            <button onClick={() => setA((v) => v + 1)}>Increment A</button>
          </div>
        </div>
        <div style={{ padding: 8, border: '1px solid #eee', borderRadius: 6 }}>
          <strong>B:</strong> {b} <RenderCount label="B" />
          <div style={{ marginTop: 8 }}>
            <button onClick={() => setB((v) => v + 1)}>Increment B</button>
          </div>
        </div>
      </div>
    </section>
  );
}
