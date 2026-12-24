import React, { useState } from 'react'
import { Button, Stack, Typography } from '@mui/material'
import { strings } from '../i18n/strings'

interface FlagImageProps {
    flagUrl: string
    alt: string
    onLoad?: () => void
}

const flagStyle = {
    width: '100%',
    height: '100%',
}

/** Fills its parent, without cropping the flag. Give it a key per country, so that a failed flag doesn't affect the next one. */
const FlagImage: React.FC<FlagImageProps> = ({ flagUrl, alt, onLoad }) => {
    const [failed, setFailed] = useState(false)

    if (failed) {
        return (
            <Stack
                spacing={1}
                sx={{
                    ...flagStyle,
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid #3b6b76',
                    borderRadius: '12px'
                }}
            >
                <Typography variant="body1" color="textSecondary">
                    🏳️ {strings().flagNotAvailable}
                </Typography>
                <Button onClick={() => setFailed(false)}>{strings().retry}</Button>
            </Stack>
        )
    }

    return (
        <img
            src={flagUrl}
            alt={alt}
            style={{
                ...flagStyle,
                objectFit: 'contain',
                // Outlines the flag's own shape, so dark edges stand out from the sky (and Nepal isn't boxed in)
                filter: 'drop-shadow(0 0 1px rgba(238, 252, 248, 0.7)) drop-shadow(0 0 1px rgba(238, 252, 248, 0.5))',
            }}
            onLoad={onLoad}
            onError={() => setFailed(true)}
        />
    )
}

export default FlagImage
