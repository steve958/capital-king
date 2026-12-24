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

/** Countries whose flags can't be told apart on a small screen: either name is accepted. */
export const lookalikeFlags: Record<string, string> = {
    'Chad': 'Romania',
    'Romania': 'Chad',
    'Indonesia': 'Monaco',
    'Monaco': 'Indonesia'
}

/** Ignores capitals, accents, spaces, punctuation, a leading "the", and "St" vs "Saint". Spelling still matters. */
export function normalizeCountryName(name: string): string {
    return name
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/&/g, ' and ')
        .trim()
        .replace(/^the\s+/, '')
        .replace(/^saint\b/, 'st')
        .replace(/[^a-z]/g, '')
}

export function isCountryAnswer(country: Country, answer: string): boolean {
    const names = [country.country_name]
    const lookalike = lookalikeFlags[country.country_name]
    if (lookalike) names.push(lookalike)

    const accepted = names.flatMap(name => [name, ...(countryAliases[name] ?? [])])
    return accepted.map(normalizeCountryName).includes(normalizeCountryName(answer))
}
