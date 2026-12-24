import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Alert, Button, MenuItem, Stack, TextField, Typography, CircularProgress } from '@mui/material'
import { getLanguage } from '../i18n/language'
import { strings } from '../i18n/strings'
import { getHighScores, HighScore } from '../utilities/highScores'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { gameModes, getGameMode } from '../utilities/gameModes'
import { getPersonalBest } from '../utilities/personalBest'
import Crown from '../components/Crown'
import { loadCountries } from '../utilities/dataLoader'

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
        <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Typography variant="h4" component="h1" gutterBottom textAlign='center'>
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
                <Stack component="ol" spacing={1} sx={{ width: '100%', padding: 0, margin: '20px 0', listStyle: 'none' }}>
                    {scores.map((s, index) => (
                        <Stack
                            component="li"
                            key={index}
                            direction="row"
                            spacing={2}
                            className="rise"
                            style={{ animationDelay: `${index * 0.05}s` }}
                            sx={{ alignItems: 'center', padding: '10px 20px', borderRadius: '24px', backgroundColor: 'background.paper' }}
                        >
                            <Typography color="textSecondary" sx={{ width: '1.2em', fontWeight: 600 }}>{index + 1}</Typography>
                            <div style={{ flexGrow: 1 }}>
                                <Typography sx={{ fontWeight: 600, fontSize: '1.15rem', lineHeight: 1.2 }}>{s.playerId}</Typography>
                                <Typography variant="body2" color="textSecondary">
                                    {new Date(s.date).toLocaleDateString(getLanguage() === 'sr' ? t.locale : undefined)}
                                </Typography>
                            </div>
                            {(index === 0 || s.score >= loadCountries().length) && <Crown width={34} />}
                            <Typography data-score sx={{ fontWeight: 700, fontSize: '1.6rem' }}>{s.score}</Typography>
                        </Stack>
                    ))}
                </Stack>
            )}
            {!loading && (
                <Button variant="contained" onClick={() => navigate('/')} sx={{ width: 'fit-content' }}>
                    {t.backToHome}
                </Button>
            )}
        </main>
    )
}

export default HighScores;
