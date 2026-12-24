import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Alert, Container, MenuItem, TextField, Typography, List, ListItem, ListItemText, Button, CircularProgress } from '@mui/material'
import { getLanguage } from '../i18n/language'
import { strings } from '../i18n/strings'
import { getHighScores, HighScore } from '../utilities/highScores'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { gameModes, getGameMode } from '../utilities/gameModes'
import { getPersonalBest } from '../utilities/personalBest'
import crown from '../assets/crown.png'

const HighScores: React.FC = () => {
    const t = strings();
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const mode = getGameMode(searchParams.get('mode'));
    const [scores, setScores] = useState<HighScore[]>([]);
    const [loading, setLoading] = useState(true);
    const [failed, setFailed] = useState(false);

    const latestRequest = useRef(0);

    const loadScores = useCallback(async () => {
        // Ignore answers that arrive after another quiz was chosen
        const request = ++latestRequest.current;
        const isLatest = () => request === latestRequest.current;
        setLoading(true);
        setFailed(false);
        try {
            const topScores = await getHighScores(mode);
            if (isLatest()) setScores(topScores);
        } catch (error) {
            console.error('Error loading high scores:', error);
            if (isLatest()) setFailed(true);
        } finally {
            if (isLatest()) setLoading(false);
        }
    }, [mode]);

    useEffect(() => {
        loadScores();
    }, [loadScores]);

    return (
        <Container style={{ marginTop: '20px', justifyContent: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Typography variant="h4" gutterBottom textAlign='center'>
                {t.highScores}
            </Typography>
            <TextField
                select
                size="small"
                label={t.quiz}
                value={mode.id}
                onChange={(e) => setSearchParams({ mode: e.target.value }, { replace: true })}
                sx={{ width: '220px', marginTop: '8px' }}
            >
                {gameModes.map((m) => <MenuItem key={m.id} value={m.id}>{m.name}</MenuItem>)}
            </TextField>
            {getPersonalBest(mode) > 0 && (
                <Typography sx={{ marginTop: '16px' }}>{t.yourBest(getPersonalBest(mode))}</Typography>
            )}
            {loading ? (
                <CircularProgress sx={{ margin: '20px' }} />
            ) : failed ? (
                <Alert
                    severity="error"
                    sx={{ margin: '20px 0', alignItems: 'center' }}
                    action={<Button color="inherit" onClick={loadScores}>{t.retry}</Button>}
                >
                    {t.scoresFailed}
                </Alert>
            ) : scores.length === 0 ? (
                <Typography sx={{ margin: '20px 0' }}>{t.noScores}</Typography>
            ) : (
                <List>
                    {scores.map((s, index) => (
                        <ListItem key={index}>
                            <ListItemText
                                primary={t.scoreLine(s.score, s.playerId)}
                                secondary={t.dateLine(new Date(s.date).toLocaleString(getLanguage() === 'sr' ? t.locale : undefined))}
                                sx={{ margin: '5px' }}
                            />
                            {s.score >= 197 && <img src={crown} className='left-crown' />}
                            {s.score >= 197 && <img src={crown} className='right-crown' />}
                        </ListItem>
                    ))}
                </List>
            )}
            {!loading && (
                <Button variant="contained" onClick={() => navigate('/')} sx={{ width: 'fit-content', marginBottom: '15px' }}>
                    {t.backToHome}
                </Button>
            )}
        </Container>
    )
}

export default HighScores;
