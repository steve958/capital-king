import React, { useEffect, useRef, useState } from 'react'
import { Button, Stack, Typography } from '@mui/material'
import { strings } from '../i18n/strings'
import { Country } from '../utilities/dataLoader'
import { getLoadedMaps, getMapCode, loadMaps } from '../utilities/maps'

interface CountryMapProps {
    country: Country
    /** For screen readers */
    label: string
    onLoad?: () => void
}

/** The country highlighted on a round map of its continent, zoomed in if it's small. Fills its parent, which must be square. */
const CountryMap: React.FC<CountryMapProps> = ({ country, label, onLoad }) => {
    const [maps, setMaps] = useState(getLoadedMaps)
    const [failed, setFailed] = useState(false)
    const latestOnLoad = useRef(onLoad)

    useEffect(() => {
        latestOnLoad.current = onLoad
    })

    useEffect(() => {
        if (maps || failed) return
        let unmounted = false
        loadMaps().then(
            (loaded) => { if (!unmounted) setMaps(loaded) },
            () => { if (!unmounted) setFailed(true) }
        )
        return () => { unmounted = true }
    }, [maps, failed])

    useEffect(() => {
        if (maps) latestOnLoad.current?.()
    }, [maps, country])

    if (failed) {
        return (
            <Stack className="map" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Typography color="textSecondary">{strings().mapNotAvailable}</Typography>
                <Button onClick={() => setFailed(false)}>{strings().retry}</Button>
            </Stack>
        )
    }
    if (!maps) return <div className="map" />

    const { land, countries } = maps[country.continent]
    const code = getMapCode(country)
    const { d, view: [x, y, radius], markers = [] } = countries[code]

    return (
        <svg className="map" viewBox={`${x - radius} ${y - radius} ${2 * radius} ${2 * radius}`} role="img" aria-label={label}>
            <path className="map-land" d={land} />
            {Object.entries(countries).map(([key, other]) => key !== code && <path key={key} d={other.d} />)}
            <path className="map-target" d={d} />
            {markers.map(([cx, cy, r]) => <circle key={`${cx} ${cy}`} cx={cx} cy={cy} r={r} />)}
        </svg>
    )
}

export default CountryMap
