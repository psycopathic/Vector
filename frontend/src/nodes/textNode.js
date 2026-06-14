import { useState, useRef, useEffect } from 'react';
import { Position, useUpdateNodeInternals } from 'reactflow';
import { BaseNode } from './BaseNode';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const textareaRef = useRef(null);
  const updateNodeInternals = useUpdateNodeInternals();

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [currText]);

  useEffect(() => {
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const unique = [];
    const seen = new Set();
    let match;
    while ((match = regex.exec(currText)) !== null) {
      const varName = match[1];
      if (!seen.has(varName)) {
        seen.add(varName);
        unique.push(varName);
      }
    }
    setVariables(unique);
    updateNodeInternals(id);
  }, [currText, id, updateNodeInternals]);

  const color = '#8b5cf6';

  const handles = [
    { type: 'source', position: Position.Right, id: 'output' },
  ];

  const extraHandles = variables.map((varName, i) => ({
    type: 'target',
    position: Position.Left,
    id: varName,
    label: varName,
    style: { top: `${((i + 1) / (variables.length + 1)) * 100}%` },
  }));

  const badge = variables.length > 0 ? (
    <span style={{
      fontSize: '10px',
      background: 'rgba(255,255,255,0.2)',
      padding: '2px 6px',
      borderRadius: '4px'
    }}>
      {variables.length} var{variables.length !== 1 ? 's' : ''}
    </span>
  ) : null;

  return (
    <BaseNode id={id} label="Text" icon="📝" color={color} handles={handles} extraHandles={extraHandles} badge={badge}>
      <textarea
        ref={textareaRef}
        value={currText}
        onChange={(e) => setCurrText(e.target.value)}
        className="nodrag"
        style={{
          width: '100%',
          border: '1px solid #e2e8f0',
          borderRadius: '6px',
          padding: '8px 10px',
          fontSize: '12px',
          fontFamily: 'monospace',
          resize: 'none',
          overflow: 'hidden',
          minHeight: '40px',
          boxSizing: 'border-box',
          outline: 'none',
          lineHeight: '1.5',
          backgroundColor: '#fafafa',
          color: '#1e293b',
          transition: 'border-color 0.2s ease'
        }}
        onFocus={(e) => { e.target.style.borderColor = color; }}
        onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; }}
      />
    </BaseNode>
  );
};
