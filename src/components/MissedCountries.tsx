import React from 'react'
import { Stack, Typography } from '@mui/material'
import { Country } from '../utilities/dataLoader'
import { GameMode } from '../utilities/gameModes'

interface MissedCountriesProps {
    mode: GameMode
    countries: Country[]
}

const MissedCountries: React.FC<MissedCountriesProps> = ({ mode, countries }) => countries.length > 0 && (
    <div>
        <Typography sx={{ fontWeight: 700 }}>To remember:</Typography>
        {countries.map((c) => (
            <Stack key={c.country_name} direction="row" spacing={1} sx={{ alignItems: 'center', marginTop: '8px' }}>
                <img src={c.flag} alt="" style={{ width: '36px', height: '24px', objectFit: 'contain' }} />
                <Typography>
                    {mode.flag === 'question' ? c.country_name : `${c.country_name}: ${c.capital_city}`}
                </Typography>
            </Stack>
        ))}
    </div>
)

export default MissedCountries
