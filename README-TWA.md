# Android TWA project

This is an Android Studio source project configured to launch:

`https://ovoindonesiabysuperbank-jade.vercel.app/`

Application ID (taken from the supplied `assetlinks.json` configuration):
`app.vercel.ovoindonesiabysuperbank.twa`

## Included
- Android TWA launcher using Android Browser Helper
- Black Android status bar and navigation bar theme
- Supplied PWA icon assets
- Existing Digital Asset Links JSON at `public/.well-known/assetlinks.json`
- Supplied keystore copied as `signing/upload-key.keystore`

## Important deployment step
Deploy the file at:

`public/.well-known/assetlinks.json`

so that this exact URL returns JSON over HTTPS:

`https://ovoindonesiabysuperbank-jade.vercel.app/.well-known/assetlinks.json`

The website-to-app statement must contain the exact application ID and SHA-256 fingerprint used by the installed APK. The included file was carried over from the supplied archive; its association was not live-verified.

## Signing
For a release build, create `keystore.properties` in the project root (this file is git-ignored):

```properties
storeFile=signing/upload-key.keystore
storePassword=YOUR_KEYSTORE_PASSWORD
keyAlias=YOUR_KEY_ALIAS
keyPassword=YOUR_KEY_PASSWORD
```

Use the exact alias/password associated with the supplied keystore. Do not share these values.

## Build
Open this folder in Android Studio (JDK 17, Android SDK 35), allow Gradle sync, then run:

```bash
./gradlew assembleDebug
```

For a signed release, after creating `keystore.properties`:

```bash
./gradlew assembleRelease
```

The output APK is under `app/build/outputs/apk/`.

## Verification limitation
A verified TWA hides browser UI only after Digital Asset Links verification succeeds. If the file is missing, inaccessible, redirected incorrectly, or its package/fingerprint does not match the signing certificate, Chrome falls back to Custom Tab UI. This source project has not been compiled or installed in this environment.
