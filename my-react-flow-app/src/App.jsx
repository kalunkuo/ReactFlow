import { useState, useCallback } from 'react';
import { ReactFlow, applyNodeChanges, applyEdgeChanges, addEdge, Background, Controls } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
 
const initialNodes = [
  { id: 'n1', position: { x: 0, y: 0 }, data: { label: 'Node 1' } },
  { id: 'n2', position: { x: -100, y: 100 }, data: { label: 'Node 2' } },
  { id: 'n3', position: { x: 0, y: 100 }, data: { label: 'Node 3' } },
  { id: 'n4', position: { x: 100, y: 100 }, data: { label: 'Node 4' } },
];
const initialEdges = [{ id: 'n1-n2', source: 'n1', target: 'n2' }];
const initialEdges_n1n3 = [{ id: 'n1-n3', source: 'n1', target: 'n3' }];
const initialEdges_n1n4 = [{ id: 'n1-n4', source: 'n1', target: 'n4' }];

export default function App() {
  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState([...initialEdges, ...initialEdges_n1n3, ...initialEdges_n1n4]);

  const onNodesChange = useCallback(
    (changes) => setNodes((nodesSnapshot) => applyNodeChanges(changes, nodesSnapshot)),
    [],
  );
  const onEdgesChange = useCallback(
    (changes) => setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot)),
    [],
  );
  const onConnect = useCallback(
    (params) => setEdges((edgesSnapshot) => addEdge(params, edgesSnapshot)),
    [],
  );
 
  return (
      <div style={{ height: '100vw', width: '100vh' }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          fitView>
          <Background />
          <Controls />
        </ReactFlow>
      </div>
  );
}