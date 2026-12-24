import React from 'react'
import { Alert } from '@mui/material'
import { strings } from '../i18n/strings'
import { Achievement } from '../utilities/achievements'

const NewAchievements: React.FC<{ achievements: Achievement[] }> = ({ achievements }) => (
    <>
        {achievements.map(({ id, icon, title, description }) => (
            <Alert key={id} severity="success" className="pop" icon={<>{icon}</>}>
                {strings().achievementUnlocked} <strong>{title}</strong>. {description}.
            </Alert>
        ))}
    </>
)

export default NewAchievements
