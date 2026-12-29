// Builds src/assets/data/maps.json: a round map per continent, for the ring in the quiz.
//
// 1. Download the borders (public domain, naturalearthdata.com):
//    https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_50m_admin_0_countries.geojson
// 2. node scripts/build-maps.mjs <that file> [preview.html]
//
// The borders follow who controls the land, except for the changes in adjustBorders() below.
//
// Every map is a circle with radius 500 around (500, 500). "land" is everything outside the quiz's
// countries of that continent. Each country, by its flag's ISO code, has its shape (d), the circle to
// zoom in on (view: x, y, radius), and rings that point out countries too small to see (markers).
import { readFileSync, writeFileSync } from 'node:fs'
import { geoArea, geoAzimuthalEqualArea, geoPath } from 'd3-geo'
import { feature, mergeArcs } from 'topojson-client'
import { topology } from 'topojson-server'
import { presimplify, simplify, sphericalTriangleArea } from 'topojson-simplify'

const [bordersFile, previewFile] = process.argv.slice(2)
if (!bordersFile) {
    console.error('Usage: node scripts/build-maps.mjs <ne_50m_admin_0_countries.geojson> [preview.html]')
    process.exit(1)
}

/** The centre of each map, how many degrees it reaches from there, and the smallest radius to zoom in to if not MIN_VIEW */
const frames = {
    'Africa': { center: [18, 0], reach: 47 },
    'Asia': { center: [88, 27], reach: 56 },
    'Europe': { center: [17, 53], reach: 25 },
    'North America': { center: [-90, 42], reach: 46 },
    'Oceania': { center: [168, -16], reach: 51, minView: 320 },
    'South America': { center: [-60, -21], reach: 37 }
}
const RADIUS = 500
/** The smallest radius to zoom in to, so the player still sees where it is */
const MIN_VIEW = 150
/** Countries narrower than this share of the view get markers */
const TINY = 0.05

const url = new URL('../src/assets/data/', import.meta.url)
const countries = JSON.parse(readFileSync(new URL('countries.json', url), 'utf8'))
    .map(c => ({ name: c.country_name, continent: c.continent, code: c.flag.match(/(\w+)\.webp$/)[1] }))
const round = value => Math.round(value * 10) / 10

/** Splits a feature into polygons, with the ring directions that d3 expects. */
function getPolygons({ type, coordinates }) {
    return (type === 'Polygon' ? [coordinates] : coordinates).map(rings => ({
        type: 'Polygon',
        coordinates: rings.map((ring, index) => {
            const isInside = geoArea({ type: 'Polygon', coordinates: [ring] }) < 2 * Math.PI
            return isInside === (index === 0) ? ring : [...ring].reverse()
        })
    }))
}

/**
 * Brings the borders closer to the UN's position: Crimea is part of Ukraine, Somaliland of Somalia and
 * Northern Cyprus of Cyprus, while all of Western Sahara is separate from Morocco.
 */
function adjustBorders(borders) {
    const find = name => {
        const found = borders.features.find(f => f.properties.NAME === name)
        if (!found) throw new Error(`${name} is not in the borders file`)
        return found
    }

    // Crimea is a polygon of its own
    const russia = find('Russia').geometry
    const isCrimea = ([ring]) => ring.every(([x, y]) => x > 32 && x < 37 && y > 44 && y < 46.5)
    const crimea = russia.coordinates.filter(isCrimea)
    if (crimea.length !== 1) throw new Error('Crimea is not where it was expected')
    russia.coordinates = russia.coordinates.filter(polygon => !isCrimea(polygon))

    // Cuts Morocco in two along the northern border of Western Sahara, from the coast to the inland corner
    const morocco = find('Morocco').geometry
    const ring = morocco.coordinates[0].slice(0, -1)
    const [from, to] = [[-13.177393, 27.651855], [-8.817773, 27.655908]]
        .map(([x, y]) => ring.findIndex(point => point[0] === x && point[1] === y))
        .sort((a, b) => a - b)
    if (morocco.type !== 'Polygon' || from < 0) throw new Error('Morocco is not drawn as expected')
    const halves = [ring.slice(from, to + 1), [...ring.slice(to), ...ring.slice(0, from + 1)]]
        .map(half => [...half, half[0]])
        .sort((a, b) => Math.max(...a.map(p => p[1])) - Math.max(...b.map(p => p[1])))
    morocco.coordinates = [halves[1]]

    const world = topology({
        borders,
        extra: {
            type: 'GeometryCollection',
            geometries: [
                { type: 'Polygon', coordinates: crimea[0] },
                { type: 'Polygon', coordinates: [halves[0]] }
            ]
        }
    })
    const { geometries } = world.objects.borders
    const [crimeaArcs, saharaArcs] = world.objects.extra.geometries
    const get = name => geometries.find(g => g.properties.NAME === name)
    const join = (name, part) => Object.assign(get(name), mergeArcs(world, [get(name), part]))
    join('Ukraine', crimeaArcs)
    join('W. Sahara', saharaArcs)
    for (const [name, part] of [['Somalia', 'Somaliland'], ['Cyprus', 'N. Cyprus']]) {
        join(name, get(part))
        geometries.splice(geometries.indexOf(get(part)), 1)
    }
    delete world.objects.extra
    return world
}

const world = adjustBorders(JSON.parse(readFileSync(bordersFile, 'utf8')))
const borders = feature(world, world.objects.borders)
const weighted = presimplify(world, sphericalTriangleArea)

/** Leaves out details smaller than the given angle. Neighbours keep sharing the same border. */
function getShapes(detail) {
    const simplified = simplify(weighted, detail ** 2)
    const shapes = new Map()
    const others = []
    feature(simplified, simplified.objects.borders).features.forEach(({ properties, geometry }, index) => {
        const code = properties.ISO_A2_EH.toLowerCase()
        // Australia's code is also used by its far-away territories
        const listed = countries.some(c => c.code === code) && properties.TYPE !== 'Dependency' && !shapes.has(code)
        // Simplifying would make the smallest countries disappear
        const original = getPolygons(borders.features[index].geometry)
        const area = original.reduce((sum, polygon) => sum + geoArea(polygon), 0)
        const polygons = area < 400 * detail ** 2
            ? original
            : getPolygons(geometry).filter(polygon => geoArea(polygon) > 4 * detail ** 2)
        if (listed) shapes.set(code, polygons)
        else others.push(...polygons)
    })
    return { shapes, others }
}

/** The smallest circle around two circles */
function mergeCircles(a, b) {
    const distance = Math.hypot(b.x - a.x, b.y - a.y)
    if (distance + b.r <= a.r) return a
    if (distance + a.r <= b.r) return b
    const r = (distance + a.r + b.r) / 2
    const share = (r - a.r) / distance
    return { x: a.x + (b.x - a.x) * share, y: a.y + (b.y - a.y) * share, r }
}

function mergeOverlapping(circles) {
    const merged = []
    for (let circle of circles) {
        let index
        while ((index = merged.findIndex(m => Math.hypot(m.x - circle.x, m.y - circle.y) < m.r + circle.r)) >= 0) {
            circle = mergeCircles(merged.splice(index, 1)[0], circle)
        }
        merged.push(circle)
    }
    return merged
}

const maps = {}
const problems = []
for (const [continent, { center, reach, minView = MIN_VIEW }] of Object.entries(frames)) {
    const projection = geoAzimuthalEqualArea()
        .rotate([-center[0], -center[1]])
        .translate([RADIUS, RADIUS])
        .scale(RADIUS / (2 * Math.sin(reach * Math.PI / 360)))
        // A little more than the circle, so its edge is never visible
        .clipAngle(reach * 1.08)
        .precision(0.5)
    const path = geoPath(projection).digits(1)
    const draw = polygons => path({ type: 'GeometryCollection', geometries: polygons }) ?? ''

    // In map units, about 0.6: less than a pixel, even when zoomed in
    const { shapes, others } = getShapes(0.6 * reach * Math.PI / 180 / RADIUS)
    const inContinent = countries.filter(c => c.continent === continent)
    const outside = [...shapes].filter(([code]) => !inContinent.some(c => c.code === code)).flatMap(([, polygons]) => polygons)
    const map = { land: draw([...outside, ...others]), countries: {} }

    for (const { name, code } of inContinent) {
        const parts = (shapes.get(code) ?? []).map(polygon => {
            const [[x0, y0], [x1, y1]] = path.bounds(polygon)
            return { area: path.area(polygon), x: (x0 + x1) / 2, y: (y0 + y1) / 2, r: Math.hypot(x1 - x0, y1 - y0) / 2, width: Math.max(x1 - x0, y1 - y0) }
        }).filter(p => Number.isFinite(p.r) && Math.hypot(p.x - RADIUS, p.y - RADIUS) < RADIUS)
        if (parts.length === 0) {
            problems.push(`${name} is not on the map`)
            continue
        }

        // Far-away islands don't count, unless the country is nothing but islands
        const largest = parts.reduce((a, b) => b.area > a.area ? b : a)
        const main = parts.filter(p => p.area >= largest.area * 0.05).reduce(mergeCircles)
        const r = Math.min(RADIUS, Math.max(minView, main.r * 8))
        // Keeps the view inside what is drawn, which is a little more than the map's circle
        const limit = RADIUS * 1.06 - r
        const distance = Math.hypot(main.x - RADIUS, main.y - RADIUS)
        const pull = distance > limit ? limit / distance : 1
        const view = [RADIUS + (main.x - RADIUS) * pull, RADIUS + (main.y - RADIUS) * pull, r].map(round)

        const country = { d: draw(shapes.get(code)), view }
        if (largest.width < 2 * r * TINY) {
            country.markers = mergeOverlapping(parts.map(p => ({ ...p, r: p.r + r * 0.07 })))
                .map(m => [m.x, m.y, m.r].map(round))
            for (const [x, y, size] of country.markers) {
                if (Math.hypot(x - view[0], y - view[1]) + size > r) problems.push(`${name} has a marker that is cut off`)
            }
        }
        map.countries[code] = country
    }
    maps[continent] = map
}

const json = JSON.stringify(maps)
writeFileSync(new URL('maps.json', url), json)
const drawn = Object.values(maps).reduce((sum, map) => sum + Object.keys(map.countries).length, 0)
console.log(`${drawn} of ${countries.length} countries, ${Math.round(json.length / 1024)} KB`)
problems.forEach(problem => console.warn(problem))

if (previewFile) {
    const template = readFileSync(new URL('map-preview.html', import.meta.url), 'utf8')
    writeFileSync(previewFile, template.replace('/*DATA*/', () => `const maps = ${json}, countries = ${JSON.stringify(countries)}`))
}
