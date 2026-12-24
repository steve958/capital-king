import React, { useState } from 'react'
import { Button, Card, CardContent, LinearProgress, Stack, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { strings } from '../i18n/strings'
import { getAchievements, isUnlocked } from '../utilities/achievements'

const Achievements: React.FC = () => {
    const t = strings()
    const navigate = useNavigate()
    const [achievements] = useState(getAchievements)

    return (
        <main>
            <Typography variant="h4" component="h1" gutterBottom textAlign="center">{t.achievements}</Typography>
            <Typography gutterBottom textAlign="center">
                {t.unlockedCount(achievements.filter(isUnlocked).length, achievements.length)}
            </Typography>
            <Stack spacing={1}>
                {achievements.map((achievement, index) => {
                    const { id, icon, title, description, progress, target } = achievement
                    const unlocked = isUnlocked(achievement)
                    return (
                        <Card key={id} className="rise" style={{ animationDelay: `${Math.min(index, 8) * 0.05}s` }}>
                            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: '16px', '&:last-child': { paddingBottom: '16px' } }}>
                                <Typography aria-hidden sx={{ fontSize: '32px', filter: unlocked ? 'none' : 'grayscale(1)', opacity: unlocked ? 1 : 0.4 }}>
                                    {icon}
                                </Typography>
                                <div style={{ flexGrow: 1 }}>
                                    <Typography sx={{ fontWeight: 700 }}>{title}</Typography>
                                    <Typography variant="body2" color="textSecondary">{description}</Typography>
                                    {unlocked ? (
                                        <Typography variant="body2" color="success">✓ {t.unlocked}</Typography>
                                    ) : (
                                        <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                                            <LinearProgress
                                                variant="determinate"
                                                color="secondary"
                                                value={100 * progress / target}
                                                aria-label={t.progressOf(title)}
                                                sx={{ flexGrow: 1, height: '8px', borderRadius: '4px', backgroundColor: '#0a2b35' }}
                                            />
                                            <Typography variant="body2">{progress} / {target}</Typography>
                                        </Stack>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    )
                })}
            </Stack>
            <Stack sx={{ alignItems: 'center', marginTop: '16px' }}>
                <Button variant="contained" onClick={() => navigate('/')}>{t.backToHome}</Button>
            </Stack>
        </main>
    )
}

export default Achievements
