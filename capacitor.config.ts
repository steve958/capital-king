import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  // Permanent once the app is published on Google Play.
  appId: 'com.capitalking.app',
  appName: 'Capital King',
  webDir: 'dist',
  backgroundColor: '#0a2b35',
  plugins: {
    // Light status/navigation bar icons, since the app background is always dark.
    SystemBars: { style: 'DARK' }
  }
}

export default config
