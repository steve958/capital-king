import React from 'react'
import { Card, CardContent, Typography, Button, Stack } from '@mui/material'
import FlagImage from './FlagImage'

interface CountryCardProps {
    country: string
    /** Leaves the name out, for modes where it is the answer */
    hideCountry: boolean
    options: string[]
    onSelect: (option: string) => void
    flagUrl: string
    onFlagLoad: () => void
}

const CountryCard: React.FC<CountryCardProps> = ({ country, hideCountry, options, onSelect, flagUrl, onFlagLoad }) => {
    return (
        <Card style={{ margin: '16px' }}>
            <CardContent>
                <Typography variant="h5" gutterBottom textAlign='center'>
                    {hideCountry ? 'Which country is this?' : country}
                </Typography>
                <FlagImage
                    key={country}
                    flagUrl={flagUrl}
                    alt={hideCountry ? 'Flag to identify' : `Flag of ${country}`}
                    onLoad={onFlagLoad}
                />
                <Stack spacing={2}>
                    {options.map((option) => (
                        <Button key={option} variant="contained" onClick={() => onSelect(option)}>
                            {option}
                        </Button>
                    ))}
                </Stack>
            </CardContent>
        </Card>
    )
}

export default CountryCard
