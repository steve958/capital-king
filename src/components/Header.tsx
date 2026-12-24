import React from 'react'
import { AppBar, Toolbar, Typography } from '@mui/material'
import EffectsToggle from './EffectsToggle'

interface HeaderProps {
    title: string
    progress?: {
        current: number
        total: number
    }
}

const Header: React.FC<HeaderProps> = ({ title, progress }) => {
    return (
        <AppBar position="static" color="primary">
            <Toolbar>
                <Typography variant="h6" noWrap style={{ flexGrow: 1 }}>
                    {title}
                </Typography>
                {progress && (
                    <Typography variant="body2" noWrap sx={{ flexShrink: 0, marginX: '8px' }}>
                        {progress.current} / {progress.total}
                    </Typography>
                )}
                <EffectsToggle />
            </Toolbar>
        </AppBar>
    )
}

export default Header
