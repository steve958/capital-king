import { Country } from './dataLoader'
import { isCapitalAnswer, isCountryAnswer } from './answers'

export type GameModeId = 'capitals' | 'capitals-typed' | 'flags' | 'flags-typed' | 'countries'

export interface GameMode {
    id: GameModeId
    name: string
    /** The text above the flag or the options */
    getQuestion: (country: Country) => string
    /** Whether the flag is what the player must recognise, just decoration, or left out because it gives the answer away */
    flag: 'question' | 'shown' | 'hidden'
    secondsPerQuestion: number
    /** Whether the player types the answer instead of choosing from four options */
    typed: boolean
    /** Firestore collection, also listed in firestore.rules. The capitals quiz uses "scores", the only one that version 1 of the website knows. */
    scoresCollection: string
    getAnswer: (country: Country) => string
    isCorrect: (country: Country, answer: string) => boolean
}

export const gameModes: GameMode[] = [
    {
        id: 'capitals',
        name: 'Capitals: Choose',
        getQuestion: country => country.country_name,
        flag: 'shown',
        secondsPerQuestion: 5,
        typed: false,
        scoresCollection: 'scores',
        getAnswer: country => country.capital_city,
        isCorrect: (country, answer) => answer === country.capital_city
    },
    {
        id: 'capitals-typed',
        name: 'Capitals: Type',
        getQuestion: country => country.country_name,
        flag: 'shown',
        secondsPerQuestion: 15,
        typed: true,
        scoresCollection: 'scores_capitals_typed',
        getAnswer: country => country.capital_city,
        isCorrect: isCapitalAnswer
    },
    {
        id: 'flags',
        name: 'Flags: Choose',
        getQuestion: () => 'Which country is this?',
        flag: 'question',
        secondsPerQuestion: 5,
        typed: false,
        scoresCollection: 'scores_flags',
        getAnswer: country => country.country_name,
        isCorrect: (country, answer) => answer === country.country_name
    },
    {
        id: 'flags-typed',
        name: 'Flags: Type',
        getQuestion: () => 'Which country is this?',
        flag: 'question',
        secondsPerQuestion: 15,
        typed: true,
        scoresCollection: 'scores_flags_typed',
        getAnswer: country => country.country_name,
        isCorrect: isCountryAnswer
    },
    {
        id: 'countries',
        name: 'Capital to Country',
        getQuestion: country => `${country.capital_city} is the capital of...`,
        flag: 'hidden',
        secondsPerQuestion: 5,
        typed: false,
        scoresCollection: 'scores_countries',
        getAnswer: country => country.country_name,
        isCorrect: (country, answer) => answer === country.country_name
    }
]

/** Finds a mode by the ID in a URL, falling back to the capitals quiz. */
export function getGameMode(id: string | null | undefined): GameMode {
    return gameModes.find(mode => mode.id === id) ?? gameModes[0]
}
