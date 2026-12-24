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
    height: '150px',
    marginBottom: '16px',
}

/** Give it a key per country, so that a failed flag doesn't affect the next one. */
const FlagImage: React.FC<FlagImageProps> = ({ flagUrl, alt, onLoad }) => {
    const [failed, setFailed] = useState(false)

    if (failed) {
        return (
            <Stack
                spacing={1}
                sx={{
                    ...flagStyle,
                    backgroundColor: '#f5f5f5',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid #ddd',
                    borderRadius: '4px'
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
                // Outlines the flag's own shape, so white edges stand out from the card (and Nepal isn't boxed in)
                filter: 'drop-shadow(0 0 1px rgba(0, 0, 0, 0.5)) drop-shadow(0 0 1px rgba(0, 0, 0, 0.5))',
            }}
            onLoad={onLoad}
            onError={() => setFailed(true)}
        />
    )
}

export default FlagImage
