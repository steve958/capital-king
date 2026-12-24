import { serbianNames } from '../i18n/countries.sr'
import { getLanguage } from '../i18n/language'
import { Country } from './dataLoader'

// country_name and capital_city stay in English, since they identify the country. These are the names to show.

export function getCountryName(country: Country): string {
    return getLanguage() === 'sr' ? serbianNames[country.country_name][0][0] : country.country_name
}

export function getCapitalName(country: Country): string {
    return getLanguage() === 'sr' ? serbianNames[country.country_name][1][0] : country.capital_city
}
