import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const TimerNode = ({ id, data }) => {
  const [delay, setDelay] = useState(data?.delay || 5);

  const handles = [
    { type: 'target', position: Position.Left, id: 'input' },
    { type: 'source', position: Position.Right, id: 'output' },
  ];

  return (
    <BaseNode id={id} label="Timer" icon="⏱️" color="#ec4899" handles={handles}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <label style={{ fontSize: '12px', fontWeight: 500, color: '#64748b' }}>
          Delay (seconds)
          <input
            type="number"
            value={delay}
            min={0}
            onChange={(e) => setDelay(Number(e.target.value))}
            className="node-input"
          />
        </label>
      </div>
    </BaseNode>
  );
};
