import React from 'react'
import { Card, CardContent, Stack, Typography } from '@mui/material'
import Crown from './Crown'

interface ResultCardProps {
    title: string
    /** Drops a crown on the card, for wins and records */
    celebrate: boolean
    children: React.ReactNode
}

const ResultCard: React.FC<ResultCardProps> = ({ title, celebrate, children }) => (
    <main style={{ paddingTop: celebrate ? '84px' : undefined }}>
        <Card className="rise" sx={{ position: 'relative', overflow: 'visible' }}>
            {celebrate && (
                <div style={{ position: 'absolute', top: '-66px', left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
                    <Crown width={104} className="crown-drop" />
                </div>
            )}
            <CardContent sx={{ paddingTop: '24px' }}>
                <Stack spacing={2}>
                    <Typography variant="h5" component="h1" textAlign="center">{title}</Typography>
                    {children}
                </Stack>
            </CardContent>
        </Card>
    </main>
)

export default ResultCard
