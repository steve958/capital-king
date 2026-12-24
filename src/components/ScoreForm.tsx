import React, { useState } from 'react'
import { Alert, Button, Stack, TextField, Typography } from '@mui/material'
import { strings } from '../i18n/strings'
import { GameMode } from '../utilities/gameModes'
import { attemptUpdateHighScores, createScoreId } from '../utilities/highScores'

interface ScoreFormProps {
    mode: GameMode
    score: number
}

/** Submits a finished game's score to the online top 8. */
const ScoreForm: React.FC<ScoreFormProps> = ({ mode, score }) => {
    const t = strings()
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
        return <Typography textAlign="center" className="pop">🎉 {t.inTop8}</Typography>
    }
    if (status === 'notTop8') {
        return <Typography textAlign="center">😕 {t.notInTop8}</Typography>
    }

    const submitting = status === 'submitting'
    return (
        <Stack spacing={2}>
            <Typography variant="body1">
                {t.enterPlayerId}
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
                helperText={idError ? t.playerIdLength : t.playerIdPublic}
                inputProps={{ maxLength: 5, 'aria-label': t.playerId, style: { textTransform: 'uppercase' } }}
            />
            {status === 'failed' && (
                <Alert severity="error">
                    {t.submitFailed}
                </Alert>
            )}
            <Button variant="contained" onClick={handleSubmit} disabled={submitting}>
                {submitting ? t.submitting : status === 'failed' ? t.retry : t.submit}
            </Button>
        </Stack>
    )
}

export default ScoreForm
