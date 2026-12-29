import { strings } from '../i18n/strings'
import { createOptions } from './createOptions'
import { Country, loadCountries } from './dataLoader'
import { GameMode, gameModes } from './gameModes'
import { shuffleArray } from './shuffleArray'
import { readStored, writeStored } from './storage'

export const DAILY_QUESTIONS = 10

export interface DailyChallenge {
    day: number
    mode: GameMode
    questions: Country[]
    /** Options by country name */
    options: Record<string, string[]>
}

export interface DailyRecord {
    /** The last day played, and whether each of its questions so far was right */
    day: number
    marks: boolean[]
    /** Days in a row completed, up to lastCompleted */
    streak: number
    lastCompleted: number
    bestStreak: number
    /** Days completed with every answer right */
    perfectDays: number
}

/** The player's calendar day, as a number that goes up by one each day. */
export function getToday(now = new Date()): number {
    return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000
}

export function formatDay(day: number): string {
    return new Date(day * 86400000).toLocaleDateString(strings().locale, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
}

/** Random numbers that are the same for everyone with the same seed (mulberry32). */
function seededRandom(seed: number): () => number {
    let state = seed
    return () => {
        state = (state + 0x6D2B79F5) | 0
        let t = Math.imul(state ^ (state >>> 15), 1 | state)
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296
    }
}

/** The day's questions, which are the same for everyone. The quiz changes from day to day. */
export function getDailyChallenge(day: number): DailyChallenge {
    const countries = loadCountries()
    // The map quiz is left out: adding a mode changes every day's quiz, so older versions of the app would get a different one
    const modes = gameModes.filter(mode => !mode.typed && !mode.map)
    const mode = modes[day % modes.length]
    const random = seededRandom(day)
    const questions = shuffleArray(countries, random).slice(0, DAILY_QUESTIONS)
    const options = Object.fromEntries(
        questions.map(country => [country.country_name, createOptions(country, countries, mode, random)])
    )
    return { day, mode, questions, options }
}

const emptyRecord: DailyRecord = { day: 0, marks: [], streak: 0, lastCompleted: 0, bestStreak: 0, perfectDays: 0 }

export function getDailyRecord(): DailyRecord {
    try {
        return { ...emptyRecord, ...JSON.parse(readStored('daily') ?? '{}') }
    } catch {
        return emptyRecord
    }
}

export function getMarks(record: DailyRecord, day: number): boolean[] {
    return record.day === day ? record.marks : []
}

/** The current streak, which is lost once a whole day was missed. */
export function getStreak(record: DailyRecord, today: number): number {
    return record.lastCompleted >= today - 1 ? record.streak : 0
}

/** Saves progress after every answer, so leaving the challenge doesn't allow a second try. */
export function saveDailyMarks(day: number, marks: boolean[]): void {
    const record = getDailyRecord()
    if (marks.length <= getMarks(record, day).length) return

    const updated: DailyRecord = { ...record, day, marks }
    if (marks.length === DAILY_QUESTIONS) {
        updated.streak = record.lastCompleted === day - 1 ? record.streak + 1 : 1
        updated.lastCompleted = day
        updated.bestStreak = Math.max(record.bestStreak, updated.streak)
        if (marks.every(Boolean)) updated.perfectDays = record.perfectDays + 1
    }
    writeStored('daily', JSON.stringify(updated))
}
