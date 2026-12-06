MYANVELO — local-first finance planner

The app stores transactions in an encrypted IndexedDB vault on this device. On first launch, create a data password of at least 8 characters. This password is separate from the optional screen-lock PIN. If you forget it, the vault cannot be recovered.

Use Settings > Encrypted backup & restore to create a password-protected JSON backup. Keep both the file and its password safely. Restore supports preview, merge, or replace. CSV export/import supports transaction rows and flags possible duplicates for review.


Recurring-bill reminders show when the app is opened; this build does not send background notifications. Test downloads, imports, restore, biometrics, and app lock on your own Android device.

For Android debug APK build steps, see README_APK.txt. The GitHub Actions workflow builds the debug APK and publishes an artifact.

Release APK signing: see README_APK.txt for GitHub Actions secrets and keystore setup. Cloud Backup, Multi-device Sync, and AI Finance Assistant are not included; app data and encrypted file backup remain local/user-controlled.
