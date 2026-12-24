import { Country } from './dataLoader'
import { GameMode } from './gameModes'
import { shuffleArray } from './shuffleArray'

/** The correct answer and three wrong ones, from the same continent where possible, in random order. */
export function createOptions(country: Country, allCountries: Country[], mode: GameMode, random?: () => number): string[] {
    const others = shuffleArray(allCountries.filter(c => c.country_name !== country.country_name), random)
    const distractors = [
        ...others.filter(c => c.continent === country.continent),
        ...others.filter(c => c.continent !== country.continent)
    ].slice(0, 3)

    return shuffleArray([country, ...distractors].map(mode.getAnswer), random)
}
