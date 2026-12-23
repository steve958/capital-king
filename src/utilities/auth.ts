import { signInAnonymously } from 'firebase/auth';
import { auth } from './firestoreConfig';
import { withTimeout } from './withTimeout';

let pendingSignIn: Promise<void> | null = null;

async function signIn(): Promise<void> {
    // Wait for a session saved by an earlier launch, so each device keeps one anonymous user.
    await auth.authStateReady();
    // Devices still signed in with the old shared account are moved to an anonymous one.
    if (!auth.currentUser?.isAnonymous) {
        await signInAnonymously(auth);
    }
}

/** Signs in anonymously if needed. A failed or stuck attempt (e.g. offline) is retried on the next call. */
export function ensureSignedIn(): Promise<void> {
    pendingSignIn ??= withTimeout(signIn(), 10000).catch((error) => {
        pendingSignIn = null;
        throw error;
    });
    return pendingSignIn;
}
