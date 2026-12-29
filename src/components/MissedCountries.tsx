import React from 'react'
import { Stack, Typography } from '@mui/material'
import { strings } from '../i18n/strings'
import { getCapitalName, getCountryName } from '../utilities/countryNames'
import { Country } from '../utilities/dataLoader'
import { GameMode, isPictureQuestion } from '../utilities/gameModes'

interface MissedCountriesProps {
    mode: GameMode
    countries: Country[]
}

const MissedCountries: React.FC<MissedCountriesProps> = ({ mode, countries }) => countries.length > 0 && (
    <div style={{ textAlign: 'left' }}>
        <Typography sx={{ fontWeight: 700 }}>{strings().toRemember}</Typography>
        {countries.map((c) => (
            <Stack key={c.country_name} direction="row" spacing={1} sx={{ alignItems: 'center', marginTop: '8px' }}>
                <img src={c.flag} alt="" style={{ width: '36px', height: '24px', objectFit: 'contain' }} />
                <Typography>
                    {isPictureQuestion(mode) ? getCountryName(c) : `${getCountryName(c)}: ${getCapitalName(c)}`}
                </Typography>
            </Stack>
        ))}
    </div>
)

export default MissedCountries
