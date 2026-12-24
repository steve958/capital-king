import React from 'react'
import { Alert } from '@mui/material'
import { Achievement } from '../utilities/achievements'

const NewAchievements: React.FC<{ achievements: Achievement[] }> = ({ achievements }) => (
    <>
        {achievements.map(({ id, icon, title, description }) => (
            <Alert key={id} severity="success" icon={<>{icon}</>}>
                Achievement unlocked: <strong>{title}</strong>. {description}.
            </Alert>
        ))}
    </>
)

export default NewAchievements
