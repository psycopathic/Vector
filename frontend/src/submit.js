import { useStore } from './store';

export const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

  const handleSubmit = async () => {
    if (nodes.length === 0) {
      alert(
        '⚠️  No Pipeline Found\n\n' +
        'Please add at least one node to the canvas before submitting.'
      );
      return;
    }

    try {
      const response = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!response.ok) {
        throw new Error(`Server returned status ${response.status}`);
      }

      const result = await response.json();
      alert(
        '✅  Pipeline Submitted Successfully!\n' +
        '────────────────────────────────────\n\n' +
        `📦  Number of Nodes:  ${result.num_nodes}\n` +
        `🔗  Number of Edges:  ${result.num_edges}\n` +
        `🔁  Is DAG:           ${result.is_dag ? 'Yes (no loops)' : 'No (contains cycles)'}\n\n` +
        '────────────────────────────────────'
      );
    } catch (error) {
      alert(
        '❌  Submission Failed\n\n' +
        `Error: ${error.message}\n\n` +
        'Make sure the backend server is running on http://localhost:8000'
      );
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '14px 24px',
        background: '#fff',
        borderTop: '1px solid #e2e8f0',
        boxShadow: '0 -2px 8px rgba(0, 0, 0, 0.04)',
      }}
    >
      <button
        onClick={handleSubmit}
        type="button"
        style={{
          background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
          color: '#fff',
          border: 'none',
          padding: '10px 36px',
          borderRadius: '8px',
          fontSize: '14px',
          fontWeight: 600,
          cursor: 'pointer',
          boxShadow: '0 2px 6px rgba(59, 130, 246, 0.3)',
          letterSpacing: '0.02em',
          transition: 'all 0.2s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-1px)';
          e.currentTarget.style.boxShadow =
            '0 4px 12px rgba(59, 130, 246, 0.45)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow =
            '0 2px 6px rgba(59, 130, 246, 0.3)';
        }}
      >
        Submit Pipeline
      </button>
    </div>
  );
};
