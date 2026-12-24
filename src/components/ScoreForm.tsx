import React, { useState } from 'react'
import { Alert, Button, Stack, TextField, Typography } from '@mui/material'
import { GameMode } from '../utilities/gameModes'
import { attemptUpdateHighScores, createScoreId } from '../utilities/highScores'

interface ScoreFormProps {
    mode: GameMode
    score: number
}

/** Submits a finished game's score to the online top 8. */
const ScoreForm: React.FC<ScoreFormProps> = ({ mode, score }) => {
    const [scoreId] = useState(createScoreId)
    const [playerId, setPlayerId] = useState('')
    const [idError, setIdError] = useState(false)
    const [status, setStatus] = useState<'editing' | 'submitting' | 'failed' | 'top8' | 'notTop8'>('editing')

    const handleSubmit = async () => {
        if (playerId.length !== 5) {
            setIdError(true)
            return
        }
        setStatus('submitting')
        try {
            const isHighScore = await attemptUpdateHighScores(mode, score, playerId, scoreId)
            setStatus(isHighScore ? 'top8' : 'notTop8')
        } catch (error) {
            console.error('Error submitting score:', error)
            setStatus('failed')
        }
    }

    if (status === 'top8') {
        return <Typography textAlign="center">🎉 Congratulations! Your score is among the top 8!</Typography>
    }
    if (status === 'notTop8') {
        return <Typography textAlign="center">😕 Sorry, your score did not make it to the top 8.</Typography>
    }

    const submitting = status === 'submitting'
    return (
        <Stack spacing={2}>
            <Typography variant="body1">
                For the online top 8, enter a 5-character player ID:
            </Typography>
            <TextField
                variant="outlined"
                size="small"
                value={playerId}
                onChange={(e) => {
                    setPlayerId(e.target.value.toUpperCase())
                    if (e.target.value.length === 5) setIdError(false)
                }}
                disabled={submitting}
                error={idError}
                helperText={idError ? 'Player ID must be exactly 5 characters' : "Everyone can see this, so don't use your real name."}
                inputProps={{ maxLength: 5, 'aria-label': 'Player ID', style: { textTransform: 'uppercase' } }}
            />
            {status === 'failed' && (
                <Alert severity="error">
                    Couldn't submit your score. Check your connection and try again.
                </Alert>
            )}
            <Button variant="contained" onClick={handleSubmit} disabled={submitting}>
                {submitting ? 'Submitting...' : status === 'failed' ? 'Retry' : 'Submit'}
            </Button>
        </Stack>
    )
}

export default ScoreForm
