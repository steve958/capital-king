import React, { useState } from 'react'
import { Button, Card, CardContent, Container, FormControlLabel, MenuItem, Stack, Switch, TextField, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { continents, loadCountries } from '../utilities/dataLoader'
import { gameModes } from '../utilities/gameModes'

const CustomGame: React.FC = () => {
    const navigate = useNavigate()
    const [mode, setMode] = useState(gameModes[0].id)
    const [continent, setContinent] = useState('')
    const [practice, setPractice] = useState(true)

    const handleStart = () => {
        const params = new URLSearchParams()
        if (continent) params.set('continent', continent)
        if (practice) params.set('practice', '1')
        navigate(`/game/${mode}?${params}`)
    }

    const countries = loadCountries()

    return (
        <Container sx={{ paddingY: '24px' }}>
            <Card sx={{ maxWidth: '400px', marginX: 'auto' }}>
                <CardContent>
                    <Stack spacing={3}>
                        <Typography variant="h5" textAlign="center">Custom Game</Typography>
                        <TextField select label="Quiz" value={mode} onChange={(e) => setMode(e.target.value as typeof mode)}>
                            {gameModes.map((m) => <MenuItem key={m.id} value={m.id}>{m.name}</MenuItem>)}
                        </TextField>
                        <TextField
                            select
                            label="Countries"
                            value={continent}
                            onChange={(e) => setContinent(e.target.value)}
                            // Shows the text for the empty value too
                            slotProps={{ select: { displayEmpty: true }, inputLabel: { shrink: true } }}
                        >
                            <MenuItem value="">Whole world ({countries.length})</MenuItem>
                            {continents.map((c) => (
                                <MenuItem key={c} value={c}>
                                    {c} ({countries.filter((country) => country.continent === c).length})
                                </MenuItem>
                            ))}
                        </TextField>
                        <div>
                            <FormControlLabel
                                control={<Switch checked={practice} onChange={(e) => setPractice(e.target.checked)} />}
                                label="Practice"
                            />
                            <Typography variant="body2" color="textSecondary">
                                {practice
                                    ? 'No timer, and mistakes show the right answer instead of ending the game.'
                                    : 'Normal rules: beat the timer, and one mistake ends the game.'}
                                {(practice || continent) && " Scores aren't saved."}
                            </Typography>
                        </div>
                        <Button variant="contained" onClick={handleStart}>Start</Button>
                        <Button onClick={() => navigate('/')}>Back to Home</Button>
                    </Stack>
                </CardContent>
            </Card>
        </Container>
    )
}

export default CustomGame
