import React, { useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import GameResult from "../components/GameResult";
import QuizGame from "../components/QuizGame";
import { strings } from "../i18n/strings";
import { continents, Country, loadCountries } from "../utilities/dataLoader";
import { getGameMode } from "../utilities/gameModes";

/** Reads the game from the URL, e.g. /game/flags?continent=Europe&practice=1, and restarts it for each round. */
const Game: React.FC = () => {
    const mode = getGameMode(useParams().mode);
    const [searchParams] = useSearchParams();
    const practice = searchParams.get('practice') === '1';
    const continent = continents.find((c) => c === searchParams.get('continent'));
    const [round, setRound] = useState<{ number: number; repeat?: Country[] }>({ number: 0 });

    return (
        <QuizGame
            key={`${mode.id} ${continent} ${practice} ${round.number}`}
            title={practice ? strings().practiceTitle(mode.name) : mode.name}
            rules={{
                mode,
                questions: round.repeat ?? loadCountries().filter((c) => !continent || c.continent === continent),
                timed: !practice,
                mistakesEndGame: !practice
            }}
            renderResult={(state) => (
                <GameResult
                    mode={mode}
                    state={state}
                    practice={practice}
                    continent={continent}
                    onPlayAgain={() => setRound({ number: round.number + 1 })}
                    onRepeat={(countries) => setRound({ number: round.number + 1, repeat: countries })}
                />
            )}
        />
    );
};

export default Game;
