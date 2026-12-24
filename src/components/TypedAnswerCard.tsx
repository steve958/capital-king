import React, { useState } from 'react'
import { Button, Card, CardContent, Stack, TextField } from '@mui/material'
import FlagImage from './FlagImage'

interface TypedAnswerCardProps {
    country: string
    flagUrl: string
    /** The answer was correct and the next question is on its way */
    answered: boolean
    onSubmit: (answer: string) => void
    onFlagLoad: () => void
}

/** Stays mounted between questions, so the phone's keyboard stays open. */
const TypedAnswerCard: React.FC<TypedAnswerCardProps> = ({ country, flagUrl, answered, onSubmit, onFlagLoad }) => {
    const [answer, setAnswer] = useState('')
    const [answerFor, setAnswerFor] = useState(country)

    if (answerFor !== country) {
        // New question
        setAnswerFor(country)
        setAnswer('')
    }

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault()
        // An accidental empty answer shouldn't end the game
        if (answer.trim()) onSubmit(answer)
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
                        color={answered ? 'success' : 'primary'}
                        focused={answered || undefined}
                        helperText={answered ? `Correct: ${country}` : ' '}
                        inputProps={{
                            readOnly: answered,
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
                        OK
                    </Button>
                </Stack>
            </CardContent>
        </Card>
    )
}

export default TypedAnswerCard
