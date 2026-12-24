import { CSSProperties } from 'react'

/** How the question's clock is doing: "none" in practice, "waiting" until the flag has loaded. */
export type Clock = 'none' | 'waiting' | 'running' | 'stopped'

/** Style for the ring or bar that empties while the clock runs, and freezes once there is an answer. */
export function getClockStyle(clock: Clock, seconds: number): CSSProperties {
    return {
        animationDuration: `${seconds}s`,
        animationPlayState: clock === 'running' ? 'running' : 'paused'
    }
}
