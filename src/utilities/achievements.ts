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

    return [
        { id: 'score10', icon: '🧭', title: 'Explorer', description: 'Score 10 in any quiz', progress: best, target: 10 },
        { id: 'score25', icon: '🗺️', title: 'Navigator', description: 'Score 25 in any quiz', progress: best, target: 25 },
        { id: 'score50', icon: '🌍', title: 'Globetrotter', description: 'Score 50 in any quiz', progress: best, target: 50 },
        { id: 'score100', icon: '🏰', title: 'Royal Advisor', description: 'Score 100 in any quiz', progress: best, target: 100 },
        { id: 'perfect', icon: '👑', title: 'Capital King', description: 'Get every country right in any quiz', progress: best, target: loadCountries().length },
        { id: 'typed25', icon: '⌨️', title: 'Royal Scribe', description: 'Score 25 in a typed quiz', progress: bestTyped, target: 25 },
        { id: 'allModes', icon: '🎯', title: 'All-Rounder', description: 'Score 10 in every quiz', progress: modesWithTen, target: gameModes.length },
        { id: 'continent', icon: '🚩', title: 'Conqueror', description: 'Finish a continent without practice', progress: wonContinents, target: 1 },
        { id: 'allContinents', icon: '🌐', title: 'Emperor', description: 'Finish every continent without practice', progress: wonContinents, target: continents.length },
        { id: 'dailyPerfect', icon: '⭐', title: 'Perfect Day', description: 'Get every daily question right', progress: daily.perfectDays, target: 1 },
        { id: 'streak3', icon: '🔥', title: 'Warming Up', description: 'Complete the daily challenge 3 days in a row', progress: daily.bestStreak, target: 3 },
        { id: 'streak7', icon: '📅', title: 'Loyal Subject', description: 'Complete the daily challenge 7 days in a row', progress: daily.bestStreak, target: 7 },
        { id: 'streak30', icon: '🏆', title: 'Royal Guard', description: 'Complete the daily challenge 30 days in a row', progress: daily.bestStreak, target: 30 }
    ]
}

export function getUnlockedIds(): string[] {
    return getAchievements().filter(isUnlocked).map(achievement => achievement.id)
}

export function isUnlocked({ progress, target }: Achievement): boolean {
    return progress >= target
}
