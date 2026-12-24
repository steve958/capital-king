import React, { useState } from 'react'
import Countdown from 'react-countdown'

interface QuestionTimerProps {
    seconds: number
    onTimeUp: () => void
}

/** Counts down once from when it appears. Give it a key per question to start again. */
const QuestionTimer: React.FC<QuestionTimerProps> = ({ seconds, onTimeUp }) => {
    // Fixed on the first render, so later renders don't give the player extra time
    const [deadline] = useState(() => Date.now() + seconds * 1000)

    return (
        <Countdown
            date={deadline}
            onComplete={onTimeUp}
            renderer={({ seconds: left, completed }) => completed ? null : (
                <span className={left <= 2 ? 'seconds last' : 'seconds'} role="timer">{left}</span>
            )}
        />
    )
}

export default QuestionTimer
