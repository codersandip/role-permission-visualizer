import React from 'react';
import { Box, Typography, IconButton, Divider, Chip, List, ListItem, ListItemText, Alert } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

const Inspector = ({ node, onClose, conflicts }) => {
    if (!node) return null;

    const { type, label, details, guard } = node.data;
    
    // Find if this node is involved in any conflicts
    const nodeConflicts = [];
    if (type === 'user') {
        conflicts.redundant_permissions.forEach(c => { if(c.user_id === details.id) nodeConflicts.push(c); });
        conflicts.direct_and_role_permissions.forEach(c => { if(c.user_id === details.id) nodeConflicts.push(c); });
    } else if (type === 'role') {
        conflicts.redundant_permissions.forEach(c => { if(c.roles.includes(details.name)) nodeConflicts.push(c); });
        conflicts.direct_and_role_permissions.forEach(c => { if(c.role_name === details.name) nodeConflicts.push(c); });
    }

    return (
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ p: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', bgcolor: 'primary.main', color: 'white' }}>
                <Typography variant="h6" sx={{ fontWeight: 600, textTransform: 'capitalize' }}>
                    {type} Details
                </Typography>
                <IconButton onClick={onClose} sx={{ color: 'white' }} size="small">
                    <CloseIcon />
                </IconButton>
            </Box>

            <Box sx={{ p: 3, flexGrow: 1, overflowY: 'auto' }}>
                <Typography variant="h5" fontWeight="bold" gutterBottom>
                    {label}
                </Typography>
                
                {guard && (
                    <Chip label={`Guard: ${guard}`} size="small" sx={{ mb: 2 }} />
                )}

                <Typography variant="subtitle2" color="text.secondary" sx={{ mt: 2, mb: 1, textTransform: 'uppercase' }}>
                    Raw Data
                </Typography>
                <Box sx={{ bgcolor: '#f8fafc', p: 2, borderRadius: 1, fontSize: '0.85rem', overflowX: 'auto', fontFamily: 'monospace' }}>
                    <pre style={{ margin: 0 }}>
                        {JSON.stringify(details, null, 2)}
                    </pre>
                </Box>

                {nodeConflicts.length > 0 && (
                    <>
                        <Typography variant="subtitle2" color="error.main" sx={{ mt: 3, mb: 1, textTransform: 'uppercase' }}>
                            Related Conflicts
                        </Typography>
                        <List disablePadding>
                            {nodeConflicts.map((c, i) => (
                                <ListItem key={i} disablePadding sx={{ mb: 1 }}>
                                    <Alert severity={c.roles ? "warning" : "error"} sx={{ width: '100%', '& .MuiAlert-message': { fontSize: '0.8rem' } }}>
                                        {c.message}
                                    </Alert>
                                </ListItem>
                            ))}
                        </List>
                    </>
                )}
            </Box>
        </Box>
    );
};

export default Inspector;
