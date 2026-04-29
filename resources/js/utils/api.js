// Use the injected API prefix from window.VisualizerConfig, fallback to default
const getBaseUrl = () => {
    return window.VisualizerConfig?.apiPrefix || '/role-permission-visualizer';
};

export const fetchGraphData = async () => {
    try {
        const response = await fetch(`${getBaseUrl()}/api/graph-data`);
        if (!response.ok) throw new Error('Network response was not ok');
        return await response.json();
    } catch (error) {
        console.error("Error fetching graph data:", error);
        return { nodes: [], edges: [] };
    }
};

export const fetchConflicts = async () => {
    try {
        const response = await fetch(`${getBaseUrl()}/api/conflicts`);
        if (!response.ok) throw new Error('Network response was not ok');
        return await response.json();
    } catch (error) {
        console.error("Error fetching conflicts:", error);
        return { redundant_permissions: [], direct_and_role_permissions: [] };
    }
};
