import React, { useState } from "react";
import { Alert, Button, ButtonBase, Card, IconButton, Stack, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import EmojiEventsIcon from "@mui/icons-material/EmojiEventsOutlined";
import MenuBookIcon from "@mui/icons-material/MenuBookOutlined";
import PlayArrowIcon from "@mui/icons-material/PlayArrowRounded";
import StarIcon from "@mui/icons-material/StarBorderRounded";
import { useNavigate } from "react-router-dom";
import { Capacitor } from "@capacitor/core";
import { App as NativeApp } from "@capacitor/app";
import Crown from "../components/Crown";
import EffectsToggle from "../components/EffectsToggle";
import Globe from "../components/Globe";
import { getLanguage, setLanguage } from "../i18n/language";
import { strings } from "../i18n/strings";
import { DAILY_QUESTIONS, getDailyRecord, getMarks, getStreak, getToday } from "../utilities/daily";
import { GameModeId, getGameMode } from "../utilities/gameModes";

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

    const modeButton = (id: GameModeId, label: string) => (
        <Button
            variant="contained"
            aria-label={getGameMode(id).name}
            onClick={() => navigate(`/game/${id}`)}
            sx={{ flex: '1 1 auto', minWidth: 0, paddingX: '6px', fontSize: 'min(1rem, 4.2vw)' }}
        >
            {label}
        </Button>
    );

    const tile = (title: string, chooseId: GameModeId, typeId: GameModeId, delay: string) => (
        <Card className="rise" style={{ flex: 1, minWidth: 0, padding: '14px 10px', animationDelay: delay }}>
            <Typography component="h2" sx={{ fontSize: '1.3rem', fontWeight: 600, lineHeight: 1, margin: '0 4px 12px' }}>{title}</Typography>
            <Stack direction="row" spacing={0.75}>
                {modeButton(chooseId, t.choose)}
                {modeButton(typeId, t.type)}
            </Stack>
        </Card>
    );

    const link = (path: string, label: string, icon: React.ReactNode) => (
        <ButtonBase
            onClick={() => navigate(path)}
            sx={{ flex: 1, minWidth: 0, minHeight: '56px', flexDirection: 'column', gap: '4px', borderRadius: '16px', fontFamily: 'inherit', fontSize: '.9rem', fontWeight: 500 }}
        >
            {icon}
            {label}
        </ButtonBase>
    );

    return (
        <main className="home" style={{ paddingTop: '12px', paddingBottom: '8px' }}>
            <Stack direction="row" sx={{ alignItems: 'center' }}>
                <Button
                    onClick={() => setLanguage(getLanguage() === 'sr' ? 'en' : 'sr')}
                    sx={{ backgroundColor: 'background.paper', paddingX: '18px', marginRight: 'auto' }}
                >
                    {t.otherLanguage}
                </Button>
                <EffectsToggle />
                <IconButton color="inherit" onClick={handleCloseGame} aria-label={t.closeGame}>
                    <CloseIcon />
                </IconButton>
            </Stack>

            <div className="home-sky">
                <Crown className="float" />
                <Globe />
                <Typography component="h1" sx={{ fontSize: 'min(3.1rem, 13.5vw)', fontWeight: 700, lineHeight: 1, marginTop: '24px', color: 'white' }}>
                    Capital King
                </Typography>
            </div>

            <Button
                variant="contained"
                color="secondary"
                className="rise"
                onClick={() => navigate("/daily")}
                sx={{ justifyContent: 'space-between', textAlign: 'left', padding: '10px 20px', lineHeight: 1.3 }}
            >
                <span>
                    <span style={{ display: 'block', fontSize: '1.35rem', fontWeight: 700 }}>{t.dailyChallenge}</span>
                    <span style={{ fontSize: '.95rem', fontWeight: 500 }}>
                        {dailyDone ? `✓ ${t.dailyDone}` : t.dailyInfo}{streak > 0 && ` · ${t.streak(streak)}`}
                    </span>
                </span>
                <PlayArrowIcon fontSize="large" />
            </Button>
            <Stack direction="row" spacing={1.5}>
                {tile(t.capitalsTile, 'capitals', 'capitals-typed', '.06s')}
                {tile(t.flagsTile, 'flags', 'flags-typed', '.12s')}
            </Stack>
            <Card className="rise" style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 10px', animationDelay: '.18s' }}>
                <Typography component="h2" sx={{ flex: 1, fontSize: '1.3rem', fontWeight: 600, lineHeight: 1, marginLeft: '4px' }}>{t.mapTile}</Typography>
                {modeButton('map', t.choose)}
                {modeButton('map-typed', t.type)}
            </Card>
            <Button
                className="rise"
                style={{ animationDelay: '.24s' }}
                onClick={() => navigate('/game/countries')}
                sx={{ minHeight: '52px', fontSize: '1.15rem', backgroundColor: 'background.paper' }}
            >
                {t.modes.countries}
            </Button>
            <Stack direction="row" component="nav">
                {link('/custom', t.practice, <MenuBookIcon />)}
                {link('/high-scores', t.highScoresButton, <EmojiEventsIcon />)}
                {link('/achievements', t.achievements, <StarIcon />)}
            </Stack>

            {closeAttempted && <Alert severity="info">{t.closeTab}</Alert>}
        </main>
    );
};

export default Home;
