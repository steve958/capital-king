import { strings } from '../i18n/strings'
import { isCapitalAnswer, isCountryAnswer, isFlagAnswer } from './answers'
import { getCapitalName, getCountryName } from './countryNames'
import { Country } from './dataLoader'

export type GameModeId = 'capitals' | 'capitals-typed' | 'flags' | 'flags-typed' | 'map' | 'map-typed' | 'countries'

export interface GameMode {
    id: GameModeId
    name: string
    /** A line above the question */
    getLabel?: () => string
    getQuestion: (country: Country) => string
    /** Whether the flag is what the player must recognise, just decoration, or left out because it gives the answer away */
    flag: 'question' | 'shown' | 'hidden'
    /** Whether the player must recognise the country on a map */
    map?: boolean
    secondsPerQuestion: number
    /** Whether the player types the answer instead of choosing from four options */
    typed: boolean
    /** Firestore collection, also listed in firestore.rules. The capitals quiz uses "scores", the only one that version 1 of the website knows. */
    scoresCollection: string
    getAnswer: (country: Country) => string
    isCorrect: (country: Country, answer: string) => boolean
}

// The names are getters, so that they follow the language
export const gameModes: GameMode[] = [
    {
        id: 'capitals',
        get name() { return strings().modes.capitals },
        getLabel: () => strings().capitalLabel,
        getQuestion: getCountryName,
        flag: 'shown',
        secondsPerQuestion: 5,
        typed: false,
        scoresCollection: 'scores',
        getAnswer: getCapitalName,
        isCorrect: (country, answer) => answer === getCapitalName(country)
    },
    {
        id: 'capitals-typed',
        get name() { return strings().modes.capitalsTyped },
        getQuestion: getCountryName,
        flag: 'shown',
        secondsPerQuestion: 15,
        typed: true,
        scoresCollection: 'scores_capitals_typed',
        getAnswer: getCapitalName,
        isCorrect: isCapitalAnswer
    },
    {
        id: 'flags',
        get name() { return strings().modes.flags },
        getQuestion: () => strings().whichCountry,
        flag: 'question',
        secondsPerQuestion: 5,
        typed: false,
        scoresCollection: 'scores_flags',
        getAnswer: getCountryName,
        isCorrect: (country, answer) => answer === getCountryName(country)
    },
    {
        id: 'flags-typed',
        get name() { return strings().modes.flagsTyped },
        getQuestion: () => strings().whichCountry,
        flag: 'question',
        secondsPerQuestion: 15,
        typed: true,
        scoresCollection: 'scores_flags_typed',
        getAnswer: getCountryName,
        isCorrect: isFlagAnswer
    },
    {
        id: 'map',
        get name() { return strings().modes.map },
        getQuestion: () => strings().whichCountry,
        flag: 'hidden',
        map: true,
        secondsPerQuestion: 8,
        typed: false,
        scoresCollection: 'scores_map',
        getAnswer: getCountryName,
        isCorrect: (country, answer) => answer === getCountryName(country)
    },
    {
        id: 'map-typed',
        get name() { return strings().modes.mapTyped },
        getQuestion: () => strings().whichCountry,
        flag: 'hidden',
        map: true,
        secondsPerQuestion: 15,
        typed: true,
        scoresCollection: 'scores_map_typed',
        getAnswer: getCountryName,
        isCorrect: isCountryAnswer
    },
    {
        id: 'countries',
        get name() { return strings().modes.countries },
        getQuestion: () => strings().whichCountryCapital,
        flag: 'hidden',
        secondsPerQuestion: 5,
        typed: false,
        scoresCollection: 'scores_countries',
        getAnswer: getCountryName,
        isCorrect: (country, answer) => answer === getCountryName(country)
    }
]

/** Whether the question is a picture, a flag or a map, which has to load before the player can answer. */
export function isPictureQuestion(mode: GameMode): boolean {
    return mode.flag === 'question' || mode.map === true
}

/** Finds a mode by the ID in a URL, falling back to the capitals quiz. */
export function getGameMode(id: string | null | undefined): GameMode {
    return gameModes.find(mode => mode.id === id) ?? gameModes[0]
}
