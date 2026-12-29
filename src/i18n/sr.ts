import { Strings } from './en'

// Names are only used where they stay in the nominative, since they can't be declined automatically.
export const sr: Strings = {
    locale: 'sr-Latn-RS',
    otherLanguage: 'English',

    modes: {
        capitals: 'Gradovi: Izbor',
        capitalsTyped: 'Gradovi: Unos',
        flags: 'Zastave: Izbor',
        flagsTyped: 'Zastave: Unos',
        map: 'Mapa: Izbor',
        mapTyped: 'Mapa: Unos',
        countries: 'Pronađi državu'
    },
    whichCountry: 'Koja je ovo država?',
    capitalLabel: 'Glavni grad države',
    whichCountryCapital: 'Koja država ima ovaj glavni grad?',

    // Home
    capitalsTile: 'Gradovi',
    flagsTile: 'Zastave',
    mapTile: 'Mapa',
    choose: 'Izbor',
    type: 'Unos',
    dailyInfo: '10 pitanja, jedan pokušaj',
    dailyDone: 'Urađeno za danas',
    dailyChallenge: 'Dnevni izazov',
    practiceAndCustom: 'Vežba i igra po izboru',
    highScoresButton: 'Rezultati',
    achievements: 'Dostignuća',
    closeGame: 'Zatvori igru',
    closeTab: 'Ako se igra nije sama zatvorila, zatvori karticu u pregledaču.',
    soundAndVibration: 'Zvuk i vibracija',
    backToHome: 'Nazad na početak',

    // Custom game
    customGame: 'Igra po izboru',
    quiz: 'Kviz',
    countries: 'Države',
    wholeWorld: 'Ceo svet',
    continents: {
        'Africa': 'Afrika',
        'Asia': 'Azija',
        'Europe': 'Evropa',
        'North America': 'Severna Amerika',
        'Oceania': 'Okeanija',
        'South America': 'Južna Amerika'
    },
    practice: 'Vežba',
    practiceRules: 'Bez merenja vremena, a posle greške vidiš tačan odgovor i igraš dalje.',
    normalRules: 'Obična pravila: vreme je ograničeno, a jedna greška prekida igru.',
    notSaved: 'Rezultati se ne čuvaju.',
    start: 'Počni',

    // Playing
    practiceTitle: (mode) => `Vežba: ${mode}`,
    dailyTitle: (mode) => `Dnevni: ${mode}`,
    finishPractice: 'Završi vežbu',
    next: 'Dalje',
    timeUpNext: 'Vreme je isteklo! Dalje',
    skip: 'Preskoči',
    countryName: 'Naziv države',
    capitalCity: 'Glavni grad',
    correct: (answer) => `Tačno: ${answer}`,
    itIs: (answer) => `Tačan odgovor: ${answer}`,
    flagOf: (country) => `Zastava: ${country}`,
    flagToIdentify: 'Zastava koju treba prepoznati',
    flagNotAvailable: 'Zastava nije dostupna',
    mapToIdentify: 'Mapa sa državom koju treba prepoznati',
    mapNotAvailable: 'Mapa nije dostupna',
    retry: 'Pokušaj ponovo',

    // Results
    practiceResult: (score, total) => `Vežba: ${score} od ${total} tačno`,
    winner: (score) => `Pobeda! Savršen rezultat: ${score}`,
    gameOver: (score) => `Kraj igre! Tvoj rezultat: ${score}`,
    newPersonalBest: 'Novi lični rekord!',
    personalBest: (score) => `Lični rekord: ${score}`,
    timeUp: 'Vreme je isteklo!',
    youAnswered: (answer) => `Tvoj odgovor: ${answer}`,
    thisIsFlagOf: (country) => `Tačan odgovor: ${country}`,
    toRemember: 'Za pamćenje:',
    repeatMissed: (count) => `Ponovi greške (${count})`,
    playAgain: 'Igraj ponovo',

    // Score submission
    enterPlayerId: 'Za najboljih 8 na internetu unesi oznaku igrača od 5 znakova:',
    playerId: 'Oznaka igrača',
    playerIdLength: 'Oznaka igrača mora imati tačno 5 znakova',
    playerIdPublic: 'Svi je vide, zato ne koristi svoje pravo ime.',
    submit: 'Pošalji',
    submitting: 'Slanje...',
    submitFailed: 'Slanje rezultata nije uspelo. Proveri internet vezu i pokušaj ponovo.',
    inTop8: 'Čestitamo! Tvoj rezultat je među 8 najboljih!',
    notInTop8: 'Nažalost, tvoj rezultat nije među 8 najboljih.',

    // High scores
    highScores: 'Najbolji rezultati',
    yourBest: (score) => `Tvoj rekord na ovom uređaju: ${score}`,
    scoresFailed: 'Učitavanje rezultata nije uspelo. Proveri internet vezu.',
    noScores: 'Još nema rezultata. Neka tvoj bude prvi!',

    // Daily challenge
    dailyResult: (score) => `Dnevni izazov: ${score}`,
    streak: (days) => `Niz: ${days} ${days % 10 === 1 && days % 100 !== 11 ? 'dan' : 'dana'}`,
    dailyScoreShared: (score, mode) => `${mode} ${score}`,
    shareResult: 'Podeli rezultat',
    copied: 'Kopirano! Nalepi gde želiš.',
    shareFailed: 'Deljenje rezultata nije uspelo.',
    comeBack: 'Sutra te čeka 10 novih pitanja!',

    // Achievements
    achievementUnlocked: 'Novo dostignuće:',
    unlockedCount: (count, total) => `Otključano: ${count} od ${total}`,
    unlocked: 'Otključano',
    progressOf: (title) => `${title}, napredak`,
    achievementList: {
        score10: ['Istraživač', 'Osvoji 10 poena u bilo kom kvizu'],
        score25: ['Moreplovac', 'Osvoji 25 poena u bilo kom kvizu'],
        score50: ['Svetski putnik', 'Osvoji 50 poena u bilo kom kvizu'],
        score100: ['Kraljevski savetnik', 'Osvoji 100 poena u bilo kom kvizu'],
        perfect: ['Capital King', 'Pogodi sve države u bilo kom kvizu'],
        typed25: ['Kraljevski pisar', 'Osvoji 25 poena u kvizu sa unosom'],
        allModes: ['Svestrani igrač', 'Osvoji 10 poena u 5 različitih kvizova'],
        continent: ['Osvajač', 'Završi jedan kontinent bez vežbe'],
        allContinents: ['Imperator', 'Završi sve kontinente bez vežbe'],
        dailyPerfect: ['Savršen dan', 'Odgovori tačno na sva dnevna pitanja'],
        streak3: ['Zagrevanje', 'Završi dnevni izazov 3 dana zaredom'],
        streak7: ['Verni podanik', 'Završi dnevni izazov 7 dana zaredom'],
        streak30: ['Kraljevska garda', 'Završi dnevni izazov 30 dana zaredom']
    }
}
