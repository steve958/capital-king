import { useEffect, useState } from 'react'
import { Achievement, getAchievements, getUnlockedIds, isUnlocked } from '../utilities/achievements'

/**
 * Runs `save` once the result screen appears, and returns the achievements unlocked since then.
 * `save` must be safe to repeat.
 */
export function useNewAchievements(save: () => void): Achievement[] {
    const [before] = useState(getUnlockedIds)
    const [unlocked, setUnlocked] = useState<Achievement[]>([])

    useEffect(() => {
        save()
        setUnlocked(getAchievements().filter(a => isUnlocked(a) && !before.includes(a.id)))
        // Only when the screen appears
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return unlocked
}
