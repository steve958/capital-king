import React, { useEffect, useRef, useState } from 'react'
import { Button } from '@mui/material'
import { GameRules, GameState, useGameLogic } from '../hooks/useGameLogic'
import { strings } from '../i18n/strings'
import { playEffect } from '../utilities/effects'
import CountryCard from './CountryCard'
import Header from './Header'
import QuestionTimer from './QuestionTimer'
import ScoreSnackbar from './ScoreSnackbar'
import TransitionWrapper from './TransitionWrapper'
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

    const [snackbarOpen, setSnackbarOpen] = useState(false)
    const [transitionIn, setTransitionIn] = useState(true)
    const [loadedFlag, setLoadedFlag] = useState('')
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
        if (!mode.typed && mode.isCorrect(currentCountry, answer)) {
            setSnackbarOpen(true)
            setTransitionIn(false)
            setTimeout(() => setTransitionIn(true), 1100)
        }
    }

    const handleNext = () => {
        // A double tap on the answer shouldn't skip past the correction
        if (Date.now() - mistakeTime.current > 500) nextQuestion()
    }

    const handleFlagLoad = () => setLoadedFlag(currentCountry.flag)

    // When the flag is the question, the clock waits until it can be seen
    const canStartTimer = mode.flag !== 'question' || loadedFlag === currentCountry.flag
    const timerOrFinish = timed ? !result && canStartTimer && (
        <QuestionTimer
            key={currentCountry.country_name}
            seconds={mode.secondsPerQuestion}
            compact={mode.typed}
            onTimeUp={() => submitAnswer(undefined)}
        />
    ) : (
        <div style={{ textAlign: 'center' }}>
            <Button onClick={finish}>{strings().finishPractice}</Button>
        </div>
    )

    return (
        <>
            <Header title={title} progress={{ current: marks.length, total: questions.length }} />
            {mode.typed ? (
                <>
                    {/* Always takes up its space, so the card below doesn't jump */}
                    <div style={{ height: '48px' }}>{timerOrFinish}</div>
                    <TypedAnswerCard
                        mode={mode}
                        country={currentCountry}
                        result={result}
                        canSkip={!mistakesEndGame}
                        onSubmit={handleAnswer}
                        onNext={handleNext}
                        onFlagLoad={handleFlagLoad}
                    />
                </>
            ) : (
                <TransitionWrapper inProp={transitionIn}>
                    <CountryCard
                        mode={mode}
                        country={currentCountry}
                        options={options}
                        result={result}
                        givenAnswer={givenAnswer}
                        onSelect={handleAnswer}
                        onNext={handleNext}
                        onFlagLoad={handleFlagLoad}
                    />
                    {timerOrFinish}
                </TransitionWrapper>
            )}

            <ScoreSnackbar
                open={snackbarOpen}
                message={strings().scoreMessage(marks.filter(Boolean).length)}
                onClose={() => setSnackbarOpen(false)}
            />
        </>
    )
}

export default QuizGame
