// highScores.ts (Utilities)
import { db } from './firestoreConfig';
import { ensureSignedIn } from './auth';
import { withTimeout } from './withTimeout';
import { GameMode } from './gameModes';
import {
    collection,
    doc,
    serverTimestamp,
    query,
    orderBy,
    limit,
    getDocsFromServer,
    runTransaction,
} from 'firebase/firestore';

export interface HighScore {
    score: number;
    date: string;
    playerId: string;
}

function scoresOf(mode: GameMode) {
    return collection(db, mode.scoresCollection);
}

/** Creates the ID a game's score is saved under. Reuse it when retrying, so the score is never saved twice. */
export function createScoreId(): string {
    return doc(collection(db, 'scores')).id;
}

async function fetchTopScores(mode: GameMode, limitNumber: number) {
    await ensureSignedIn();
    const q = query(scoresOf(mode), orderBy('score', 'desc'), limit(limitNumber));
    // Unlike getDocs, this fails when offline instead of returning an empty list from the cache.
    return (await getDocsFromServer(q)).docs;
}

/**
 * Retrieves a mode's current top high scores, limited to the specified number.
 * Rejects if the server cannot be reached.
 */
export function getHighScores(mode: GameMode, limitNumber: number = 8): Promise<HighScore[]> {
    return withTimeout(fetchTopScores(mode, limitNumber).then((docs) => docs.map((d) => {
        const data = d.data();
        return { score: data.score, date: data.date, playerId: data.playerId };
    })));
}

async function saveIfTopScore(mode: GameMode, newScore: number, playerId: string, scoreId: string): Promise<boolean> {
    const topScores = await fetchTopScores(mode, 8);

    // An earlier attempt was saved, but its response never arrived
    if (topScores.some((d) => d.id === scoreId)) return true;

    if (topScores.length >= 8 && newScore <= topScores[topScores.length - 1].data().score) {
        return false;
    }

    // A transaction fails when offline, whereas addDoc would wait silently for a connection.
    const scoreRef = doc(scoresOf(mode), scoreId);
    await runTransaction(db, async (transaction) => {
        if ((await transaction.get(scoreRef)).exists()) return;
        transaction.set(scoreRef, {
            score: newScore,
            playerId,
            date: new Date().toISOString(),
            timestamp: serverTimestamp()
        });
    });
    return true;
}

/**
 * Saves a score if it qualifies for the mode's top 8. Rejects if the server cannot be reached.
 * @param scoreId ID from createScoreId; pass the same one when retrying.
 * @returns Whether the score made it to the top 8.
 */
export function attemptUpdateHighScores(mode: GameMode, newScore: number, playerId: string, scoreId: string): Promise<boolean> {
    return withTimeout(saveIfTopScore(mode, newScore, playerId, scoreId));
}
