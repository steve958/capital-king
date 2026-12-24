import React, { useState } from 'react'
import { Button, Card, CardContent, Stack, TextField, Typography } from '@mui/material'
import { strings } from '../i18n/strings'
import { getCountryName } from '../utilities/countryNames'
import { Country } from '../utilities/dataLoader'
import { GameMode } from '../utilities/gameModes'
import FlagImage from './FlagImage'

interface TypedAnswerCardProps {
    mode: GameMode
    country: Country
    /** What came of the current answer, once there is one */
    result?: 'correct' | 'wrong'
    /** Lets the player skip with an empty answer. Otherwise it's ignored, so an accident can't end the game. */
    canSkip: boolean
    onSubmit: (answer: string) => void
    onNext: () => void
    onFlagLoad: () => void
}

/** Stays mounted between questions, so the phone's keyboard stays open. */
const TypedAnswerCard: React.FC<TypedAnswerCardProps> = ({
    mode, country, result, canSkip, onSubmit, onNext, onFlagLoad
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
        <Card style={{ margin: '8px 16px' }}>
            <CardContent>
                {/* A flag on its own says what to do; the text field's label does the rest */}
                {mode.flag !== 'question' && (
                    <Typography variant="h6" textAlign="center" gutterBottom>
                        {mode.getQuestion(country)}
                    </Typography>
                )}
                <FlagImage
                    key={country.country_name}
                    flagUrl={country.flag}
                    alt={mode.flag === 'question' ? t.flagToIdentify : t.flagOf(getCountryName(country))}
                    onLoad={onFlagLoad}
                />
                <Stack component="form" direction="row" spacing={1} onSubmit={handleSubmit} sx={{ alignItems: 'flex-start' }}>
                    <TextField
                        autoFocus
                        fullWidth
                        size="small"
                        label={mode.flag === 'question' ? t.countryName : t.capitalCity}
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
                        sx={{ height: 40 }}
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
