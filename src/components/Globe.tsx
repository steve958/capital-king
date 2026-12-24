import React from 'react'

const land = 'M40 70c30-24 74-20 84 4s-20 30-24 52-14 40-26 34-4-34-20-44-34-26-14-46zM112 178c22-8 40 8 36 30s-20 54-32 52-6-30-12-46-8-30 8-36zM230 60c26-14 60-8 66 8s-14 22-34 24-44-20-32-32zM236 112c28-10 60 2 62 28s-22 66-36 66-16-34-26-52-18-36 0-42zM316 56c40-22 116-16 128 14s-26 40-50 44-24 32-38 28-14-30-32-38-32-36-8-48zM412 190c22-12 48-4 48 14s-26 24-42 20-20-26-6-34z'
const cities = [[90, 92], [124, 214], [262, 78], [268, 150], [366, 84], [434, 204]]

/** A stylised spinning Earth, sized by the CSS variable --globe. The map is drawn twice, so it repeats without a seam. */
const Globe: React.FC = () => (
    <div className="globe-halo" aria-hidden="true">
        <div className="globe">
            <svg viewBox="0 0 1000 300">
                {[0, 500].map((offset) => (
                    <g key={offset} transform={`translate(${offset} 0)`}>
                        <path d={land} fill="#a8e6b0" />
                        {cities.map(([x, y]) => <circle key={x} cx={x} cy={y} r="5" fill="#ff6f61" />)}
                    </g>
                ))}
            </svg>
        </div>
    </div>
)

export default Globe
