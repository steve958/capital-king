import React, { useState } from 'react'
import { Button, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { GameState } from '../hooks/useGameLogic'
import { useNewAchievements } from '../hooks/useNewAchievements'
import { saveWonContinent } from '../utilities/achievements'
import { Country } from '../utilities/dataLoader'
import { GameMode } from '../utilities/gameModes'
import { getPersonalBest, savePersonalBest } from '../utilities/personalBest'
import FlagImage from './FlagImage'
import MissedCountries from './MissedCountries'
import NewAchievements from './NewAchievements'
import ResultCard from './ResultCard'
import ScoreForm from './ScoreForm'

interface GameResultProps {
    mode: GameMode
    state: GameState
    practice: boolean
    /** Undefined for the whole world */
    continent?: string
    onPlayAgain: () => void
    onRepeat: (countries: Country[]) => void
}

const GameResult: React.FC<GameResultProps> = ({ mode, state, practice, continent, onPlayAgain, onRepeat }) => {
    const { marks, winner, currentCountry, givenAnswer, missed } = state
    const score = marks.filter(Boolean).length
    // Only full games count for the personal best and the online top 8
    const ranked = !practice && !continent

    const navigate = useNavigate()
    const [previousBest] = useState(() => getPersonalBest(mode))
    const newAchievements = useNewAchievements(() => {
        if (ranked) savePersonalBest(mode, score)
        if (!practice && continent && winner) saveWonContinent(continent)
    })

    const title = practice
        ? `Practice: ${score} of ${marks.length} correct`
        : winner ? `Winner! Perfect Score: ${score}` : `Game Over! Your Score: ${score}`

    return (
        <ResultCard title={title}>
            {ranked && (
                <Typography textAlign="center">
                    {score > previousBest ? '👑 New personal best!' : `Personal best: ${previousBest}`}
                </Typography>
            )}
            <NewAchievements achievements={newAchievements} />

            {!practice && !winner && currentCountry && (
                <div>
                    <FlagImage flagUrl={currentCountry.flag} alt={`Flag of ${currentCountry.country_name}`} />
                    <Typography textAlign="center">
                        {givenAnswer === undefined ? "Time's up!" : `You answered: ${givenAnswer}`}
                    </Typography>
                    <Typography textAlign="center" sx={{ fontWeight: 700 }}>
                        {mode.flag === 'question'
                            ? `This is the flag of ${currentCountry.country_name}`
                            : `${currentCountry.country_name}: ${currentCountry.capital_city}`}
                    </Typography>
                </div>
            )}

            {practice && missed.length > 0 && (
                <>
                    <MissedCountries mode={mode} countries={missed} />
                    <Button variant="contained" onClick={() => onRepeat(missed)}>
                        Repeat missed ({missed.length})
                    </Button>
                </>
            )}

            <Button variant="contained" color="secondary" sx={{ color: 'white' }} onClick={onPlayAgain}>
                Play Again
            </Button>

            {ranked && <ScoreForm mode={mode} score={score} />}

            <Button onClick={() => navigate('/')}>Back to Home</Button>
        </ResultCard>
    )
}

export default GameResult
