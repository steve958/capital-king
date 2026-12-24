import { useCallback, useEffect, useRef, useState } from 'react'
import { Country } from '../utilities/dataLoader'
import { GameMode } from '../utilities/gameModes'
import { shuffleArray } from '../utilities/shuffleArray'

const NEXT_QUESTION_DELAY_MS = 1000

interface GameRules {
    /** The countries to ask about */
    questions: Country[]
    /** The countries wrong options can come from */
    allCountries: Country[]
    mode: GameMode
    /** Mistakes don't end the game */
    practice: boolean
}

interface GameState {
    currentCountry?: Country
    options: string[]
    score: number
    usedCountries: Set<string>
    /** The current question was answered: a correct answer leads to the next one, a mistake waits for the player */
    answered: boolean
    /** The wrong answer given to the current question */
    wrongAnswer?: string
    /** Countries answered wrong in practice */
    missed: Country[]
    finished: boolean
    winner: boolean
}

const initialState: GameState = {
    currentCountry: undefined,
    options: [],
    score: 0,
    usedCountries: new Set(),
    answered: false,
    wrongAnswer: undefined,
    missed: [],
    finished: false,
    winner: false
}

/** The correct answer and three wrong ones, from the same continent where possible, in random order. */
function createOptions(country: Country, { allCountries, mode }: GameRules): string[] {
    const others = shuffleArray(allCountries.filter(c => c.country_name !== country.country_name))
    const distractors = [
        ...others.filter(c => c.continent === country.continent),
        ...others.filter(c => c.continent !== country.continent)
    ].slice(0, 3)

    return shuffleArray([country, ...distractors].map(mode.getAnswer))
}

function withNextQuestion(state: GameState, rules: GameRules): GameState {
    if (state.finished) return state

    const available = rules.questions.filter(c => !state.usedCountries.has(c.country_name))
    if (available.length === 0) {
        return { ...state, finished: true, winner: state.missed.length === 0 }
    }

    const country = available[Math.floor(Math.random() * available.length)]
    return {
        ...state,
        currentCountry: country,
        options: rules.mode.typed ? [] : createOptions(country, rules),
        answered: false,
        wrongAnswer: undefined
    }
}

function withAnswer(state: GameState, answer: string, { mode, practice }: GameRules): GameState {
    const country = state.currentCountry
    // Extra taps on a question that is already answered must not count
    if (!country || state.answered || state.finished) return state

    const correct = mode.isCorrect(country, answer)
    if (!correct && !practice) {
        return { ...state, wrongAnswer: answer, finished: true }
    }
    return {
        ...state,
        score: correct ? state.score + 1 : state.score,
        usedCountries: new Set(state.usedCountries).add(country.country_name),
        missed: correct ? state.missed : [...state.missed, country],
        wrongAnswer: correct ? undefined : answer,
        answered: true
    }
}

/** The rules must stay the same object for the whole game. */
export function useGameLogic(rules: GameRules) {
    const [gameState, setGameState] = useState<GameState>(initialState)
    const { answered, currentCountry, wrongAnswer } = gameState
    const answeredCorrectly = answered && wrongAnswer === undefined
    const started = useRef(false)

    // Every update below works from the latest state, never from an earlier render's copy.
    useEffect(() => {
        if (started.current) return
        started.current = true
        setGameState(prev => withNextQuestion(prev, rules))
    }, [rules])

    useEffect(() => {
        if (!answeredCorrectly) return
        const timer = setTimeout(
            () => setGameState(prev => withNextQuestion(prev, rules)),
            NEXT_QUESTION_DELAY_MS
        )
        return () => clearTimeout(timer)
    }, [answeredCorrectly, rules])

    const submitAnswer = useCallback((answer: string) => {
        // An answer given just as the question changes must not count for the new one
        setGameState(prev => prev.currentCountry === currentCountry ? withAnswer(prev, answer, rules) : prev)
    }, [currentCountry, rules])

    /** Moves on after a mistake in practice. */
    const nextQuestion = useCallback(() => {
        setGameState(prev => prev.answered && prev.wrongAnswer !== undefined ? withNextQuestion(prev, rules) : prev)
    }, [rules])

    /** Ends the game because the player did not answer in time. */
    const timeUp = useCallback(() => {
        setGameState(prev => prev.answered || prev.finished ? prev : { ...prev, finished: true })
    }, [])

    /** Ends practice early. */
    const finish = useCallback(() => {
        setGameState(prev => ({ ...prev, finished: true }))
    }, [])

    return {
        ...gameState,
        answeredCorrectly,
        submitAnswer,
        nextQuestion,
        timeUp,
        finish
    }
}
