import React, { useEffect, useState } from 'react'
import { Button, Card, CardContent, Container, Stack, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { Country } from '../utilities/dataLoader'
import { GameMode } from '../utilities/gameModes'
import { getPersonalBest, savePersonalBest } from '../utilities/personalBest'
import FlagImage from './FlagImage'
import ScoreForm from './ScoreForm'

interface GameResultProps {
    mode: GameMode
    practice: boolean
    /** Counts for the personal best and the online top 8 */
    ranked: boolean
    score: number
    /** How many questions were answered */
    answeredCount: number
    winner: boolean
    /** The question that ended the game, unless it was won or practice */
    lastCountry?: Country
    /** Undefined if the time ran out */
    wrongAnswer?: string
    missed: Country[]
    onPlayAgain: () => void
    onRepeatMissed: () => void
}

const GameResult: React.FC<GameResultProps> = ({
    mode, practice, ranked, score, answeredCount, winner, lastCountry, wrongAnswer, missed, onPlayAgain, onRepeatMissed
}) => {
    const navigate = useNavigate()
    const [previousBest] = useState(() => getPersonalBest(mode))

    useEffect(() => {
        if (ranked) savePersonalBest(mode, score)
    }, [ranked, mode, score])

    const title = practice
        ? `Practice: ${score} of ${answeredCount} correct`
        : winner ? `Winner! Perfect Score: ${score}` : `Game Over! Your Score: ${score}`

    return (
        <Container sx={{ paddingY: '24px' }}>
            <Card>
                <CardContent>
                    <Stack spacing={2} sx={{ maxWidth: '320px', marginX: 'auto' }}>
                        <Typography variant="h5" textAlign="center">{title}</Typography>

                        {ranked && (
                            <Typography textAlign="center">
                                {score > previousBest ? '👑 New personal best!' : `Personal best: ${previousBest}`}
                            </Typography>
                        )}

                        {lastCountry && (
                            <div>
                                <FlagImage flagUrl={lastCountry.flag} alt={`Flag of ${lastCountry.country_name}`} />
                                <Typography textAlign="center">
                                    {wrongAnswer === undefined ? "Time's up!" : `You answered: ${wrongAnswer}`}
                                </Typography>
                                <Typography textAlign="center" sx={{ fontWeight: 700 }}>
                                    {mode.guessCountry
                                        ? `This is the flag of ${lastCountry.country_name}`
                                        : `${lastCountry.country_name}: ${lastCountry.capital_city}`}
                                </Typography>
                            </div>
                        )}

                        {missed.length > 0 && (
                            <>
                                <div>
                                    <Typography sx={{ fontWeight: 700 }}>To remember:</Typography>
                                    {missed.map((c) => (
                                        <Stack key={c.country_name} direction="row" spacing={1} sx={{ alignItems: 'center', marginTop: '8px' }}>
                                            <img src={c.flag} alt="" style={{ width: '36px', height: '24px', objectFit: 'contain' }} />
                                            <Typography>
                                                {mode.guessCountry ? c.country_name : `${c.country_name}: ${c.capital_city}`}
                                            </Typography>
                                        </Stack>
                                    ))}
                                </div>
                                <Button variant="contained" onClick={onRepeatMissed}>
                                    Repeat missed ({missed.length})
                                </Button>
                            </>
                        )}

                        <Button variant="contained" color="secondary" sx={{ color: 'white' }} onClick={onPlayAgain}>
                            Play Again
                        </Button>

                        {ranked && <ScoreForm mode={mode} score={score} />}

                        <Button onClick={() => navigate('/')}>Back to Home</Button>
                    </Stack>
                </CardContent>
            </Card>
        </Container>
    )
}

export default GameResult
