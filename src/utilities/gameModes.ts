import { Country } from './dataLoader'
import { isCountryAnswer } from './countryAnswers'

export type GameModeId = 'capitals' | 'flags' | 'flags-typed'

export interface GameMode {
    id: GameModeId
    /** Button text on Home */
    name: string
    /** Tab text on High Scores */
    shortName: string
    secondsPerQuestion: number
    /** Whether the player types the answer instead of choosing from four options */
    typed: boolean
    /** Whether the country's name is the answer, and so must stay hidden */
    guessCountry: boolean
    /** Firestore collection. Each mode has its own, so app versions that only know "scores" keep working. */
    scoresCollection: string
    getAnswer: (country: Country) => string
    isCorrect: (country: Country, answer: string) => boolean
}

export const gameModes: GameMode[] = [
    {
        id: 'capitals',
        name: 'Capitals',
        shortName: 'Capitals',
        secondsPerQuestion: 5,
        typed: false,
        guessCountry: false,
        scoresCollection: 'scores',
        getAnswer: country => country.capital_city,
        isCorrect: (country, answer) => answer === country.capital_city
    },
    {
        id: 'flags',
        name: 'Flags: Choose',
        shortName: 'Flags: Choose',
        secondsPerQuestion: 5,
        typed: false,
        guessCountry: true,
        scoresCollection: 'scores_flags',
        getAnswer: country => country.country_name,
        isCorrect: (country, answer) => answer === country.country_name
    },
    {
        id: 'flags-typed',
        name: 'Flags: Type (hard)',
        shortName: 'Flags: Type',
        secondsPerQuestion: 15,
        typed: true,
        guessCountry: true,
        scoresCollection: 'scores_flags_typed',
        getAnswer: country => country.country_name,
        isCorrect: isCountryAnswer
    }
]

/** Finds a mode by the ID in a URL, falling back to the capitals quiz. */
export function getGameMode(id: string | null | undefined): GameMode {
    return gameModes.find(mode => mode.id === id) ?? gameModes[0]
}
