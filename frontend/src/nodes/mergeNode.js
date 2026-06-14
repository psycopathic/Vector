import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const MergeNode = ({ id, data }) => {
  const handles = [
    { type: 'target', position: Position.Left, id: 'input1', style: { top: '33%' } },
    { type: 'target', position: Position.Left, id: 'input2', style: { top: '66%' } },
    { type: 'source', position: Position.Right, id: 'merged' },
  ];

  return (
    <BaseNode id={id} label="Merge" icon="🔗" color="#f97316" handles={handles}>
      <div style={{ fontSize: '12px', color: '#64748b' }}>
        Combines two inputs into a single output stream.
      </div>
    </BaseNode>
  );
};
