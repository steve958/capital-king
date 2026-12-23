import React, { useCallback, useEffect, useState } from 'react'
import { Alert, Container, Typography, List, ListItem, ListItemText, Button, CircularProgress } from '@mui/material'
import { getHighScores, HighScore } from '../utilities/highScores'
import { useNavigate } from 'react-router-dom'
import crown from '../assets/crown.png'

const HighScores: React.FC = () => {
    const navigate = useNavigate();
    const [scores, setScores] = useState<HighScore[]>([]);
    const [loading, setLoading] = useState(true);
    const [failed, setFailed] = useState(false);

    const loadScores = useCallback(async () => {
        setLoading(true);
        setFailed(false);
        try {
            setScores(await getHighScores());
        } catch (error) {
            console.error('Error loading high scores:', error);
            setFailed(true);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadScores();
    }, [loadScores]);

    return (
        <Container style={{ marginTop: '20px', justifyContent: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Typography variant="h4" gutterBottom textAlign='center'>
                High Scores
            </Typography>
            {loading ? (
                <CircularProgress sx={{ margin: '20px' }} />
            ) : failed ? (
                <Alert
                    severity="error"
                    sx={{ margin: '20px 0', alignItems: 'center' }}
                    action={<Button color="inherit" onClick={loadScores}>Retry</Button>}
                >
                    Couldn't load high scores. Check your connection.
                </Alert>
            ) : (
                <List>
                    {scores.map((s, index) => (
                        <ListItem key={index}>
                            <ListItemText
                                primary={`Score: ${s.score} - Player: ${s.playerId}`}
                                secondary={`Date: ${new Date(s.date).toLocaleString()}`}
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
                    Back to Home
                </Button>
            )}
        </Container>
    )
}

export default HighScores;
