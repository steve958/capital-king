import React, { useState } from 'react'
import { Button, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { getAchievements, isUnlocked } from '../utilities/achievements'
import { DailyChallenge, formatDay, getDailyRecord } from '../utilities/daily'
import { shareText } from '../utilities/shareText'
import MissedCountries from './MissedCountries'
import NewAchievements from './NewAchievements'
import ResultCard from './ResultCard'

interface DailyResultProps {
    challenge: DailyChallenge
    marks: boolean[]
    /** Achievements the player had before today's challenge */
    unlockedBefore: string[]
}

const DailyResult: React.FC<DailyResultProps> = ({ challenge, marks, unlockedBefore }) => {
    const { day, mode, questions } = challenge
    const navigate = useNavigate()
    const [shareMessage, setShareMessage] = useState('')
    // The day was saved with its last answer
    const [newAchievements] = useState(
        () => getAchievements().filter(a => isUnlocked(a) && !unlockedBefore.includes(a.id))
    )
    const score = `${marks.filter(Boolean).length}/${marks.length}`
    const squares = marks.map((right) => right ? '🟩' : '🟥').join('')
    const streakText = `🔥 ${getDailyRecord().streak}-day streak`

    const handleShare = async () => {
        try {
            const text = `Capital King, ${formatDay(day)}\n${score} in ${mode.name}\n${squares}\n${streakText}`
            setShareMessage(await shareText(text) === 'copied' ? 'Copied! Paste it anywhere.' : '')
        } catch (error) {
            console.error('Error sharing result:', error)
            setShareMessage("Couldn't share your result.")
        }
    }

    return (
        <ResultCard title={`Daily Challenge: ${score}`}>
            <Typography textAlign="center">{formatDay(day)}, {mode.name}</Typography>
            <Typography textAlign="center" aria-hidden sx={{ letterSpacing: '2px' }}>{squares}</Typography>
            <Typography textAlign="center">{streakText}</Typography>
            <NewAchievements achievements={newAchievements} />
            <Button variant="contained" onClick={handleShare}>Share result</Button>
            {shareMessage && <Typography textAlign="center" role="status">{shareMessage}</Typography>}
            <MissedCountries mode={mode} countries={questions.filter((_, index) => !marks[index])} />
            <Typography textAlign="center">Come back tomorrow for 10 new questions!</Typography>
            <Button onClick={() => navigate('/')}>Back to Home</Button>
        </ResultCard>
    )
}

export default DailyResult
