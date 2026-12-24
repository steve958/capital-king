import React, { useState } from "react";
import { Button, ButtonProps, Container, Stack, Typography, Alert } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { Capacitor } from "@capacitor/core";
import { App as NativeApp } from "@capacitor/app";
import EffectsToggle from "../components/EffectsToggle";
import { DAILY_QUESTIONS, getDailyRecord, getMarks, getStreak, getToday } from "../utilities/daily";
import { getLanguage, setLanguage } from "../i18n/language";
import { strings } from "../i18n/strings";
import { gameModes } from "../utilities/gameModes";
import crown from '../assets/crown.png'

const HomeButton: React.FC<ButtonProps & { wide?: boolean }> = ({ wide, ...props }) => (
    <Button
        variant="contained"
        {...props}
        sx={{
            gridColumn: wide ? 'span 2' : undefined,
            color: 'white',
            paddingX: '4px',
            whiteSpace: 'nowrap'
        }}
    />
);

const Home: React.FC = () => {
    const t = strings();
    const navigate = useNavigate();
    const [closeAttempted, setCloseAttempted] = useState(false);

    const daily = getDailyRecord();
    const dailyDone = getMarks(daily, getToday()).length >= DAILY_QUESTIONS;
    const streak = getStreak(daily, getToday());

    const handleCloseGame = () => {
        if (Capacitor.isNativePlatform()) {
            NativeApp.exitApp();
            return;
        }
        window.open("", "_self");
        window.close();
        // If window.close() doesn't work, we show a message.
        setCloseAttempted(true);
    }

    return (
        <Container
            sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "100%",
                paddingY: "16px",
            }}

        >
            <Stack spacing={2} alignItems="center">
                <Typography variant="h4">Capital King</Typography>
                <img src={crown} alt="" style={{ maxHeight: '22vh', objectFit: 'contain' }} />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', width: '320px', maxWidth: '100%' }}>
                    <HomeButton wide color="success" onClick={() => navigate("/daily")}>
                        {t.dailyChallenge}{dailyDone ? ' ✓' : ''}{streak > 0 ? ` 🔥 ${streak}` : ''}
                    </HomeButton>
                    {gameModes.map((mode, index) => (
                        <HomeButton
                            key={mode.id}
                            wide={index === gameModes.length - 1 && index % 2 === 0}
                            onClick={() => navigate(`/game/${mode.id}`)}
                        >
                            {mode.name}
                        </HomeButton>
                    ))}
                    <HomeButton wide color="secondary" onClick={() => navigate("/custom")}>
                        {t.practiceAndCustom}
                    </HomeButton>
                    <HomeButton color="secondary" onClick={() => navigate("/high-scores")}>
                        {t.highScoresButton}
                    </HomeButton>
                    <HomeButton color="secondary" onClick={() => navigate("/achievements")}>
                        {t.achievements}
                    </HomeButton>
                </div>
                <Stack direction="row" spacing={2}>
                    <EffectsToggle />
                    <Button onClick={() => setLanguage(getLanguage() === 'sr' ? 'en' : 'sr')}>{t.otherLanguage}</Button>
                    <Button onClick={handleCloseGame}>{t.closeGame}</Button>
                </Stack>
                {closeAttempted && (
                    <Alert severity="info" sx={{ position: 'absolute' }}>
                        {t.closeTab}
                    </Alert>
                )}
            </Stack>
        </Container>
    );
};

export default Home;
