import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Capacitor } from '@capacitor/core'
import { App as NativeApp } from '@capacitor/app'

/** Hardware/gesture back: returns to Home from any page, and leaves the app from Home. */
export function useAndroidBackButton() {
    const navigate = useNavigate()
    const { pathname } = useLocation()

    useEffect(() => {
        if (!Capacitor.isNativePlatform()) return

        const listener = NativeApp.addListener('backButton', () => {
            if (pathname === '/') {
                NativeApp.minimizeApp()
            } else {
                navigate('/', { replace: true })
            }
        })

        return () => {
            listener.then((handle) => handle.remove())
        }
    }, [navigate, pathname])
}
