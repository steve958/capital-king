import React, { useState } from "react";
import { Button, Container, Stack, Typography, Alert } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { Capacitor } from "@capacitor/core";
import { App as NativeApp } from "@capacitor/app";
import EffectsToggle from "../components/EffectsToggle";
import { gameModes } from "../utilities/gameModes";
import crown from '../assets/crown.png'

const Home: React.FC = () => {
    const navigate = useNavigate();
    const [closeAttempted, setCloseAttempted] = useState(false);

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
                <img src={crown} alt="" />
                {gameModes.map((mode) => (
                    <Button
                        key={mode.id}
                        variant="contained"
                        color="primary"
                        onClick={() => navigate(`/game/${mode.id}`)}
                        sx={{ width: '220px' }}
                    >
                        {mode.name}
                    </Button>
                ))}
                <Button
                    sx={{ color: 'white', width: '220px' }}
                    variant="contained"
                    color="secondary"
                    onClick={() => navigate("/custom")}
                >
                    Practice & Custom
                </Button>
                <Stack direction="row" spacing={2}>
                    <Button
                        sx={{ color: 'white' }}
                        variant="contained"
                        color="secondary"
                        onClick={() => navigate("/high-scores")}
                    >
                        High Scores
                    </Button>
                    <Button
                        sx={{ color: 'white' }}
                        variant="contained"
                        color="secondary"
                        onClick={handleCloseGame}
                    >
                        Close Game
                    </Button>
                </Stack>
                <EffectsToggle />
                {closeAttempted && (
                    <Alert severity="info" sx={{ position: 'absolute' }}>
                        If the game did not close automatically, please close the browser tab manually.
                    </Alert>
                )}
            </Stack>
        </Container>
    );
};

export default Home;
