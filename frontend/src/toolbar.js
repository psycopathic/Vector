import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {
  return (
    <div
      style={{
        padding: '14px 24px',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: '0 2px 12px rgba(0,0,0,0.2)',
        zIndex: 10,
        position: 'relative',
      }}
    >
      <div
        style={{
          color: '#f1f5f9',
          fontSize: '18px',
          fontWeight: 700,
          letterSpacing: '0.03em',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
        }}
      >
        <span
          style={{
            display: 'inline-block',
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
          }}
        />
        Pipeline Builder
      </div>
      <div
        style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}
      >
        <DraggableNode type="customInput" label="Input" color="#3b82f6" />
        <DraggableNode type="llm" label="LLM" color="#f59e0b" />
        <DraggableNode type="customOutput" label="Output" color="#10b981" />
        <DraggableNode type="text" label="Text" color="#8b5cf6" />
        <DraggableNode type="timer" label="Timer" color="#ec4899" />
        <DraggableNode type="filter" label="Filter" color="#06b6d4" />
        <DraggableNode type="merge" label="Merge" color="#f97316" />
        <DraggableNode type="api" label="API" color="#ef4444" />
        <DraggableNode type="log" label="Log" color="#6366f1" />
      </div>
    </div>
  );
};
