export const en = {
    locale: 'en-GB',
    otherLanguage: 'Srpski',

    modes: {
        capitals: 'Capitals: Choose',
        capitalsTyped: 'Capitals: Type',
        flags: 'Flags: Choose',
        flagsTyped: 'Flags: Type',
        map: 'Map: Choose',
        mapTyped: 'Map: Type',
        countries: 'Capital to Country'
    },
    whichCountry: 'Which country is this?',
    capitalLabel: 'What is the capital of',
    whichCountryCapital: 'Which country has this capital?',

    // Home
    capitalsTile: 'Capitals',
    flagsTile: 'Flags',
    mapTile: 'Map',
    choose: 'Choose',
    type: 'Type',
    dailyInfo: '10 questions, one try',
    dailyDone: 'Done for today',
    dailyChallenge: 'Daily Challenge',
    practiceAndCustom: 'Practice & Custom',
    highScoresButton: 'High Scores',
    achievements: 'Achievements',
    closeGame: 'Close Game',
    closeTab: 'If the game did not close automatically, please close the browser tab manually.',
    soundAndVibration: 'Sound and vibration',
    backToHome: 'Back to Home',

    // Custom game
    customGame: 'Custom Game',
    quiz: 'Quiz',
    countries: 'Countries',
    wholeWorld: 'Whole world',
    continents: {
        'Africa': 'Africa',
        'Asia': 'Asia',
        'Europe': 'Europe',
        'North America': 'North America',
        'Oceania': 'Oceania',
        'South America': 'South America'
    } as Record<string, string>,
    practice: 'Practice',
    practiceRules: 'No timer, and mistakes show the right answer instead of ending the game.',
    normalRules: 'Normal rules: beat the timer, and one mistake ends the game.',
    notSaved: "Scores aren't saved.",
    start: 'Start',

    // Playing
    practiceTitle: (mode: string) => `Practice: ${mode}`,
    dailyTitle: (mode: string) => `Daily: ${mode}`,
    finishPractice: 'Finish practice',
    next: 'Next',
    timeUpNext: "Time's up! Next",
    skip: 'Skip',
    countryName: 'Country name',
    capitalCity: 'Capital city',
    correct: (answer: string) => `Correct: ${answer}`,
    itIs: (answer: string) => `It's ${answer}`,
    flagOf: (country: string) => `Flag of ${country}`,
    flagToIdentify: 'Flag to identify',
    flagNotAvailable: 'Flag not available',
    mapToIdentify: 'Map with the country to identify',
    mapNotAvailable: 'Map not available',
    retry: 'Retry',

    // Results
    practiceResult: (score: number, total: number) => `Practice: ${score} of ${total} correct`,
    winner: (score: number) => `Winner! Perfect Score: ${score}`,
    gameOver: (score: number) => `Game Over! Your Score: ${score}`,
    newPersonalBest: 'New personal best!',
    personalBest: (score: number) => `Personal best: ${score}`,
    timeUp: "Time's up!",
    youAnswered: (answer: string) => `You answered: ${answer}`,
    thisIsFlagOf: (country: string) => `This is the flag of ${country}`,
    toRemember: 'To remember:',
    repeatMissed: (count: number) => `Repeat missed (${count})`,
    playAgain: 'Play Again',

    // Score submission
    enterPlayerId: 'For the online top 8, enter a 5-character player ID:',
    playerId: 'Player ID',
    playerIdLength: 'Player ID must be exactly 5 characters',
    playerIdPublic: "Everyone can see this, so don't use your real name.",
    submit: 'Submit',
    submitting: 'Submitting...',
    submitFailed: "Couldn't submit your score. Check your connection and try again.",
    inTop8: 'Congratulations! Your score is among the top 8!',
    notInTop8: 'Sorry, your score did not make it to the top 8.',

    // High scores
    highScores: 'High Scores',
    yourBest: (score: number) => `Your best on this device: ${score}`,
    scoresFailed: "Couldn't load high scores. Check your connection.",
    noScores: 'No scores yet. Be the first!',

    // Daily challenge
    dailyResult: (score: string) => `Daily Challenge: ${score}`,
    streak: (days: number) => `${days}-day streak`,
    dailyScoreShared: (score: string, mode: string) => `${score} in ${mode}`,
    shareResult: 'Share result',
    copied: 'Copied! Paste it anywhere.',
    shareFailed: "Couldn't share your result.",
    comeBack: 'Come back tomorrow for 10 new questions!',

    // Achievements
    achievementUnlocked: 'Achievement unlocked:',
    unlockedCount: (count: number, total: number) => `${count} of ${total} unlocked`,
    unlocked: 'Unlocked',
    progressOf: (title: string) => `${title} progress`,
    achievementList: {
        score10: ['Explorer', 'Score 10 in any quiz'],
        score25: ['Navigator', 'Score 25 in any quiz'],
        score50: ['Globetrotter', 'Score 50 in any quiz'],
        score100: ['Royal Advisor', 'Score 100 in any quiz'],
        perfect: ['Capital King', 'Get every country right in any quiz'],
        typed25: ['Royal Scribe', 'Score 25 in a typed quiz'],
        allModes: ['All-Rounder', 'Score 10 in 5 different quizzes'],
        continent: ['Conqueror', 'Finish a continent without practice'],
        allContinents: ['Emperor', 'Finish every continent without practice'],
        dailyPerfect: ['Perfect Day', 'Get every daily question right'],
        streak3: ['Warming Up', 'Complete the daily challenge 3 days in a row'],
        streak7: ['Loyal Subject', 'Complete the daily challenge 7 days in a row'],
        streak30: ['Royal Guard', 'Complete the daily challenge 30 days in a row']
    }
}

export type Strings = typeof en
