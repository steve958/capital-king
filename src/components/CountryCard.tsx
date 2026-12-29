import React from 'react'
import { Button, Stack, Typography } from '@mui/material'
import { strings } from '../i18n/strings'
import { Clock, getClockStyle } from '../utilities/clock'
import { getCapitalName, getCountryName } from '../utilities/countryNames'
import { Country } from '../utilities/dataLoader'
import { GameMode } from '../utilities/gameModes'
import CountryMap from './CountryMap'
import FlagImage from './FlagImage'

interface CountryCardProps {
    mode: GameMode
    country: Country
    options: string[]
    /** What came of the current question, once it's over */
    result?: 'correct' | 'wrong'
    /** Undefined with a result if the time ran out */
    givenAnswer?: string
    clock: Clock
    /** The seconds left */
    timer: React.ReactNode
    onSelect: (option: string) => void
    onPictureLoad: () => void
}

/** A question with four options. Give it a key per country, so that each question appears with its animation. */
const CountryCard: React.FC<CountryCardProps> = ({
    mode, country, options, result, givenAnswer, clock, timer, onSelect, onPictureLoad
}) => {
    const t = strings()

    const getLook = (option: string) => {
        if (result && option === mode.getAnswer(country)) return { color: 'success', className: 'right-answer' } as const
        if (result && option === givenAnswer) return { color: 'error', className: 'wrong-answer' } as const
        return { color: 'primary', className: 'rise' } as const
    }

    return (
        <>
            <div className="ring">
                {result === 'correct' && [0, 0.15, 0.3].map((delay) => (
                    <div key={delay} className="wave" style={{ animationDelay: `${delay}s` }} />
                ))}
                <svg viewBox="0 0 264 264" aria-hidden="true">
                    <circle cx="132" cy="132" r="125" stroke="#12404b" />
                    {clock !== 'none' && (
                        <circle className="time-ring" cx="132" cy="132" r="125" pathLength="100" style={getClockStyle(clock, mode.secondsPerQuestion)} />
                    )}
                </svg>
                <div className="ring-content">
                    {mode.map ? (
                        <div style={{ width: '90%', height: '90%' }}>
                            <CountryMap country={country} label={t.mapToIdentify} onLoad={onPictureLoad} />
                        </div>
                    ) : mode.flag === 'hidden' ? (
                        <Typography
                            component="p"
                            data-capital
                            sx={{ maxWidth: '80%', fontWeight: 700, lineHeight: 1.1, fontSize: 'calc(var(--ring) * .13)' }}
                        >
                            {getCapitalName(country)}
                        </Typography>
                    ) : (
                        <div style={{ width: '74%', height: '50%' }}>
                            <FlagImage
                                flagUrl={country.flag}
                                alt={mode.flag === 'question' ? t.flagToIdentify : t.flagOf(getCountryName(country))}
                                onLoad={onPictureLoad}
                            />
                        </div>
                    )}
                </div>
                {timer}
            </div>

            <div style={{ textAlign: 'center', margin: '16px 0 12px' }}>
                {mode.getLabel && <Typography color="textSecondary">{mode.getLabel()}</Typography>}
                <Typography variant="h5" component="h1" sx={{ fontSize: '1.7rem', lineHeight: 1.15 }}>
                    {mode.getQuestion(country)}
                </Typography>
            </div>

            <Stack spacing={1.25} sx={{ marginTop: 'auto' }}>
                {options.map((option, index) => {
                    const { color, className } = getLook(option)
                    return (
                        <Button
                            key={option}
                            variant="contained"
                            color={color}
                            className={className}
                            onClick={() => onSelect(option)}
                            sx={{ minHeight: '54px', fontSize: '1.15rem', lineHeight: 1.15, opacity: result && color === 'primary' ? 0.5 : 1 }}
                            style={{ animationDelay: className === 'rise' ? `${0.1 + index * 0.05}s` : undefined }}
                        >
                            {option}
                        </Button>
                    )
                })}
            </Stack>
        </>
    )
}

export default CountryCard
