import { en, Strings } from './en'
import { getLanguage } from './language'
import { sr } from './sr'

/** The app's texts in the current language. Call it while rendering, not when a module loads. */
export function strings(): Strings {
    return getLanguage() === 'sr' ? sr : en
}
