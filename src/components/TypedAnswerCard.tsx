import React, { useState } from 'react'
import { Button, Card, CardContent, Stack, TextField, Typography } from '@mui/material'
import { strings } from '../i18n/strings'
import { Clock, getClockStyle } from '../utilities/clock'
import { getCountryName } from '../utilities/countryNames'
import { Country } from '../utilities/dataLoader'
import { GameMode, isPictureQuestion } from '../utilities/gameModes'
import CountryMap from './CountryMap'
import FlagImage from './FlagImage'

interface TypedAnswerCardProps {
    mode: GameMode
    country: Country
    /** What came of the current answer, once there is one */
    result?: 'correct' | 'wrong'
    /** Lets the player skip with an empty answer. Otherwise it's ignored, so an accident can't end the game. */
    canSkip: boolean
    clock: Clock
    /** The seconds left */
    timer: React.ReactNode
    onSubmit: (answer: string) => void
    onNext: () => void
    onPictureLoad: () => void
}

/** Stays mounted between questions, so the phone's keyboard stays open. */
const TypedAnswerCard: React.FC<TypedAnswerCardProps> = ({
    mode, country, result, canSkip, clock, timer, onSubmit, onNext, onPictureLoad
}) => {
    const t = strings()
    const [answer, setAnswer] = useState('')
    const [answerFor, setAnswerFor] = useState(country)

    if (answerFor !== country) {
        // New question
        setAnswerFor(country)
        setAnswer('')
    }

    const correctAnswer = mode.getAnswer(country)
    const empty = !answer.trim()

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault()
        if (result === 'wrong') {
            onNext()
        } else if (!empty || canSkip) {
            onSubmit(answer)
        }
    }

    return (
        <Card className={result === 'wrong' ? 'wrong-answer' : result === 'correct' ? 'right-answer' : undefined}>
            <CardContent>
                {clock !== 'none' && (
                    <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', height: '36px', marginBottom: '12px' }}>
                        <div className="time-bar" style={{ flexGrow: 1 }}>
                            <div key={country.country_name} style={getClockStyle(clock, mode.secondsPerQuestion)} />
                        </div>
                        {timer}
                    </Stack>
                )}
                {/* A flag or map on its own says what to do; the text field's label does the rest */}
                {!isPictureQuestion(mode) && (
                    <Typography variant="h6" component="h1" textAlign="center" gutterBottom>
                        {mode.getQuestion(country)}
                    </Typography>
                )}
                <div key={country.country_name} className={mode.map ? 'typed-map pop' : 'typed-flag pop'}>
                    {mode.map ? (
                        <CountryMap country={country} label={t.mapToIdentify} onLoad={onPictureLoad} />
                    ) : (
                        <FlagImage
                            flagUrl={country.flag}
                            alt={mode.flag === 'question' ? t.flagToIdentify : t.flagOf(getCountryName(country))}
                            onLoad={onPictureLoad}
                        />
                    )}
                </div>
                <Stack component="form" direction="row" spacing={1} onSubmit={handleSubmit} sx={{ alignItems: 'flex-start' }}>
                    <TextField
                        autoFocus
                        fullWidth
                        size="small"
                        label={isPictureQuestion(mode) ? t.countryName : t.capitalCity}
                        value={answer}
                        onChange={(e) => setAnswer(e.target.value)}
                        color={result === 'correct' ? 'success' : 'primary'}
                        error={result === 'wrong'}
                        focused={result ? true : undefined}
                        helperText={result === 'correct' ? t.correct(correctAnswer) : result === 'wrong' ? t.itIs(correctAnswer) : ' '}
                        inputProps={{
                            readOnly: result !== undefined,
                            maxLength: 60,
                            autoComplete: 'off',
                            autoCorrect: 'off',
                            autoCapitalize: 'words',
                            spellCheck: false,
                            enterKeyHint: 'go'
                        }}
                    />
                    <Button
                        type="submit"
                        variant="contained"
                        color="secondary"
                        sx={{ height: 40, minHeight: 40 }}
                        // Keeps the focus, and so the keyboard, on the text field
                        onMouseDown={(e) => e.preventDefault()}
                    >
                        {result === 'wrong' ? t.next : canSkip && empty ? t.skip : 'OK'}
                    </Button>
                </Stack>
            </CardContent>
        </Card>
    )
}

export default TypedAnswerCard
