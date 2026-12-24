import { GameMode } from './gameModes'
import { readStored, writeStored } from './storage'

/** The player's best score in a mode on this device, or 0. */
export function getPersonalBest(mode: GameMode): number {
    return Number(readStored(`best.${mode.id}`)) || 0
}

export function savePersonalBest(mode: GameMode, score: number): void {
    if (score > getPersonalBest(mode)) writeStored(`best.${mode.id}`, String(score))
}
