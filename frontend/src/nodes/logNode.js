import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const LogNode = ({ id, data }) => {
  const [logLevel, setLogLevel] = useState(data?.logLevel || 'Info');

  const handles = [
    { type: 'target', position: Position.Left, id: 'input' },
  ];

  return (
    <BaseNode id={id} label="Log" icon="📋" color="#6366f1" handles={handles}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <label style={{ fontSize: '12px', fontWeight: 500, color: '#64748b' }}>
          Log Level
          <select value={logLevel} onChange={(e) => setLogLevel(e.target.value)} className="node-select">
            <option value="Info">Info</option>
            <option value="Warning">Warning</option>
            <option value="Error">Error</option>
            <option value="Debug">Debug</option>
          </select>
        </label>
        <div style={{ fontSize: '11px', color: '#94a3b8' }}>
          Prints received data to the console.
        </div>
      </div>
    </BaseNode>
  );
};
