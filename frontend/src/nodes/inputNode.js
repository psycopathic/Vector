import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data.inputType || 'Text');

  const handles = [
    { type: 'source', position: Position.Right, id: 'value' },
  ];

  return (
    <BaseNode id={id} label="Input" icon="📥" color="#3b82f6" handles={handles}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <label style={{ fontSize: '12px', fontWeight: 500, color: '#64748b' }}>
          Name
          <input
            type="text"
            value={currName}
            onChange={(e) => setCurrName(e.target.value)}
            className="node-input"
          />
        </label>
        <label style={{ fontSize: '12px', fontWeight: 500, color: '#64748b' }}>
          Type
          <select value={inputType} onChange={(e) => setInputType(e.target.value)} className="node-select">
            <option value="Text">Text</option>
            <option value="File">File</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};
