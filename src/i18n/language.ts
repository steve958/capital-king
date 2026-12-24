import { readStored, writeStored } from '../utilities/storage'

export type Language = 'en' | 'sr'

function detectLanguage(): Language {
    const stored = readStored('language')
    if (stored === 'en' || stored === 'sr') return stored
    return /^(sr|sh)\b/i.test(navigator.language) ? 'sr' : 'en'
}

let current = detectLanguage()
document.documentElement.lang = current === 'sr' ? 'sr-Latn' : 'en'

const listeners = new Set<() => void>()

export function getLanguage(): Language {
    return current
}

/** The app starts over in the new language, see App.tsx. */
export function setLanguage(language: Language): void {
    current = language
    document.documentElement.lang = language === 'sr' ? 'sr-Latn' : 'en'
    writeStored('language', language)
    listeners.forEach(listener => listener())
}

export function onLanguageChange(listener: () => void): () => void {
    listeners.add(listener)
    return () => listeners.delete(listener)
}
