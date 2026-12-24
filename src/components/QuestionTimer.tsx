import React, { useState } from 'react'
import Countdown from 'react-countdown'

interface QuestionTimerProps {
    seconds: number
    /** Smaller, to leave room for the keyboard */
    compact: boolean
    onTimeUp: () => void
}

/** Counts down once from when it appears. Give it a key per question to start again. */
const QuestionTimer: React.FC<QuestionTimerProps> = ({ seconds, compact, onTimeUp }) => {
    // Fixed on the first render, so later renders don't give the player extra time
    const [deadline] = useState(() => Date.now() + seconds * 1000)

    return (
        <Countdown
            date={deadline}
            onComplete={onTimeUp}
            renderer={({ seconds: left, completed }) => completed ? null : (
                <div
                    style={{
                        textAlign: 'center',
                        fontSize: compact ? '40px' : '95px',
                        lineHeight: compact ? '48px' : undefined,
                        marginTop: compact ? 0 : '20px',
                        transition: 'all 0.5s ease-in-out',
                        color: left <= 2 ? 'red' : '#2C86E6',
                    }}
                >
                    {left}
                </div>
            )}
        />
    )
}

export default QuestionTimer
