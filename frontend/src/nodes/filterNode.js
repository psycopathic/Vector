import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const FilterNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || '');

  const handles = [
    { type: 'target', position: Position.Left, id: 'input' },
    { type: 'source', position: Position.Right, id: 'passed', style: { top: '33%' } },
    { type: 'source', position: Position.Right, id: 'failed', style: { top: '66%' } },
  ];

  return (
    <BaseNode id={id} label="Filter" icon="🔍" color="#06b6d4" handles={handles}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <label style={{ fontSize: '12px', fontWeight: 500, color: '#64748b' }}>
          Condition
          <input
            type="text"
            value={condition}
            placeholder="e.g. value > 10"
            onChange={(e) => setCondition(e.target.value)}
            className="node-input"
          />
        </label>
      </div>
    </BaseNode>
  );
};
