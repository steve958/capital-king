// Game.tsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@mui/material";
import { useParams, useSearchParams } from "react-router-dom";
import Header from "../components/Header";
import CountryCard from "../components/CountryCard";
import GameResult from "../components/GameResult";
import QuestionTimer from "../components/QuestionTimer";
import ScoreSnackbar from "../components/ScoreSnackbar";
import TransitionWrapper from "../components/TransitionWrapper";
import TypedAnswerCard from "../components/TypedAnswerCard";
import { useGameLogic } from "../hooks/useGameLogic";
import { continents, Country, loadCountries } from "../utilities/dataLoader";
import { playEffect } from "../utilities/effects";
import { GameMode, getGameMode } from "../utilities/gameModes";

interface GameProps {
    mode: GameMode;
    practice: boolean;
    ranked: boolean;
    questions: Country[];
    onPlayAgain: () => void;
    onRepeat: (countries: Country[]) => void;
}

const Game: React.FC<GameProps> = ({ mode, practice, ranked, questions, onPlayAgain, onRepeat }) => {
    const [rules] = useState({ questions, allCountries: loadCountries(), mode, practice });
    const {
        currentCountry,
        options,
        score,
        finished,
        winner,
        missed,
        usedCountries,
        answered,
        answeredCorrectly,
        wrongAnswer,
        submitAnswer,
        nextQuestion,
        timeUp,
        finish,
    } = useGameLogic(rules);

    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [transitionIn, setTransitionIn] = useState(true);
    const [loadedFlag, setLoadedFlag] = useState('');
    const mistakeTime = useRef(0);

    useEffect(() => {
        if (finished) {
            if (winner) playEffect('win');
            else if (!practice) playEffect('wrong');
        } else if (answered) {
            playEffect(answeredCorrectly ? 'correct' : 'wrong');
        }
    }, [finished, winner, practice, answered, answeredCorrectly]);

    if (finished) {
        return (
            <GameResult
                mode={mode}
                practice={practice}
                ranked={ranked}
                score={score}
                answeredCount={usedCountries.size}
                winner={winner}
                lastCountry={winner || practice ? undefined : currentCountry}
                wrongAnswer={wrongAnswer}
                missed={missed}
                onPlayAgain={onPlayAgain}
                onRepeatMissed={() => onRepeat(missed)}
            />
        );
    }

    // Only until the first question is picked, right after the first render
    if (!currentCountry) return null;

    const handleAnswer = (answer: string) => {
        if (answered) return; // ignore extra taps while the next question loads
        submitAnswer(answer);
        if (!mode.isCorrect(currentCountry, answer)) {
            mistakeTime.current = Date.now();
        } else if (!mode.typed) {
            setSnackbarOpen(true);
            setTransitionIn(false);
            setTimeout(() => setTransitionIn(true), 1100);
        }
    };

    const handleNext = () => {
        // A double tap on the answer shouldn't skip past the correction
        if (Date.now() - mistakeTime.current > 500) nextQuestion();
    };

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
    const timerOrFinish = practice ? (
        <div style={{ textAlign: 'center' }}>
            <Button onClick={finish}>Finish practice</Button>
        </div>
    ) : timer;

    return (
        <>
            <Header
                title={practice ? `Practice: ${mode.shortName}` : mode.name}
                progress={{ current: usedCountries.size, total: questions.length }}
            />
            {mode.typed ? (
                <>
                    {/* Always takes up its space, so the card below doesn't jump */}
                    <div style={{ height: '48px' }}>{timerOrFinish}</div>
                    <TypedAnswerCard
                        country={currentCountry.country_name}
                        flagUrl={currentCountry.flag}
                        result={!answered ? undefined : answeredCorrectly ? 'correct' : 'wrong'}
                        canSkip={practice}
                        onSubmit={handleAnswer}
                        onNext={handleNext}
                        onFlagLoad={handleFlagLoad}
                    />
                </>
            ) : (
                <TransitionWrapper inProp={transitionIn}>
                    <CountryCard
                        country={currentCountry.country_name}
                        hideCountry={mode.guessCountry}
                        options={options}
                        correctOption={answered ? mode.getAnswer(currentCountry) : undefined}
                        wrongOption={wrongAnswer}
                        onSelect={handleAnswer}
                        onNext={handleNext}
                        flagUrl={currentCountry.flag}
                        onFlagLoad={handleFlagLoad}
                    />
                    {timerOrFinish}
                </TransitionWrapper>
            )}

            <ScoreSnackbar
                open={snackbarOpen}
                message={`Score: ${score}`}
                onClose={() => setSnackbarOpen(false)}
            />
        </>
    );
};

/** Reads the game from the URL, e.g. /game/flags?continent=Europe&practice=1, and restarts it for each round. */
const GamePage: React.FC = () => {
    const mode = getGameMode(useParams().mode);
    const [searchParams] = useSearchParams();
    const practice = searchParams.get('practice') === '1';
    const continent = continents.find((c) => c === searchParams.get('continent'));
    const [round, setRound] = useState<{ number: number; repeat?: Country[] }>({ number: 0 });

    const questions = useMemo(
        () => round.repeat ?? loadCountries().filter((c) => !continent || c.continent === continent),
        [round, continent]
    );

    return (
        <Game
            key={`${mode.id} ${continent} ${practice} ${round.number}`}
            mode={mode}
            practice={practice}
            ranked={!practice && !continent}
            questions={questions}
            onPlayAgain={() => setRound({ number: round.number + 1 })}
            onRepeat={(countries) => setRound({ number: round.number + 1, repeat: countries })}
        />
    );
};

export default GamePage;
