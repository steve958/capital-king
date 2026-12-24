import React from 'react'
import { Card, CardContent, Container, Stack, Typography } from '@mui/material'

interface ResultCardProps {
    title: string
    children: React.ReactNode
}

const ResultCard: React.FC<ResultCardProps> = ({ title, children }) => (
    <Container sx={{ paddingY: '24px' }}>
        <Card>
            <CardContent>
                <Stack spacing={2} sx={{ maxWidth: '320px', marginX: 'auto' }}>
                    <Typography variant="h5" textAlign="center">{title}</Typography>
                    {children}
                </Stack>
            </CardContent>
        </Card>
    </Container>
)

export default ResultCard
