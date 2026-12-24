// Game.tsx
import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import CountryCard from "../components/CountryCard";
import QuestionTimer from "../components/QuestionTimer";
import TypedAnswerCard from "../components/TypedAnswerCard";
import ScoreSnackbar from "../components/ScoreSnackbar";
import TransitionWrapper from "../components/TransitionWrapper";
import { useGameLogic } from "../hooks/useGameLogic";
import { useNavigate, useParams } from "react-router-dom";
import { loadCountries } from "../utilities/dataLoader";
import { GameMode, getGameMode } from "../utilities/gameModes";
import { attemptUpdateHighScores, createScoreId } from "../utilities/highScores";
import {
    Alert,
    Container,
    Card,
    CardContent,
    Typography,
    Button,
    TextField,
    Stack,
    CircularProgress
} from "@mui/material";

const Game: React.FC<{ mode: GameMode }> = ({ mode }) => {
    const navigate = useNavigate();
    const countries = loadCountries();
    const [loaded, setLoaded] = useState(false);

    const {
        currentCountry,
        options,
        score,
        finished,
        winner,
        totalCountries,
        usedCountries,
        answered,
        submitAnswer,
        timeUp,
    } = useGameLogic(countries, mode);

    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [transitionIn, setTransitionIn] = useState(true);
    const [loadedFlag, setLoadedFlag] = useState('');

    const [playerId, setPlayerId] = useState('');
    const [hasSubmitted, setHasSubmitted] = useState(false);
    const [idError, setIdError] = useState(false);
    const [highScoreStatus, setHighScoreStatus] = useState<'success' | 'failure' | null>(null); // New state
    const [scoreId] = useState(createScoreId);
    const [submitting, setSubmitting] = useState(false);
    const [submitFailed, setSubmitFailed] = useState(false);

    useEffect(() => {
        // Simulate data loading delay if needed
        // For now, just setLoaded on next tick
        setTimeout(() => setLoaded(true), 100);
    }, []);

    const handleCloseSnackbar = () => setSnackbarOpen(false);

    const handleSelect = (option: string) => {
        if (answered) return; // ignore extra taps while the next question loads
        submitAnswer(option);
        setSnackbarOpen(true);
        setTransitionIn(false);
        setTimeout(() => setTransitionIn(true), 1100);
    };

    const handleSubmit = async () => {
        if (playerId.length !== 5) {
            setIdError(true);
            return;
        }
        setSubmitting(true);
        setSubmitFailed(false);
        try {
            const isHighScore = await attemptUpdateHighScores(mode, score, playerId, scoreId);
            setHighScoreStatus(isHighScore ? 'success' : 'failure');
            setHasSubmitted(true);
        } catch (error) {
            console.error("Error submitting score:", error);
            setSubmitFailed(true);
        } finally {
            setSubmitting(false);
        }
    };

    if (!loaded) {
        // Show a loading spinner while data (countries) is loading
        return (
            <Container style={{ marginTop: "40px", textAlign: 'center' }}>
                <CircularProgress />
                <Typography variant="body1" sx={{ marginTop: '16px' }}>Loading game data...</Typography>
            </Container>
        );
    }

    if (finished) {
        return (
            <Container style={{ marginTop: "40px" }}>
                <Card>
                    <CardContent
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center'
                        }}
                    >
                        {winner ? (
                            <Typography variant="h5">
                                Winner! Perfect Score: {score}
                            </Typography>
                        ) : (
                            <Typography variant="h5">
                                Game Over! Your Score: {score}
                            </Typography>
                        )}

                        {!hasSubmitted ? (
                            <Stack spacing={2} sx={{ marginTop: '20px', width: '100%', maxWidth: '300px' }}>
                                <Typography variant="body1">
                                    Please enter a 5-character player ID:
                                </Typography>
                                <TextField
                                    variant="outlined"
                                    value={playerId}
                                    onChange={(e) => {
                                        setPlayerId(e.target.value.toUpperCase());
                                        if (e.target.value.length === 5) {
                                            setIdError(false);
                                        }
                                    }}
                                    disabled={submitting}
                                    error={idError}
                                    helperText={idError ? "Player ID must be exactly 5 characters" : "Everyone can see this, so don't use your real name."}
                                    inputProps={{ maxLength: 5, style: { textTransform: 'uppercase' } }}
                                />
                                {submitFailed && (
                                    <Alert severity="error">
                                        Couldn't submit your score. Check your connection and try again.
                                    </Alert>
                                )}
                                <Button variant="contained" onClick={handleSubmit} disabled={submitting}>
                                    {submitting ? "Submitting..." : submitFailed ? "Retry" : "Submit"}
                                </Button>
                                {submitFailed && !submitting && (
                                    <Button onClick={() => navigate("/")}>
                                        Leave without saving
                                    </Button>
                                )}
                            </Stack>
                        ) : (
                            <Stack spacing={2} sx={{ marginTop: '20px' }}>
                                {highScoreStatus === 'success' ? (
                                    <Typography variant="body1">🎉 Congratulations! Your score is among the top 8!</Typography>
                                ) : highScoreStatus === 'failure' ? (
                                    <Typography variant="body1">😕 Sorry, your score did not make it to the top 8.</Typography>
                                ) : (
                                    <Typography variant="body1">Thank you! Your score has been recorded.</Typography>
                                )}
                                <Button variant="contained" onClick={() => navigate("/")}>
                                    Back to Home
                                </Button>
                            </Stack>
                        )}
                    </CardContent>
                </Card>
            </Container>
        );
    }

    if (!currentCountry) {
        return (
            <Container style={{ marginTop: "40px", textAlign: 'center' }}>
                <CircularProgress />
                <Typography variant="body1" sx={{ marginTop: '16px' }}>Loading question...</Typography>
            </Container>
        );
    }

    const handleFlagLoad = () => setLoadedFlag(currentCountry.flag);

    // When the flag is the question, the clock waits until it can be seen
    const timer = !answered && (!mode.guessCountry || loadedFlag === currentCountry.flag) && (
        <QuestionTimer
            key={currentCountry.country_name}
            seconds={mode.secondsPerQuestion}
            compact={mode.typed}
            onTimeUp={timeUp}
        />
    );

    return (
        <>
            <Header
                title={mode.name}
                progress={{ current: usedCountries.size, total: totalCountries }}
            />
            {mode.typed ? (
                <>
                    {/* Always takes up its space, so the card below doesn't jump */}
                    <div style={{ height: '48px' }}>{timer}</div>
                    <TypedAnswerCard
                        country={currentCountry.country_name}
                        flagUrl={currentCountry.flag}
                        answered={answered}
                        onSubmit={submitAnswer}
                        onFlagLoad={handleFlagLoad}
                    />
                </>
            ) : (
                <TransitionWrapper inProp={transitionIn}>
                    <CountryCard
                        country={currentCountry.country_name}
                        hideCountry={mode.guessCountry}
                        options={options}
                        onSelect={handleSelect}
                        flagUrl={currentCountry.flag}
                        onFlagLoad={handleFlagLoad}
                    />
                    {timer}
                </TransitionWrapper>
            )}

            <ScoreSnackbar
                open={snackbarOpen}
                message={`Score: ${score}`}
                onClose={handleCloseSnackbar}
            />
        </>
    );
};

const GamePage: React.FC = () => {
    const mode = getGameMode(useParams().mode);
    return <Game key={mode.id} mode={mode} />;
};

export default GamePage;
