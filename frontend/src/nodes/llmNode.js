import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  const handles = [
    { type: 'target', position: Position.Left, id: 'system', style: { top: '33%' } },
    { type: 'target', position: Position.Left, id: 'prompt', style: { top: '66%' } },
    { type: 'source', position: Position.Right, id: 'response' },
  ];

  return (
    <BaseNode id={id} label="LLM" icon="🤖" color="#f59e0b" handles={handles}>
      <div style={{ fontSize: '12px', color: '#64748b' }}>
        This node calls a Large Language Model.
      </div>
    </BaseNode>
  );
};
