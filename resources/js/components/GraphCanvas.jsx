import React, { useCallback, useMemo, useState, useEffect } from 'react';
import ReactFlow, {
    MiniMap,
    Controls,
    Background,
    useNodesState,
    useEdgesState,
    MarkerType,
    Handle,
    Position
} from 'reactflow';
import 'reactflow/dist/style.css';
import { Box, Typography, Button } from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import { toPng } from 'html-to-image';

// Custom Nodes styling
const getNodeColor = (type) => {
    switch (type) {
        case 'user': return '#f59e0b'; // orange
        case 'role': return '#3b82f6'; // blue
        case 'permission': return '#10b981'; // green
        default: return '#9ca3af'; // gray
    }
};

const CustomNode = ({ data, selected }) => {
    const color = getNodeColor(data.type);
    return (
        <div style={{
            padding: '10px 15px',
            borderRadius: '8px',
            background: '#fff',
            border: `2px solid ${color}`,
            boxShadow: selected ? `0 0 0 4px ${color}33` : '0 4px 6px -1px rgb(0 0 0 / 0.1)',
            minWidth: '150px',
            textAlign: 'center'
        }}>
            <Handle type="target" position={Position.Top} style={{ background: '#555' }} />
            <Typography variant="caption" sx={{ color: '#6b7280', textTransform: 'uppercase', fontWeight: 'bold' }}>
                {data.type}
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: '600', mt: 0.5, color: '#1f2937' }}>
                {data.label}
            </Typography>
            <Handle type="source" position={Position.Bottom} style={{ background: '#555' }} />
        </div>
    );
};

const nodeTypes = {
    customNode: CustomNode,
};

// Separates graph into two independent groups: Users->Roles and Roles->Permissions
const getLayoutedElements = (originalNodes, originalEdges, filters) => {
    const nodes = [];
    const edges = [];
    
    const users = originalNodes.filter(n => n.data.type === 'user');
    const roles = originalNodes.filter(n => n.data.type === 'role');
    const permissions = originalNodes.filter(n => n.data.type === 'permission');

    const yStart = 50;
    const ySpacing = 100;
    const group1X = 50;
    const group2X = 850; // Add enough spacing between groups
    const colSpacing = 350;

    // Default filters if missing to prevent undefined issues
    const f = { users: true, roles: true, permissions: true, ...(filters || {}) };

    // --- GROUP 1: Users & Roles ---
    // Users
    if (f.users) {
        users.forEach((n, i) => {
            nodes.push({ ...n, position: { x: group1X, y: yStart + (i * ySpacing) } });
        });
    }
    // Roles (User Side)
    if (f.roles) {
        roles.forEach((n, i) => {
            nodes.push({ 
                ...n, 
                id: `${n.id}_user`, // Duplicate ID
                position: { x: group1X + colSpacing, y: yStart + (i * ySpacing) } 
            });
        });
    }

    // --- GROUP 2: Roles & Permissions ---
    // Roles (Permission Side)
    if (f.roles) {
        roles.forEach((n, i) => {
            nodes.push({ 
                ...n, 
                id: `${n.id}_perm`, // Duplicate ID
                position: { x: group2X, y: yStart + (i * ySpacing) } 
            });
        });
    }
    // Permissions
    if (f.permissions) {
        permissions.forEach((n, i) => {
            nodes.push({ ...n, position: { x: group2X + colSpacing, y: yStart + (i * ySpacing) } });
        });
    }

    // --- Remap Edges ---
    originalEdges.forEach(e => {
        const sourceNode = originalNodes.find(n => n.id === e.source);
        const targetNode = originalNodes.find(n => n.id === e.target);
        
        if (!sourceNode || !targetNode) return;

        if (sourceNode.data.type === 'user' && targetNode.data.type === 'role') {
            if (f.users && f.roles) {
                edges.push({ ...e, target: `${e.target}_user` });
            }
        } else if (sourceNode.data.type === 'role' && targetNode.data.type === 'permission') {
            if (f.roles && f.permissions) {
                edges.push({ ...e, source: `${e.source}_perm` });
            }
        } else {
            edges.push(e);
        }
    });

    return { nodes, edges };
};

const GraphCanvas = ({ nodes: initialNodes, edges: initialEdges, filters, onNodeClick }) => {
    const [nodes, setNodes, onNodesChange] = useNodesState([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);

    useEffect(() => {
        const { nodes: layoutedNodes, edges: layoutedEdges } = getLayoutedElements(initialNodes, initialEdges, filters);
        setNodes(layoutedNodes);
        
        // Add markers to edges
        const stylizedEdges = layoutedEdges.map(e => ({
            ...e,
            markerEnd: { type: MarkerType.ArrowClosed, color: '#94a3b8' },
            style: { stroke: '#94a3b8', strokeWidth: 2 }
        }));
        setEdges(stylizedEdges);
    }, [initialNodes, initialEdges, filters, setNodes, setEdges]);

    const handleDownload = () => {
        const flowEl = document.querySelector('.react-flow');
        if (flowEl) {
            toPng(flowEl, { backgroundColor: '#f3f4f6' })
                .then(dataUrl => {
                    const link = document.createElement('a');
                    link.download = 'role-permission-graph.png';
                    link.href = dataUrl;
                    link.click();
                });
        }
    };

    return (
        <Box sx={{ width: '100%', height: '100%' }}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onNodeClick={(e, node) => onNodeClick(node)}
                nodeTypes={nodeTypes}
                fitView
            >
                <Background color="#ccc" gap={16} />
                <Controls />
                <MiniMap nodeStrokeColor={(n) => getNodeColor(n.data.type)} nodeColor={(n) => '#fff'} />
            </ReactFlow>
            <Button
                variant="contained"
                startIcon={<DownloadIcon />}
                onClick={handleDownload}
                sx={{ position: 'absolute', top: 20, right: 20, zIndex: 10 }}
                color="primary"
            >
                Export PNG
            </Button>
        </Box>
    );
};

export default GraphCanvas;
