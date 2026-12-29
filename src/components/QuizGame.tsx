import React, { useEffect, useRef, useState } from 'react'
import { Button, Stack } from '@mui/material'
import { GameRules, GameState, useGameLogic } from '../hooks/useGameLogic'
import { strings } from '../i18n/strings'
import { playEffect } from '../utilities/effects'
import { Clock } from '../utilities/clock'
import { isPictureQuestion } from '../utilities/gameModes'
import CountryCard from './CountryCard'
import Globe from './Globe'
import Header from './Header'
import QuestionTimer from './QuestionTimer'
import TypedAnswerCard from './TypedAnswerCard'

interface QuizGameProps {
    title: string
    /** Read once. Change the key to start another game. */
    rules: GameRules
    /** Called after every answer */
    onMarks?: (marks: boolean[]) => void
    renderResult: (state: GameState) => React.ReactNode
}

/** Plays one game, whatever its rules, and then shows its result. */
const QuizGame: React.FC<QuizGameProps> = ({ title, rules: initialRules, onMarks, renderResult }) => {
    const [rules] = useState(initialRules)
    const { mode, questions, timed, mistakesEndGame } = rules
    const { gameState, submitAnswer, nextQuestion, finish } = useGameLogic(rules)
    const { currentCountry, options, marks, result, givenAnswer, finished, winner } = gameState

    const [loadedCountry, setLoadedCountry] = useState('')
    const mistakeTime = useRef(0)

    useEffect(() => {
        if (result) playEffect(result)
        if (result === 'wrong') mistakeTime.current = Date.now()
    }, [result])

    useEffect(() => {
        if (finished && winner) playEffect('win')
    }, [finished, winner])

    useEffect(() => {
        onMarks?.(marks)
        // Only when there is a new answer
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [marks])

    if (finished) return renderResult(gameState)

    // Only until the first question is picked, right after the first render
    if (!currentCountry) return null

    const handleAnswer = (answer: string) => {
        if (result) return // ignore extra taps while the next question loads
        submitAnswer(answer)
    }

    const handleNext = () => {
        // A double tap on the answer shouldn't skip past the correction
        if (Date.now() - mistakeTime.current > 500) nextQuestion()
    }

    const handlePictureLoad = () => setLoadedCountry(currentCountry.country_name)

    // When a flag or map is the question, the clock waits until it can be seen
    const canStart = !isPictureQuestion(mode) || loadedCountry === currentCountry.country_name
    const clock: Clock = !timed ? 'none' : result ? 'stopped' : canStart ? 'running' : 'waiting'
    const timer = clock === 'running' && (
        <QuestionTimer
            key={currentCountry.country_name}
            seconds={mode.secondsPerQuestion}
            onTimeUp={() => submitAnswer(undefined)}
        />
    )
    const t = strings()

    return (
        <>
            <Header title={title} progress={{ current: marks.length, total: questions.length }} />
            {!mode.typed && <div className="quiz-globe"><Globe /></div>}
            <main className={mistakesEndGame ? 'quiz' : 'quiz with-actions'} style={{ paddingTop: '12px', paddingBottom: '16px' }}>
                {mode.typed ? (
                    <TypedAnswerCard
                        mode={mode}
                        country={currentCountry}
                        result={result}
                        canSkip={!mistakesEndGame}
                        clock={clock}
                        timer={timer}
                        onSubmit={handleAnswer}
                        onNext={handleNext}
                        onPictureLoad={handlePictureLoad}
                    />
                ) : (
                    <CountryCard
                        key={currentCountry.country_name}
                        mode={mode}
                        country={currentCountry}
                        options={options}
                        result={result}
                        givenAnswer={givenAnswer}
                        clock={clock}
                        timer={timer}
                        onSelect={handleAnswer}
                        onPictureLoad={handlePictureLoad}
                    />
                )}
                {/* Always takes up its space, so nothing jumps when "Next" appears */}
                {!mistakesEndGame && (
                    <Stack direction="row" spacing={1} sx={{ height: '48px', marginTop: '12px', justifyContent: 'center' }}>
                        {!timed && <Button onClick={finish}>{t.finishPractice}</Button>}
                        {!mode.typed && result === 'wrong' && (
                            <Button variant="contained" color="secondary" className="pop" onClick={handleNext} sx={{ flexGrow: 1 }}>
                                {givenAnswer === undefined ? t.timeUpNext : t.next}
                            </Button>
                        )}
                    </Stack>
                )}
            </main>
        </>
    )
}

export default QuizGame
