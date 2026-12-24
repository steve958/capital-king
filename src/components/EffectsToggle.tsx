import React, { useState } from 'react'
import { IconButton } from '@mui/material'
import VolumeOffIcon from '@mui/icons-material/VolumeOff'
import VolumeUpIcon from '@mui/icons-material/VolumeUp'
import { strings } from '../i18n/strings'
import { areEffectsOn, playEffect, setEffectsOn } from '../utilities/effects'

const EffectsToggle: React.FC = () => {
    const [on, setOn] = useState(areEffectsOn)

    const handleClick = () => {
        setEffectsOn(!on)
        setOn(!on)
        playEffect('correct') // a sample; silent when turned off
    }

    return (
        <IconButton color="inherit" onClick={handleClick} aria-label={strings().soundAndVibration} aria-pressed={on}>
            {on ? <VolumeUpIcon /> : <VolumeOffIcon />}
        </IconButton>
    )
}

export default EffectsToggle
