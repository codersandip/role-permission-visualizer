import React, { useState, useEffect, useCallback } from 'react';
import { Box, CircularProgress, Typography, Drawer } from '@mui/material';
import GraphCanvas from './components/GraphCanvas';
import Sidebar from './components/Sidebar';
import Inspector from './components/Inspector';
import { fetchGraphData, fetchConflicts } from './utils/api';

const App = () => {
    const [graphData, setGraphData] = useState({ nodes: [], edges: [] });
    const [conflicts, setConflicts] = useState({ redundant_permissions: [], direct_and_role_permissions: [] });
    const [loading, setLoading] = useState(true);
    const [selectedNode, setSelectedNode] = useState(null);
    const [filters, setFilters] = useState({ users: true, roles: true, permissions: true });

    useEffect(() => {
        const loadInitialData = async () => {
            try {
                setLoading(true);
                const [graphRes, conflictRes] = await Promise.all([
                    fetchGraphData(),
                    fetchConflicts()
                ]);
                setGraphData(graphRes);
                setConflicts(conflictRes);
            } catch (error) {
                console.error("Failed to load generic data", error);
            } finally {
                setLoading(false);
            }
        };
        loadInitialData();
    }, []);

    const handleNodeClick = useCallback((nodeData) => {
        setSelectedNode(nodeData);
    }, []);

    const handleFilterChange = (filterName) => {
        setFilters(prev => ({ ...prev, [filterName]: !prev[filterName] }));
    };

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" height="100vh">
                <CircularProgress />
                <Typography ml={2}>Loading Graph Data...</Typography>
            </Box>
        );
    }

    return (
        <Box sx={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
            <Sidebar filters={filters} onFilterChange={handleFilterChange} conflicts={conflicts} />
            <Box sx={{ flexGrow: 1, position: 'relative' }}>
                <GraphCanvas 
                    nodes={graphData.nodes} 
                    edges={graphData.edges} 
                    filters={filters}
                    onNodeClick={handleNodeClick}
                />
            </Box>
            <Drawer
                anchor="right"
                open={Boolean(selectedNode)}
                onClose={() => setSelectedNode(null)}
                variant="persistent"
                sx={{
                    width: selectedNode ? 320 : 0,
                    flexShrink: 0,
                    '& .MuiDrawer-paper': { width: 320, boxSizing: 'border-box' },
                }}
            >
                {selectedNode && (
                    <Inspector node={selectedNode} onClose={() => setSelectedNode(null)} conflicts={conflicts} />
                )}
            </Drawer>
        </Box>
    );
};

export default App;
