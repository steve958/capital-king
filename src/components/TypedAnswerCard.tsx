import React, { useState } from 'react'
import { Button, Card, CardContent, Stack, TextField } from '@mui/material'
import FlagImage from './FlagImage'

interface TypedAnswerCardProps {
    country: string
    flagUrl: string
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
    country, flagUrl, result, canSkip, onSubmit, onNext, onFlagLoad
}) => {
    const [answer, setAnswer] = useState('')
    const [answerFor, setAnswerFor] = useState(country)

    if (answerFor !== country) {
        // New question
        setAnswerFor(country)
        setAnswer('')
    }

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
                <FlagImage key={country} flagUrl={flagUrl} alt="Flag to identify" onLoad={onFlagLoad} />
                <Stack component="form" direction="row" spacing={1} onSubmit={handleSubmit} sx={{ alignItems: 'flex-start' }}>
                    <TextField
                        autoFocus
                        fullWidth
                        size="small"
                        label="Country name"
                        value={answer}
                        onChange={(e) => setAnswer(e.target.value)}
                        color={result === 'correct' ? 'success' : 'primary'}
                        error={result === 'wrong'}
                        focused={result ? true : undefined}
                        helperText={result === 'correct' ? `Correct: ${country}` : result === 'wrong' ? `It's ${country}` : ' '}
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
                        {result === 'wrong' ? 'Next' : canSkip && empty ? 'Skip' : 'OK'}
                    </Button>
                </Stack>
            </CardContent>
        </Card>
    )
}

export default TypedAnswerCard
