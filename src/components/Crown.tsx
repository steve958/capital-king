import React from 'react'

const Crown: React.FC<{ width?: number; className?: string }> = ({ width = 96, className = '' }) => (
    <svg className={`crown ${className}`} width={width} height={width * 0.72} viewBox="0 0 200 144" aria-hidden="true">
        <path d="M22 122 L10 44 L58 80 L100 18 L142 80 L190 44 L178 122 Z" fill="#ffd9a0" stroke="#ffd9a0" strokeWidth="8" strokeLinejoin="round" />
        <path d="M100 18 L142 80 L190 44 L178 122 L100 122 Z" fill="#f0a96b" />
        <path d="M22 60 L31 112" stroke="#fff2d9" strokeWidth="7" strokeLinecap="round" />
        <circle cx="10" cy="40" r="11" fill="#fff2d9" />
        <circle cx="100" cy="14" r="13" fill="#fff2d9" />
        <circle cx="190" cy="40" r="11" fill="#ffd9a0" />
        <rect x="18" y="108" width="164" height="28" rx="10" fill="#f0a96b" />
        <rect x="18" y="108" width="164" height="9" rx="4" fill="#fff2d9" />
        <circle cx="52" cy="125" r="6" fill="#ff6f61" />
        <circle cx="148" cy="125" r="6" fill="#ff6f61" />
        <path d="M100 115 L110 125 L100 135 L90 125 Z" fill="#ff6f61" />
    </svg>
)

export default Crown
