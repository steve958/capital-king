import React from 'react'

/** Fixed positions that look random, in % of the screen */
const layers = [0, 1].map((layer) => Array.from({ length: 26 }, (_, i) => ({
    x: ((i * 61.8 + layer * 37) % 100).toFixed(1),
    y: ((i * i * 7.3 + i * 13.7 + layer * 53) % 100).toFixed(1),
    size: [0.8, 1.2, 1.8][(i + layer) % 3]
})))

const Stars: React.FC = () => (
    <div className="stars" aria-hidden="true">
        {layers.map((stars, layer) => (
            <svg key={layer}>
                {stars.map(({ x, y, size }) => <circle key={x} cx={`${x}%`} cy={`${y}%`} r={size} fill="#d9fff5" />)}
            </svg>
        ))}
    </div>
)

export default Stars
