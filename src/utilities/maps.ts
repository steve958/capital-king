import { Country } from './dataLoader'

/** Made by scripts/build-maps.mjs, which explains the format */
export interface ContinentMap {
    land: string
    countries: Record<string, {
        d: string
        view: number[]
        markers?: number[][]
    }>
}

let maps: Record<string, ContinentMap> | undefined

/** The maps if they have loaded already, so that only the first question has to wait. */
export function getLoadedMaps(): typeof maps {
    return maps
}

/** The maps are large, so they aren't part of the app's main file. */
export async function loadMaps(): Promise<Record<string, ContinentMap>> {
    maps ??= (await import('../assets/data/maps.json')).default as Record<string, ContinentMap>
    return maps
}

/** The country's key in its map, from its flag, e.g. "rs" for /flags/rs.webp */
export function getMapCode(country: Country): string {
    return country.flag.replace(/^.*\/|\.webp$/g, '')
}
