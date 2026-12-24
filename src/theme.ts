import { createTheme } from '@mui/material/styles'

// "Night Globe": a dark sky, light controls, coral for the main action and mint for success.
const theme = createTheme({
    palette: {
        mode: 'dark',
        primary: { main: '#EEFCF8', dark: '#CFE9E2', contrastText: '#0A2B35' },
        secondary: { main: '#FF6F61', dark: '#EE5B4D', contrastText: '#2A0905' },
        success: { main: '#A8E6B0', dark: '#93D69C', contrastText: '#0A2B35' },
        error: { main: '#FF8A7E', dark: '#FF6F61', contrastText: '#2A0905' },
        background: { default: '#0A2B35', paper: '#12404B' },
        text: { primary: '#EEFCF8', secondary: '#B4D3D3' }
    },
    typography: {
        fontFamily: "'Outfit Variable', Roboto, system-ui, sans-serif",
        h4: { fontWeight: 700 },
        h5: { fontWeight: 700 },
        button: { textTransform: 'none', fontWeight: 600, fontSize: '1rem' }
    },
    shape: { borderRadius: 16 },
    components: {
        MuiButton: {
            defaultProps: { disableElevation: true },
            styleOverrides: {
                root: {
                    borderRadius: '28px',
                    minHeight: '44px',
                    transition: 'transform .15s, background-color .2s',
                    '&:active': { transform: 'scale(.97)' }
                }
            }
        },
        MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
        MuiCard: { defaultProps: { elevation: 0 }, styleOverrides: { root: { borderRadius: '24px' } } }
    }
})

export default theme
