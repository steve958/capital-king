import React from 'react'
import { IconButton, Stack, Typography } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBackIosNew'
import { useNavigate } from 'react-router-dom'
import { strings } from '../i18n/strings'
import EffectsToggle from './EffectsToggle'

interface HeaderProps {
    title: string
    progress: {
        current: number
        total: number
    }
}

const Header: React.FC<HeaderProps> = ({ title, progress }) => {
    const navigate = useNavigate()

    return (
        <Stack
            component="header"
            direction="row"
            spacing={0.5}
            sx={{ position: 'relative', alignItems: 'center', width: '100%', maxWidth: '480px', marginX: 'auto', padding: '10px 12px 0' }}
        >
            <IconButton color="inherit" onClick={() => navigate('/')} aria-label={strings().backToHome}>
                <ArrowBackIcon />
            </IconButton>
            <Typography sx={{ flexGrow: 1, minWidth: 0, fontSize: '1.1rem', fontWeight: 600, lineHeight: 1.15 }}>
                {title}
            </Typography>
            <Typography
                key={progress.current}
                noWrap
                className={progress.current > 0 ? 'right-answer' : undefined}
                sx={{ flexShrink: 0, padding: '6px 14px', borderRadius: '18px', backgroundColor: 'background.paper', fontWeight: 600 }}
            >
                {progress.current} / {progress.total}
            </Typography>
            <EffectsToggle />
        </Stack>
    )
}

export default Header
