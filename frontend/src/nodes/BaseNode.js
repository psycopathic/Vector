import { Handle } from 'reactflow';

export const BaseNode = ({ id, label, icon, color, handles = [], extraHandles = [], badge, children }) => {
  const handleStyle = (h) => ({
    width: '10px',
    height: '10px',
    background: color || '#3b82f6',
    border: '2px solid #fff',
    boxShadow: '0 0 0 1px #e2e8f0',
    ...h.style,
  });

  return (
    <div style={{
      minWidth: 200,
      border: '1px solid #e2e8f0',
      borderRadius: '12px',
      backgroundColor: '#fff',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
      overflow: 'hidden',
      transition: 'box-shadow 0.2s ease'
    }}>
      <div style={{
        backgroundColor: color || '#3b82f6',
        color: '#fff',
        padding: '10px 14px',
        fontSize: '13px',
        fontWeight: 600,
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        letterSpacing: '0.01em',
        userSelect: 'none'
      }}>
        {icon && <span style={{ fontSize: '16px' }}>{icon}</span>}
        <span>{label}</span>
        {badge && <span style={{ marginLeft: 'auto' }}>{badge}</span>}
      </div>
      <div style={{ padding: '12px 14px' }}>
        {children}
      </div>
      {handles.map((h, i) => (
        <Handle
          key={`${id}-${h.id || i}`}
          type={h.type}
          position={h.position}
          id={`${id}-${h.id}`}
          style={handleStyle(h)}
          title={h.label || h.id}
        />
      ))}
      {extraHandles.map((h, i) => (
        <Handle
          key={`${id}-${h.id || i}`}
          type={h.type}
          position={h.position}
          id={`${id}-${h.id}`}
          style={handleStyle(h)}
          title={h.label || h.id}
        />
      ))}
    </div>
  );
};
