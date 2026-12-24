import { Capacitor } from '@capacitor/core'
import { Share } from '@capacitor/share'

/** Opens the share menu, or copies the text where there is none. Says whether it was copied. */
export async function shareText(text: string): Promise<'shared' | 'copied'> {
    if (Capacitor.isNativePlatform() || typeof navigator.share === 'function') {
        try {
            await Share.share({ text })
        } catch (error) {
            // Closing the share menu also ends up here, and isn't a problem
            console.info('Not shared:', error)
        }
        return 'shared'
    }
    await navigator.clipboard.writeText(text)
    return 'copied'
}
