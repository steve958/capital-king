import React, { useState } from 'react'
import { Button, Stack, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { strings } from '../i18n/strings'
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
    const t = strings()
    const { day, mode, questions } = challenge
    const navigate = useNavigate()
    const [shareMessage, setShareMessage] = useState('')
    // The day was saved with its last answer
    const [newAchievements] = useState(
        () => getAchievements().filter(a => isUnlocked(a) && !unlockedBefore.includes(a.id))
    )
    const score = `${marks.filter(Boolean).length}/${marks.length}`
    const squares = marks.map((right) => right ? '🟩' : '🟥').join('')
    const streakText = `🔥 ${t.streak(getDailyRecord().streak)}`

    const handleShare = async () => {
        try {
            const text = `Capital King, ${formatDay(day)}\n${t.dailyScoreShared(score, mode.name)}\n${squares}\n${streakText}`
            setShareMessage(await shareText(text) === 'copied' ? t.copied : '')
        } catch (error) {
            console.error('Error sharing result:', error)
            setShareMessage(t.shareFailed)
        }
    }

    return (
        <ResultCard title={t.dailyResult(score)} celebrate={marks.every(Boolean)}>
            <Typography textAlign="center">{formatDay(day)}, {mode.name}</Typography>
            <Stack direction="row" spacing={0.75} aria-hidden sx={{ justifyContent: 'center' }}>
                {marks.map((right, index) => (
                    <div
                        key={index}
                        className="pop"
                        style={{
                            width: '22px', height: '22px', borderRadius: '7px', background: right ? '#a8e6b0' : '#ff6f61',
                            animationDelay: `${0.3 + index * 0.07}s`
                        }}
                    />
                ))}
            </Stack>
            <Typography textAlign="center">{streakText}</Typography>
            <NewAchievements achievements={newAchievements} />
            <Button variant="contained" color="secondary" onClick={handleShare}>{t.shareResult}</Button>
            {shareMessage && <Typography textAlign="center" role="status">{shareMessage}</Typography>}
            <MissedCountries mode={mode} countries={questions.filter((_, index) => !marks[index])} />
            <Typography textAlign="center">{t.comeBack}</Typography>
            <Button onClick={() => navigate('/')}>{t.backToHome}</Button>
        </ResultCard>
    )
}

export default DailyResult
