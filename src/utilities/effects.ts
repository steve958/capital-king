import { readStored, writeStored } from './storage'

export type Effect = 'correct' | 'wrong' | 'win'

interface EffectDefinition {
    /** Notes in Hz, played one after another */
    notes: number[]
    noteSeconds: number
    wave: OscillatorType
    /** Milliseconds, alternating between on and off */
    vibration: number[]
}

const definitions: Record<Effect, EffectDefinition> = {
    correct: { notes: [660, 880], noteSeconds: 0.1, wave: 'sine', vibration: [30] },
    wrong: { notes: [220, 165], noteSeconds: 0.18, wave: 'triangle', vibration: [200] },
    win: { notes: [523, 659, 784, 1047], noteSeconds: 0.15, wave: 'sine', vibration: [60, 60, 60, 60, 200] }
}

let audio: AudioContext | undefined

export function areEffectsOn(): boolean {
    return readStored('effects') !== 'off'
}

export function setEffectsOn(on: boolean): void {
    writeStored('effects', on ? 'on' : 'off')
}

/** Plays a short sound and vibrates, unless the player turned effects off. */
export function playEffect(effect: Effect): void {
    if (!areEffectsOn()) return
    const { notes, noteSeconds, wave, vibration } = definitions[effect]

    navigator.vibrate?.(vibration)

    try {
        audio ??= new AudioContext()
        // Suspended after the app was in the background
        if (audio.state === 'suspended') audio.resume().catch(() => undefined)

        let start = audio.currentTime
        for (const note of notes) {
            const oscillator = audio.createOscillator()
            const volume = audio.createGain()
            oscillator.type = wave
            oscillator.frequency.value = note
            // Fades out, since stopping suddenly makes a click
            volume.gain.setValueAtTime(0.2, start)
            volume.gain.exponentialRampToValueAtTime(0.001, start + noteSeconds)
            oscillator.connect(volume).connect(audio.destination)
            oscillator.start(start)
            oscillator.stop(start + noteSeconds)
            start += noteSeconds
        }
    } catch (error) {
        console.error('Error playing sound:', error)
    }
}
