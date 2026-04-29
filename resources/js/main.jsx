import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import '@fontsource/inter'; // Material UI typography base
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';

const theme = createTheme({
    palette: {
        mode: 'light',
        primary: {
            main: '#3b82f6', // Tailwind blue
        },
        secondary: {
            main: '#10b981', // Tailwind green
        },
        warning: {
            main: '#f59e0b', // Tailwind amber
        },
        error: {
            main: '#ef4444', // Tailwind red
        },
        background: {
            default: '#f3f4f6', // Tailwind gray-100
        }
    },
    typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: 'none',
                    fontWeight: 600,
                },
            },
        },
    },
});

const container = document.getElementById('visualizer-app');
const root = createRoot(container);

root.render(
    <React.StrictMode>
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <App />
        </ThemeProvider>
    </React.StrictMode>
);
