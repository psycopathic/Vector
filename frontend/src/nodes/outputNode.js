import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data.outputType || 'Text');

  const handles = [
    { type: 'target', position: Position.Left, id: 'value' },
  ];

  return (
    <BaseNode id={id} label="Output" icon="📤" color="#10b981" handles={handles}>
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
          <select value={outputType} onChange={(e) => setOutputType(e.target.value)} className="node-select">
            <option value="Text">Text</option>
            <option value="Image">Image</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};
