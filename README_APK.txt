MYANVELO V3 — Android source & APK build project
====================================

This ZIP contains the editable MYANVELO web application source and a repeatable Capacitor/GitHub Actions workflow. Android Studio's native project is generated during the build.

Implemented in this project
---------------------------
- MYANVELO app branding and the supplied logo for web/PWA and Android launcher icons.
- Burmese/English interface switch; language choice is saved on the device.
- Local IndexedDB vault encrypted with AES-GCM. A password-derived key (PBKDF2-SHA-256) is used; the key is held in memory while the app session is open.
- Existing Iris transaction data stored under the old localStorage key is migrated into the encrypted vault on first run. The old key is deleted only after the encrypted vault write succeeds.
- Encrypted JSON backup with AES-GCM, integrity verification, restore preview, and merge/replace options.
- CSV export/import for documented transaction columns, duplicate candidate detection, and pre-import reconciliation preview.
- Monthly budget status, savings goal progress/estimate, recurring bill due reminders when the app is opened, three-month net cash-flow estimate, quick-entry templates, keyword-to-category rules, audit history, and undo of the most recent deletion.
- Receipt photo attachment (image stored inside the encrypted transaction vault; backup size may increase), speech-to-text description entry where browser/Android speech recognition is supported, and optional browser notification permission while the app is open.
- PIN failed-attempt throttling (5 failures trigger a 30-second cooldown) and existing 60-second background auto-lock.
- GitHub Actions workflows for debug APK and Android release-variant APK artifacts.
- External html2pdf/CDN runtime was removed; PDF reports use the Android/browser print-to-PDF flow. No Excel library is bundled. Cloud Backup, Multi-device Sync, and AI Finance Assistant are intentionally excluded.

Important security and compatibility notes
------------------------------------------
- On first launch, set a separate data password of at least 8 characters. This is not the optional app PIN. Losing the data password means the local vault cannot be decrypted. Keep an encrypted backup and its password separately.
- Legacy transactions are migrated; legacy PIN hash, biometric credential, exchange-rate preferences, and language preference remain in local preferences. The app PIN remains a screen lock and is not an encryption key.
- Backups require their own password; forgotten vault or backup passwords cannot be reset.
- Recurring reminders still appear in-app when opened. The browser notification permission option is best-effort and does not schedule Android background notifications while the app is closed. No home-screen widget or background work is included.
- CSV import expects Date, Type, Amount, Currency columns; Category, Description, and MMK rate are optional. Duplicate matching is heuristic. Review the preview against your bank statement before importing.
- The app ID remains `com.iris.financetracker` for identity compatibility. A debug APK signed with a different debug key may require uninstalling the previous APK; uninstalling can erase local app data. Export a backup first.
- Dependency audit (Dec 2026): `npm audit --omit=dev` reported no production/runtime findings. Full `npm audit` flagged 5 findings in the Capacitor 6 build CLI/transitive dev-tool chain (including a critical `tar` advisory); the audit offered a fix only by moving to Capacitor CLI 8.6.3, a major compatibility change. This project keeps Capacitor 6 aligned with its Android/Core packages; use trusted source in CI and plan a tested major upgrade rather than applying an unverified override.
- Build success is not a substitute for testing on real devices. Check file downloads/sharing, vault migration, backup/restore, biometric/PIN flow, translations, and offline operation on supported Android versions.
- This sandbox has no Android SDK, so the native Gradle `assembleDebug` step was not run here. `npm install`, Capacitor Android project generation/icon application/sync, JavaScript syntax checks, static DOM/i18n checks, and browser-like smoke tests covering legacy migration, encrypted IndexedDB storage, entry persistence, language switching, backup export, restore preview/merge, and vault lock/unlock passed. Android UI, Gradle assembly, and on-device behavior still require testing.

Build with GitHub Actions (no local Android SDK required)
-------------------------------------------------------
1. Create a GitHub repository and upload/extract all files in this ZIP, including `.github/workflows/`, `scripts/`, and `android-icons/`.
2. Push to `main` or `master`, or manually run “Build MYANVELO Android debug APK” in GitHub Actions.
3. When it succeeds, download the `MYANVELO-debug-apk` artifact. Extract it to get `app-debug.apk`.

Build locally
-------------
Requires Node.js 20, Java 17, Android SDK/Android Studio, and internet access for dependencies.

```sh
npm ci
npm run android:init
cd android
./gradlew assembleDebug
```

APK output: `android/app/build/outputs/apk/debug/app-debug.apk`.

Project files
-------------
- `index.html`, `style.css`, `app.js`: UI and application logic.
- `manifest.json`, `sw.js`: PWA metadata and offline cache.
- `capacitor.config.json`, `package.json`: app identity and build setup.
- `scripts/apply-icons.cjs`: applies the supplied logo to generated Android resources.
- `android-icons/`: launcher icon source PNGs at Android density sizes.
- `.github/workflows/build-apk.yml`: cloud debug-build workflow.

V3 additions and release note
-----------------------------
- Receipt images are attached to transaction records and remain inside the encrypted vault and encrypted JSON backup. Keep receipt images modest to avoid large backups; images over 8 MB are rejected.
- Voice entry uses the browser SpeechRecognition API if present; it may be unavailable or not support Myanmar speech on some Android builds. Android keyboard dictation remains a fallback.
- The release workflow builds and signs `MYANVELO-release-signed.apk` with a private keystore supplied through GitHub Actions repository secrets. Signing secrets are required; the workflow fails rather than publishing an unsigned release APK.

Create a private release keystore locally (keep it safe; never commit it):
```sh
keytool -genkeypair -v -keystore myanvelo-release.jks -alias myanvelo -keyalg RSA -keysize 2048 -validity 10000
base64 -w 0 myanvelo-release.jks > myanvelo-release.jks.base64
```
In GitHub repository Settings > Secrets and variables > Actions, add:
- `SIGNING_KEY_BASE64`: entire contents of `myanvelo-release.jks.base64`
- `KEYSTORE_PASSWORD`: keystore password
- `KEY_ALIAS`: `myanvelo`
- `KEY_PASSWORD`: key password

Then push a `v3.0.0`-style tag or manually run “Build and sign MYANVELO Android release APK” from Actions. Download the `MYANVELO-signed-release-apk` artifact. Back up the keystore and passwords securely; the same signing identity is needed for future app updates.
- The app remains a Capacitor 6 web app. Native Android background notification scheduling and native biometric plugin conversion are not claimed as complete; test on real target Android devices before publishing.


Direct Signed Release Build Note (Updated)
-----------------------------------------
- `signing/MYANVELO-release-signing.jks` is bundled directly in this archive and configured in `.github/workflows/build-release-apk.yml` so you can build `MYANVELO-release-signed.apk` without configuring GitHub repository secrets. Keep the repository private.
