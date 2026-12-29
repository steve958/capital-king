# Capital King

A quiz game about the world's capital cities. One React codebase builds both the website (PWA) and the Android app, which is packaged with [Capacitor](https://capacitorjs.com).

## Web

```sh
npm install
npm run dev      # development server
npm run build    # production build in dist/
```

## Maps

The map quizzes use `src/assets/data/maps.json`, which `scripts/build-maps.mjs` makes from [Natural Earth](https://www.naturalearthdata.com) borders (public domain). Run it again after changing `countries.json`; the steps, the framing of each continent and the changes to disputed borders are in the script. It can also write a page that shows every country's map.

## Android

Requires Node 22+ and Android Studio with Android SDK 36.

```sh
npm run android:sync   # build the web code and copy it into android/
npm run android:open   # open the project in Android Studio, then press Run
```

Run `android:sync` after every change in `src/`; Android Studio does not rebuild the web code itself.

To build from a terminal, set `JAVA_HOME` to Android Studio's bundled JDK and `ANDROID_HOME` to the SDK. Then `npm run android:run` builds and launches the app on a device or emulator, and `gradlew assembleDebug` (run in `android/`) writes `android/app/build/outputs/apk/debug/app-debug.apk`.

| What | Where |
| --- | --- |
| App ID, name, plugins | `capacitor.config.ts` (the ID is also in `android/app/build.gradle`) |
| Version number | `versionCode` / `versionName` in `android/app/build.gradle` |
| Permissions, orientation | `android/app/src/main/AndroidManifest.xml` |
| Icon, colors, splash screen | `android/app/src/main/res/` |
| Back button | `src/hooks/useAndroidBackButton.ts` |

### Release build for Google Play

Release builds are signed with the upload key described in `android/keystore.properties`, which is not in git:

```properties
storeFile=C:/path/to/capital-king-upload.jks
storePassword=...
keyAlias=upload
keyPassword=...
```

1. Increase `versionCode` in `android/app/build.gradle`; Google Play rejects a number it has already seen. Update `versionName` too.
2. Run `npm run android:sync`.
3. In `android/`, run `.\gradlew bundleRelease`.
4. Upload `android/app/build/outputs/bundle/release/app-release.aab` in the Play Console.

### Known limitation

Android Gradle Plugin 8.13 does not work with Gradle 9.6 or newer, so keep the wrapper on 9.5 until the plugin is upgraded.

---

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type aware lint rules:

- Configure the top-level `parserOptions` property like this:

```js
export default tseslint.config({
  languageOptions: {
    // other options...
    parserOptions: {
      project: ['./tsconfig.node.json', './tsconfig.app.json'],
      tsconfigRootDir: import.meta.dirname,
    },
  },
})
```

- Replace `tseslint.configs.recommended` to `tseslint.configs.recommendedTypeChecked` or `tseslint.configs.strictTypeChecked`
- Optionally add `...tseslint.configs.stylisticTypeChecked`
- Install [eslint-plugin-react](https://github.com/jsx-eslint/eslint-plugin-react) and update the config:

```js
// eslint.config.js
import react from 'eslint-plugin-react'

export default tseslint.config({
  // Set the react version
  settings: { react: { version: '18.3' } },
  plugins: {
    // Add the react plugin
    react,
  },
  rules: {
    // other rules...
    // Enable its recommended rules
    ...react.configs.recommended.rules,
    ...react.configs['jsx-runtime'].rules,
  },
})
```
