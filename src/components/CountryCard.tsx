import React from 'react'
import { Card, CardContent, Typography, Button, Stack } from '@mui/material'
import { Country } from '../utilities/dataLoader'
import { GameMode } from '../utilities/gameModes'
import FlagImage from './FlagImage'

interface CountryCardProps {
    mode: GameMode
    country: Country
    options: string[]
    /** What came of the current question, once it's over */
    result?: 'correct' | 'wrong'
    /** Undefined with a result if the time ran out */
    givenAnswer?: string
    onSelect: (option: string) => void
    onNext: () => void
    onFlagLoad: () => void
}

const CountryCard: React.FC<CountryCardProps> = ({ mode, country, options, result, givenAnswer, onSelect, onNext, onFlagLoad }) => {
    const getColor = (option: string) => {
        if (result && option === mode.getAnswer(country)) return 'success'
        if (result && option === givenAnswer) return 'error'
        return 'primary'
    }

    return (
        <Card style={{ margin: '16px' }}>
            <CardContent>
                <Typography variant="h5" gutterBottom textAlign='center'>
                    {mode.getQuestion(country)}
                </Typography>
                {mode.flag !== 'hidden' && (
                    <FlagImage
                        key={country.country_name}
                        flagUrl={country.flag}
                        alt={mode.flag === 'question' ? 'Flag to identify' : `Flag of ${country.country_name}`}
                        onLoad={onFlagLoad}
                    />
                )}
                <Stack spacing={2}>
                    {options.map((option) => (
                        <Button key={option} variant="contained" color={getColor(option)} onClick={() => onSelect(option)}>
                            {option}
                        </Button>
                    ))}
                    {result === 'wrong' && (
                        <Button variant="outlined" onClick={onNext}>
                            {givenAnswer === undefined ? "Time's up! Next" : 'Next'}
                        </Button>
                    )}
                </Stack>
            </CardContent>
        </Card>
    )
}

export default CountryCard
