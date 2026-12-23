import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  // Permanent once the app is published on Google Play.
  appId: 'com.capitalking.app',
  appName: 'Capital King',
  webDir: 'dist',
  backgroundColor: '#c2e9fb',
  plugins: {
    // Dark status/navigation bar icons, since the app background is always light.
    SystemBars: { style: 'LIGHT' }
  }
}

export default config
