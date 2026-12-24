import { useCallback, useEffect, useRef, useState } from 'react'
import { createOptions } from '../utilities/createOptions'
import { Country, loadCountries } from '../utilities/dataLoader'
import { GameMode } from '../utilities/gameModes'

const NEXT_QUESTION_DELAY_MS = 1000

export interface GameRules {
    mode: GameMode
    /** The countries to ask about */
    questions: Country[]
    timed: boolean
    /** If not, a mistake shows the right answer and the game goes on */
    mistakesEndGame: boolean
    /** Asks the questions in the given order with these options (by country name), instead of random ones */
    fixedOptions?: Record<string, string[]>
    /** Results of the first questions, to continue an earlier game. Only with fixedOptions. */
    earlierMarks?: boolean[]
}

export interface GameState {
    currentCountry?: Country
    options: string[]
    /** Whether each question so far was answered right */
    marks: boolean[]
    usedCountries: Set<string>
    missed: Country[]
    /** What came of the current question. After a correct answer the next one follows; after a mistake the player moves on. */
    result?: 'correct' | 'wrong'
    /** The answer to the current question. Undefined if there is none yet or the time ran out. */
    givenAnswer?: string
    finished: boolean
    /** Finished without a mistake */
    winner: boolean
}

function createState({ questions, earlierMarks = [] }: GameRules): GameState {
    const earlier = questions.slice(0, earlierMarks.length)
    return {
        options: [],
        marks: earlierMarks,
        usedCountries: new Set(earlier.map(c => c.country_name)),
        missed: earlier.filter((_, index) => !earlierMarks[index]),
        finished: false,
        winner: false
    }
}

function withNextQuestion(state: GameState, { questions, mode, fixedOptions }: GameRules): GameState {
    if (state.finished) return state

    const available = questions.filter(c => !state.usedCountries.has(c.country_name))
    if (available.length === 0) {
        return { ...state, finished: true, winner: state.missed.length === 0 }
    }

    const country = available[fixedOptions ? 0 : Math.floor(Math.random() * available.length)]
    return {
        ...state,
        currentCountry: country,
        options: mode.typed ? [] : fixedOptions?.[country.country_name] ?? createOptions(country, loadCountries(), mode),
        result: undefined,
        givenAnswer: undefined
    }
}

/** Handles an answer, or undefined when the time ran out. */
function withAnswer(state: GameState, answer: string | undefined, { mode, mistakesEndGame }: GameRules): GameState {
    const country = state.currentCountry
    // Extra taps on a question that is already answered must not count
    if (!country || state.result || state.finished) return state

    const correct = answer !== undefined && mode.isCorrect(country, answer)
    return {
        ...state,
        marks: [...state.marks, correct],
        usedCountries: new Set(state.usedCountries).add(country.country_name),
        missed: correct ? state.missed : [...state.missed, country],
        result: correct ? 'correct' : 'wrong',
        givenAnswer: answer,
        finished: !correct && mistakesEndGame
    }
}

/** The rules must stay the same object for the whole game. */
export function useGameLogic(rules: GameRules) {
    const [gameState, setGameState] = useState<GameState>(() => createState(rules))
    const { currentCountry, result } = gameState
    const started = useRef(false)

    // Every update below works from the latest state, never from an earlier render's copy.
    useEffect(() => {
        if (started.current) return
        started.current = true
        setGameState(prev => withNextQuestion(prev, rules))
    }, [rules])

    useEffect(() => {
        if (result !== 'correct') return
        const timer = setTimeout(
            () => setGameState(prev => withNextQuestion(prev, rules)),
            NEXT_QUESTION_DELAY_MS
        )
        return () => clearTimeout(timer)
    }, [result, rules])

    /** Answers the current question; undefined means the time ran out. */
    const submitAnswer = useCallback((answer: string | undefined) => {
        // An answer given just as the question changes must not count for the new one
        setGameState(prev => prev.currentCountry === currentCountry ? withAnswer(prev, answer, rules) : prev)
    }, [currentCountry, rules])

    /** Moves on after a mistake. */
    const nextQuestion = useCallback(() => {
        setGameState(prev => prev.result === 'wrong' ? withNextQuestion(prev, rules) : prev)
    }, [rules])

    /** Ends practice early. */
    const finish = useCallback(() => {
        setGameState(prev => ({ ...prev, finished: true }))
    }, [])

    return { gameState, submitAnswer, nextQuestion, finish }
}
