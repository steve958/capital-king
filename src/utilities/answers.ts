import { serbianNames } from '../i18n/countries.sr'
import { getLanguage } from '../i18n/language'
import { Country } from './dataLoader'

/** Other names accepted for a typed country, by the name used in countries.json. */
export const countryAliases: Record<string, string[]> = {
    'Bahamas': ['Commonwealth of the Bahamas'],
    'Bosnia and Herzegovina': ['Bosnia', 'Bosnia-Hercegovina', 'Bosnia Herzegovina', 'BiH'],
    'Brunei': ['Brunei Darussalam'],
    "Côte d'Ivoire": ['Ivory Coast'],
    'Cabo Verde': ['Cape Verde'],
    'Central African Republic': ['CAR'],
    'China': ["People's Republic of China", 'PRC'],
    'Congo (Republic of the)': ['Republic of the Congo', 'Republic of Congo', 'Congo', 'Congo Republic', 'Congo-Brazzaville'],
    'Czech Republic': ['Czechia'],
    'Democratic Republic of the Congo': ['Democratic Republic of Congo', 'DR Congo', 'DRC', 'Congo-Kinshasa'],
    'Eswatini': ['Swaziland'],
    'Federated States of Micronesia': ['Micronesia', 'FSM'],
    'Ireland': ['Republic of Ireland'],
    'Kyrgyzstan': ['Kyrgyz Republic'],
    'Myanmar': ['Burma'],
    'Netherlands': ['Holland'],
    'North Korea': ["Democratic People's Republic of Korea", 'DPRK'],
    'North Macedonia': ['Macedonia'],
    'Russia': ['Russian Federation'],
    'St Kitts and Nevis': ['St Kitts'],
    'St Vincent and the Grenadines': ['St Vincent and Grenadines', 'St Vincent'],
    'Sao Tome and Principe': ['Sao Tome'],
    'Slovakia': ['Slovak Republic'],
    'South Korea': ['Republic of Korea'],
    'State of Palestine': ['Palestine'],
    'Syria': ['Syrian Arab Republic'],
    'Taiwan': ['Republic of China'],
    'Timor-Leste': ['East Timor'],
    'Trinidad and Tobago': ['Trinidad'],
    'Turkey': ['Türkiye'],
    'United Arab Emirates': ['UAE', 'Emirates'],
    'United Kingdom': ['UK', 'Great Britain', 'Britain'],
    'United States': ['United States of America', 'USA', 'US', 'America'],
    'Vatican City': ['Vatican', 'Holy See', 'Vatican City State'],
    'Vietnam': ['Viet Nam']
}

/** Other names accepted for a typed capital, by the name used in countries.json. */
export const capitalAliases: Record<string, string[]> = {
    'Algiers': ['Alger'],
    'Andorra la Vella': ['Andorra'],
    'Antananarivo': ['Tananarive'],
    'Ashgabat': ['Ashkhabad'],
    'Astana': ['Nur-Sultan'],
    'Beijing': ['Peking'],
    'Bern': ['Berne'],
    'Brussels': ['Bruxelles', 'Brussel'],
    'Chișinău': ['Kishinev'],
    'Dhaka': ['Dacca'],
    'Guatemala City': ['Guatemala'],
    'Hanoi': ['Ha Noi'],
    'Kuwait City': ['Kuwait'],
    'Kyiv': ['Kiev'],
    'La Paz': ['Sucre'],
    'Luxembourg': ['Luxembourg City'],
    'Mexico City': ['Mexico', 'Ciudad de Mexico'],
    'Monaco': ['Monaco City', 'Monaco-Ville'],
    'Mogadishu': ['Muqdisho'],
    'Naypyidaw': ['Nay Pyi Taw', 'Naypyitaw'],
    'New Delhi': ['Delhi'],
    'Panama City': ['Panama'],
    'Pretoria': ['Tshwane', 'Cape Town', 'Bloemfontein'],
    'Pristina': ['Prishtina'],
    'Riyadh': ['Riyad'],
    'San Marino': ['City of San Marino', 'San Marino City'],
    "Sana'a": ['Sanaa', 'Sana'],
    'Santiago': ['Santiago de Chile'],
    'Singapore': ['Singapore City'],
    'South Tarawa': ['Tarawa'],
    'Sri Jayawardenepura Kotte': ['Kotte', 'Sri Jayewardenepura Kotte', 'Colombo'],
    'Tehran': ['Teheran'],
    'Ulaanbaatar': ['Ulan Bator'],
    'Vatican City': ['Vatican'],
    'Washington D.C.': ['Washington'],
    'Yaoundé': ['Yaunde']
}

/** Countries whose flags can't be told apart on a small screen: either name is accepted. */
export const lookalikeFlags: Record<string, string> = {
    'Chad': 'Romania',
    'Romania': 'Chad',
    'Indonesia': 'Monaco',
    'Monaco': 'Indonesia'
}

const cyrillic: Record<string, string> = {
    а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', ђ: 'đ', е: 'e', ж: 'ž', з: 'z', и: 'i', ј: 'j', к: 'k', л: 'l', љ: 'lj', м: 'm',
    н: 'n', њ: 'nj', о: 'o', п: 'p', р: 'r', с: 's', т: 't', ћ: 'ć', у: 'u', ф: 'f', х: 'h', ц: 'c', ч: 'č', џ: 'dž', ш: 'š'
}

/**
 * Ignores capitals, accents, spaces, punctuation, a leading "the", and "St" vs "Saint". Spelling still matters.
 * Serbian can be typed in Cyrillic too, or with "dj" for "đ".
 */
export function normalizeAnswer(name: string): string {
    return name
        .toLowerCase()
        .replace(/[а-џ]/g, letter => cyrillic[letter] ?? letter)
        .replace(/đ/g, 'dj')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/&/g, getLanguage() === 'sr' ? ' i ' : ' and ')
        .trim()
        .replace(/^the\s+/, '')
        .replace(/^saint\b/, 'st')
        .replace(/^sv(eti|eta)?\b/, 'sv')
        .replace(/[^a-z]/g, '')
}

/** In Serbian, both the Serbian and the English names count. */
function getCountryNames(name: string): string[] {
    const english = [name, ...(countryAliases[name] ?? [])]
    return getLanguage() === 'sr' ? [...serbianNames[name][0], ...english] : english
}

export function isCountryAnswer(country: Country, answer: string): boolean {
    return matches(answer, getCountryNames(country.country_name))
}

/** For a country recognised by its flag. */
export function isFlagAnswer(country: Country, answer: string): boolean {
    const lookalike = lookalikeFlags[country.country_name]
    return isCountryAnswer(country, answer) || (lookalike !== undefined && matches(answer, getCountryNames(lookalike)))
}

export function isCapitalAnswer(country: Country, answer: string): boolean {
    const english = [country.capital_city, ...(capitalAliases[country.capital_city] ?? [])]
    return matches(answer, getLanguage() === 'sr' ? [...serbianNames[country.country_name][1], ...english] : english)
}

function matches(answer: string, names: string[]): boolean {
    return names.map(normalizeAnswer).includes(normalizeAnswer(answer))
}
