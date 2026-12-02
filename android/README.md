# MarketMitra Android release

The native Android project for `app.marketmitra.android` is created and maintained with Google Bubblewrap. Keep signing credentials outside the repository.

## Prerequisites

- Node.js
- Java JDK compatible with Android Gradle
- Android SDK platform and build tools
- Bubblewrap CLI (`npx @bubblewrap/cli`)
- The production signing keystore

## Initialize

Set `marketMitraHost` to your deployment hostname in a local Gradle properties file. Use a local copy of the template with the corresponding HTTPS URLs if you regenerate the native project.

```powershell
npx @bubblewrap/cli init --manifest=android/twa-manifest.template.json
```

Generate the TWA project outside the repository first if Bubblewrap prompts for output location, then configure the checked-in release scripts around that project.

## Signing

Never add the keystore, passwords, or aliases to Git. Supply these values through environment variables or a protected local properties file ignored by Git:

```text
MARKETMITRA_ANDROID_KEYSTORE=C:\secure\path\marketmitra-release.jks
MARKETMITRA_ANDROID_KEY_ALIAS=<alias>
MARKETMITRA_ANDROID_KEYSTORE_PASSWORD=<password>
MARKETMITRA_ANDROID_KEY_PASSWORD=<password>
```

Before publishing a signed release, add its package ID and SHA-256 signing certificate fingerprint to `public/.well-known/assetlinks.json` with the `delegate_permission/common.handle_all_urls` relation.

## Release sequence

1. Increment `appVersionName` and `appVersionCode`.
2. Build the signed release APK.
3. Verify its package and signer with `apksigner verify --print-certs`.
4. Install the APK on a physical Android device and run the production site.
5. Publish the verified APK to your release storage.
6. Update `public/android-release.json` with the verified version, size and download URL, and set `available` to `true`.
7. Verify the download URL and asset-links endpoint before deployment.
