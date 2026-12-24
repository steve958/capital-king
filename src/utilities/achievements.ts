import { strings } from '../i18n/strings'
import { getDailyRecord } from './daily'
import { continents, loadCountries } from './dataLoader'
import { gameModes } from './gameModes'
import { getPersonalBest } from './personalBest'
import { readStored, writeStored } from './storage'

export interface Achievement {
    id: string
    icon: string
    title: string
    description: string
    progress: number
    target: number
}

/** Continents finished without a mistake under normal rules, in any quiz. */
function getWonContinents(): string[] {
    const won = (readStored('continents') ?? '').split(',')
    return continents.filter(continent => won.includes(continent))
}

export function saveWonContinent(continent: string): void {
    writeStored('continents', [...new Set([...getWonContinents(), continent])].join(','))
}

/** Every achievement with the player's progress, worked out from the results saved on this device. */
export function getAchievements(): Achievement[] {
    const best = Math.max(...gameModes.map(getPersonalBest))
    const bestTyped = Math.max(...gameModes.filter(mode => mode.typed).map(getPersonalBest))
    const modesWithTen = gameModes.filter(mode => getPersonalBest(mode) >= 10).length
    const wonContinents = getWonContinents().length
    const daily = getDailyRecord()

    const results = [
        { id: 'score10', icon: '🧭', progress: best, target: 10 },
        { id: 'score25', icon: '🗺️', progress: best, target: 25 },
        { id: 'score50', icon: '🌍', progress: best, target: 50 },
        { id: 'score100', icon: '🏰', progress: best, target: 100 },
        { id: 'perfect', icon: '👑', progress: best, target: loadCountries().length },
        { id: 'typed25', icon: '⌨️', progress: bestTyped, target: 25 },
        { id: 'allModes', icon: '🎯', progress: modesWithTen, target: gameModes.length },
        { id: 'continent', icon: '🚩', progress: wonContinents, target: 1 },
        { id: 'allContinents', icon: '🌐', progress: wonContinents, target: continents.length },
        { id: 'dailyPerfect', icon: '⭐', progress: daily.perfectDays, target: 1 },
        { id: 'streak3', icon: '🔥', progress: daily.bestStreak, target: 3 },
        { id: 'streak7', icon: '📅', progress: daily.bestStreak, target: 7 },
        { id: 'streak30', icon: '🏆', progress: daily.bestStreak, target: 30 }
    ] as const

    return results.map(result => {
        const [title, description] = strings().achievementList[result.id]
        return { ...result, title, description }
    })
}

export function getUnlockedIds(): string[] {
    return getAchievements().filter(isUnlocked).map(achievement => achievement.id)
}

export function isUnlocked({ progress, target }: Achievement): boolean {
    return progress >= target
}
