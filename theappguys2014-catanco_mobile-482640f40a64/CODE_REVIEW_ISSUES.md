## Code Review Issues

This document summarizes issues found in four categories: security, outdated packages, code structure, and bad code usage. No code changes were made.

### 1) Security-related issues
- Android cleartext traffic enabled in release
  - File: `android/app/src/main/AndroidManifest.xml`
  - Evidence: `android:usesCleartextTraffic="true"` under `<application>` allows HTTP traffic, which should be disabled in production.
  - Risk: Transmits data over insecure HTTP; vulnerable to MITM.

- iOS ATS exception allows insecure HTTP loads
  - File: `ios/Catanco/Info.plist`
  - Evidence: `NSAppTransportSecurity` → `NSExceptionDomains` → `100.29.30.113` → `NSTemporaryExceptionAllowsInsecureHTTPLoads` = true, and `NSAllowsLocalNetworking` = true.
  - Risk: Permits HTTP to a raw IP; should be restricted to development or secured via HTTPS.

- Android release signed with debug keystore committed in repo
  - File: `android/app/build.gradle`
  - Evidence: In `buildTypes { release { signingConfig signingConfigs.debug } }` and `android/app/debug.keystore` exists in VCS.
  - Risk: Non-unique, publicly known debug keystore; not acceptable for production signing.

- Android release minification/obfuscation disabled
  - File: `android/app/build.gradle`
  - Evidence: `def enableProguardInReleaseBuilds = false` and `minifyEnabled enableProguardInReleaseBuilds` (i.e., false).
  - Risk: Increases APK size, exposes implementation details, and may leak sensitive strings.

- Plain-text storage of auth tokens
  - Files: `src/redux/store.ts`, `src/redux/features/authSlice.js`
  - Evidence: Redux Persist uses `AsyncStorage` with `whitelist: ['authSlice']` and `authSlice` contains `userToken`.
  - Risk: Tokens persisted unencrypted; prefer Keychain/Keystore (e.g., react-native-keychain) or a secure storage abstraction.

- Sensitive data logged to console
  - Files: `src/redux/api/auth.js` (line 6), `src/screens/home/index.js` (line 22)
  - Evidence: Logs `BASE_URL`/`PREFIX` and entire `auth` state which can include tokens.
  - Risk: Token and environment leakage via logs in production.

- Inconsistent authorization header scheme
  - File: `src/redux/api/auth.js`
  - Evidence: Header uses `Authorization: Token <token>` while API responses reference `bearer_token` and business logic talks about "bearer token".
  - Risk: Confusion/bugs around auth scheme; ensure consistency (e.g., `Bearer <token>` if server expects it).

### 2) Potentially outdated package versions (verify compatibility)
- File: `package.json`
  - Dev tooling likely behind current stable streams (as of 2025):
    - `eslint`: ^8.19.0
    - `prettier`: 2.8.8
    - `typescript`: 5.0.4
    - `jest` / `babel-jest`: ^29.6.3
  - Runtime dependencies to review for latest compatible minors/patches:
    - `react-native`: 0.76.1
    - `@react-navigation/*`: ^7.0.0
    - `react-native-screens`: ^4.0.0
    - `@react-native-async-storage/async-storage`: ^2.0.0
  - Note: Exact upgrades should be validated against React Native 0.76.x compatibility. This list flags likely outdated items; confirm current versions before upgrading.

### 3) Code structure issues
- Mixed TypeScript and JavaScript with duplicate app entry components
  - Files: `App.tsx` and `App.jsx` both exist; store is TypeScript (`store.ts`) while most features are JavaScript.
  - Impact: Inconsistent toolchain/types; potential confusion and build configuration drift.

- Duplicate or inconsistent endpoint keys
  - File: `src/shared/endpoints/index.js`
  - Evidence: Both `Logout` and `logout` keys exist; code references `logout`. Prefer a single canonical key for maintainability.

- Asset folder layout is inconsistent
  - Path: `src/assets/fonts/images/...`
  - Evidence: `images` nested under `fonts`, and also custom assets under `android/app/src/main/assets/custom/` duplicate some SVGs.
  - Impact: Harder to discover/reference assets; increases risk of duplication.

- Tight coupling of API layer and auth state management side-effects
  - File: `src/redux/api/auth.js`
  - Evidence: `onQueryStarted` mutates auth state (tokens, user) directly within API definitions.
  - Impact: Harder to test and maintain. Consider separating state updates from API definitions.

- Broad persist configuration type
  - File: `src/redux/store.ts`
  - Evidence: `persistConfig: any`.
  - Impact: Loses type-safety in a typed code area.

### 4) Bad code usage patterns
- Swallowed errors
  - File: `src/redux/api/auth.js`
  - Evidence: `onQueryStarted` catch blocks are empty (`/* empty */`).
  - Impact: Silent failures, degraded UX/observability. Handle and surface errors appropriately.

- Potential Content-Type mismatch when sending FormData
  - File: `src/redux/api/auth.js`
  - Evidence: Global headers set `content-type: application/json` while mutations pass `formdata`/`formData` bodies.
  - Impact: Incorrect encoding; servers may misinterpret payloads. Let fetch set `Content-Type` for `FormData` or send JSON bodies.

- Unconditional Redux DevTools in store
  - File: `src/redux/store.ts`
  - Evidence: `devTools: true` not gated by `__DEV__` or environment.
  - Impact: Debug instrumentation in production builds.

- Console logging sensitive or verbose state
  - Files: `src/screens/home/index.js`, `src/redux/api/auth.js`
  - Impact: Token/PII leakage and noisy logs.

- Android networking and signing misconfiguration (production)
  - Files: `android/app/src/main/AndroidManifest.xml`, `android/app/build.gradle`
  - Evidence: Cleartext traffic allowed; release signing uses debug keystore; no minify/obfuscation.
  - Impact: Security and integrity risks.

---

Recommended next steps (non-exhaustive):
- Disable cleartext traffic in production (Android) and remove iOS ATS exceptions for production builds; use HTTPS endpoints.
- Create a proper release signing config and remove `debug.keystore` from VCS; enable R8/ProGuard with a minimal ruleset.
- Store auth tokens in secure storage (Keychain/Keystore) and avoid persisting them via Redux Persist/AsyncStorage.
- Remove sensitive `console` statements and gate any debug logs behind `__DEV__`.
- Reconcile auth header scheme with backend (use `Bearer <token>` if applicable).
- Standardize the codebase language (all TS or all JS); remove duplicate `App` entry files.
- Clean up endpoints naming and deduplicate assets; reorganize `assets/` into clear top-level folders.
- Replace empty catches with meaningful handling and align request `Content-Type` with payloads.
- Review and update dev tooling (ESLint, Prettier, TypeScript, Jest) and library versions within RN 0.76.x compatibility.


