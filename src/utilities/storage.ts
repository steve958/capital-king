/** Settings and results kept on this device. Storage can be blocked by the browser; the game then works without it. */
export function readStored(key: string): string | null {
    try {
        return localStorage.getItem(`capitalking.${key}`)
    } catch {
        return null
    }
}

export function writeStored(key: string, value: string): void {
    try {
        localStorage.setItem(`capitalking.${key}`, value)
    } catch {
        // Not saved
    }
}
