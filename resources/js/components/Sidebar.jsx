import React from 'react';
import { Box, Typography, Checkbox, FormControlLabel, FormGroup, Divider, Paper, List, ListItem, ListItemText, Alert } from '@mui/material';

const Sidebar = ({ filters, onFilterChange, conflicts }) => {
    return (
        <Paper elevation={3} sx={{ width: 300, display: 'flex', flexDirection: 'column', height: '100%', borderRadius: 0, zIndex: 5 }}>
            <Box p={3}>
                <Typography variant="h5" fontWeight="bold" color="primary.dark" gutterBottom>
                    RBAC Visualizer
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    View and manage your roles and permissions structure visually.
                </Typography>
            </Box>
            
            <Divider />

            <Box p={3}>
                <Typography variant="h6" gutterBottom fontWeight="600">Filters</Typography>
                <FormGroup>
                    <FormControlLabel 
                        control={<Checkbox checked={filters.users} onChange={() => onFilterChange('users')} sx={{color: '#f59e0b', '&.Mui-checked': { color: '#f59e0b' }}}/>} 
                        label={<Typography>Users</Typography>} 
                    />
                    <FormControlLabel 
                        control={<Checkbox checked={filters.roles} onChange={() => onFilterChange('roles')} sx={{color: '#3b82f6', '&.Mui-checked': { color: '#3b82f6' }}}/>} 
                        label={<Typography>Roles</Typography>} 
                    />
                    <FormControlLabel 
                        control={<Checkbox checked={filters.permissions} onChange={() => onFilterChange('permissions')} sx={{color: '#10b981', '&.Mui-checked': { color: '#10b981' }}}/>} 
                        label={<Typography>Permissions</Typography>} 
                    />
                </FormGroup>
            </Box>

            <Divider />

            <Box p={3} sx={{ flexGrow: 1, overflowY: 'auto' }}>
                <Typography variant="h6" gutterBottom fontWeight="600" color="error.main">Conflicts Detetcted</Typography>
                {conflicts.redundant_permissions.length === 0 && conflicts.direct_and_role_permissions.length === 0 ? (
                    <Alert severity="success">No conflicts found! Environment is healthy.</Alert>
                ) : (
                    <List disablePadding>
                        {conflicts.redundant_permissions.map((c, idx) => (
                            <ListItem key={`red_${idx}`} disablePadding sx={{ mb: 1 }}>
                                <Alert severity="warning" sx={{ width: '100%', '& .MuiAlert-message': { fontSize: '0.8rem' } }}>
                                    {c.message}
                                </Alert>
                            </ListItem>
                        ))}
                        {conflicts.direct_and_role_permissions.map((c, idx) => (
                            <ListItem key={`dir_${idx}`} disablePadding sx={{ mb: 1 }}>
                                <Alert severity="error" sx={{ width: '100%', '& .MuiAlert-message': { fontSize: '0.8rem' } }}>
                                    {c.message}
                                </Alert>
                            </ListItem>
                        ))}
                    </List>
                )}
            </Box>
        </Paper>
    );
};

export default Sidebar;
