import React, { useState } from 'react'
import { Button, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { GameState } from '../hooks/useGameLogic'
import { useNewAchievements } from '../hooks/useNewAchievements'
import { strings } from '../i18n/strings'
import { saveWonContinent } from '../utilities/achievements'
import { getCapitalName, getCountryName } from '../utilities/countryNames'
import { Country } from '../utilities/dataLoader'
import { GameMode } from '../utilities/gameModes'
import { getPersonalBest, savePersonalBest } from '../utilities/personalBest'
import CountryMap from './CountryMap'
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
    const t = strings()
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
        ? t.practiceResult(score, marks.length)
        : winner ? t.winner(score) : t.gameOver(score)

    return (
        <ResultCard title={title} celebrate={winner || (ranked && score > previousBest)}>
            {ranked && (
                <Typography textAlign="center">
                    {score > previousBest ? t.newPersonalBest : t.personalBest(previousBest)}
                </Typography>
            )}
            <NewAchievements achievements={newAchievements} />

            {!practice && !winner && currentCountry && (
                <div>
                    {mode.map ? (
                        <div style={{ width: '200px', height: '200px', margin: '0 auto 12px' }}>
                            <CountryMap country={currentCountry} label={getCountryName(currentCountry)} />
                        </div>
                    ) : (
                        <div style={{ height: '120px', marginBottom: '12px' }}>
                            <FlagImage flagUrl={currentCountry.flag} alt={t.flagOf(getCountryName(currentCountry))} />
                        </div>
                    )}
                    <Typography textAlign="center">
                        {givenAnswer === undefined ? t.timeUp : t.youAnswered(givenAnswer)}
                    </Typography>
                    <Typography textAlign="center" sx={{ fontWeight: 700 }}>
                        {mode.map ? t.itIs(getCountryName(currentCountry)) : mode.flag === 'question'
                            ? t.thisIsFlagOf(getCountryName(currentCountry))
                            : `${getCountryName(currentCountry)}: ${getCapitalName(currentCountry)}`}
                    </Typography>
                </div>
            )}

            {practice && missed.length > 0 && (
                <>
                    <MissedCountries mode={mode} countries={missed} />
                    <Button variant="contained" onClick={() => onRepeat(missed)}>
                        {t.repeatMissed(missed.length)}
                    </Button>
                </>
            )}

            <Button variant="contained" color="secondary" onClick={onPlayAgain}>
                {t.playAgain}
            </Button>

            {ranked && <ScoreForm mode={mode} score={score} />}

            <Button onClick={() => navigate('/')}>{t.backToHome}</Button>
        </ResultCard>
    )
}

export default GameResult
