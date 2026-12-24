import { useCallback, useEffect, useRef, useState } from 'react'
import { Country } from '../utilities/dataLoader'
import { shuffleArray } from '../utilities/shuffleArray'

const NEXT_QUESTION_DELAY_MS = 1000

interface GameState {
    currentCountry?: Country
    options: string[]
    score: number
    usedCountries: Set<string>
    /** The current question was answered correctly and the next one is on its way */
    answered: boolean
    finished: boolean
    winner: boolean
}

const initialState: GameState = {
    currentCountry: undefined,
    options: [],
    score: 0,
    usedCountries: new Set(),
    answered: false,
    finished: false,
    winner: false
}

/** The correct capital and three wrong ones, from the same continent where possible, in random order. */
function createOptions(country: Country, countries: Country[]): string[] {
    const others = shuffleArray(countries.filter(c => c.country_name !== country.country_name))
    const distractors = [
        ...others.filter(c => c.continent === country.continent),
        ...others.filter(c => c.continent !== country.continent)
    ].slice(0, 3)

    return shuffleArray([country, ...distractors].map(c => c.capital_city))
}

function withNextQuestion(state: GameState, countries: Country[]): GameState {
    const available = countries.filter(c => !state.usedCountries.has(c.country_name))
    if (available.length === 0) {
        // All guessed correctly
        return { ...state, finished: true, winner: true }
    }

    const country = available[Math.floor(Math.random() * available.length)]
    return {
        ...state,
        currentCountry: country,
        options: createOptions(country, countries),
        answered: false
    }
}

function withAnswer(state: GameState, capital: string): GameState {
    // Extra taps on a question that is already answered must not count
    if (!state.currentCountry || state.answered || state.finished) return state

    if (capital !== state.currentCountry.capital_city) {
        return { ...state, finished: true }
    }
    return {
        ...state,
        score: state.score + 1,
        usedCountries: new Set(state.usedCountries).add(state.currentCountry.country_name),
        answered: true
    }
}

export function useGameLogic(countries: Country[]) {
    const [gameState, setGameState] = useState<GameState>(initialState)
    const { answered } = gameState
    const started = useRef(false)

    // Every update below works from the latest state, never from an earlier render's copy.
    useEffect(() => {
        if (started.current || countries.length === 0) return
        started.current = true
        setGameState(prev => withNextQuestion(prev, countries))
    }, [countries])

    useEffect(() => {
        if (!answered) return
        const timer = setTimeout(
            () => setGameState(prev => withNextQuestion(prev, countries)),
            NEXT_QUESTION_DELAY_MS
        )
        return () => clearTimeout(timer)
    }, [answered, countries])

    const selectCapital = useCallback((capital: string) => {
        setGameState(prev => withAnswer(prev, capital))
    }, [])

    /** Ends the game because the player did not answer in time. */
    const timeUp = useCallback(() => {
        setGameState(prev => prev.answered || prev.finished ? prev : { ...prev, finished: true })
    }, [])

    return {
        ...gameState,
        totalCountries: countries.length,
        selectCapital,
        timeUp
    }
}
