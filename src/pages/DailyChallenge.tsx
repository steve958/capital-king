import React, { useState } from 'react'
import DailyResult from '../components/DailyResult'
import QuizGame from '../components/QuizGame'
import { strings } from '../i18n/strings'
import { getUnlockedIds } from '../utilities/achievements'
import { DAILY_QUESTIONS, getDailyChallenge, getDailyRecord, getMarks, getToday, saveDailyMarks } from '../utilities/daily'

/** The day's 10 questions. They can be played once, but leaving and coming back continues where the player stopped. */
const DailyChallenge: React.FC = () => {
    // Fixed when opened, so the questions don't change at midnight
    const [challenge] = useState(() => getDailyChallenge(getToday()))
    const [earlierMarks] = useState(() => getMarks(getDailyRecord(), challenge.day))
    const [unlockedBefore] = useState(getUnlockedIds)

    if (earlierMarks.length >= DAILY_QUESTIONS) {
        return <DailyResult challenge={challenge} marks={earlierMarks} unlockedBefore={unlockedBefore} />
    }

    return (
        <QuizGame
            title={strings().dailyTitle(challenge.mode.name)}
            rules={{
                mode: challenge.mode,
                questions: challenge.questions,
                timed: true,
                mistakesEndGame: false,
                fixedOptions: challenge.options,
                earlierMarks
            }}
            onMarks={(marks) => saveDailyMarks(challenge.day, marks)}
            renderResult={({ marks }) => <DailyResult challenge={challenge} marks={marks} unlockedBefore={unlockedBefore} />}
        />
    )
}

export default DailyChallenge
