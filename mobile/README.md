# Moonfall on Android and iOS

The native clients bundle the production WebGL game, all five model packs and all 154 sheets with thumbnails. The local builds support solo, Hunt, Forty Nights and daily trials. Private rooms require the hosted game server. Progress lives on this device and can be lost on uninstall.

## Build

Use Node 24. From the repository root run the following commands in order. Synchronization regenerates Android plugin files, so finish it before starting Gradle.

```sh
npm ci
npm test
npm run build
cd mobile
npm ci
npm run sync
```

For Android, use JDK 21 with Android SDK 36 and build tools 35.0.0. From mobile run the following commands.

```sh
(cd android && ./gradlew :app:assembleDebug :app:bundleRelease)
python3 verify.py
```

The APK in android/app/build/outputs/apk/debug is for testing. The AAB in android/app/build/outputs/bundle/release needs the publisher's upload signature. Keep signing keys outside the repository. Verify the app ID and increment versionCode before subsequent uploads.

On a Mac, open ios/App/App.xcodeproj in Xcode, resolve Swift packages, select the developer team and confirm the bundle identifier. To check compilation without a signing identity run the following command from mobile.

```sh
xcodebuild -project ios/App/App.xcodeproj -scheme App -destination 'generic/platform=iOS Simulator' CODE_SIGNING_ALLOWED=NO build
```

For distribution, archive a signed device build and validate through App Store Connect. Both clients currently use com.collectiveai.moonfall as a provisional identifier.

## Release checks

- On physical devices, install clean, launch offline, switch between artwork and 3D, then play a full match in portrait and landscape. Check safe areas, background pause, audio resume, Crown vibration, saved trials and Android Back.
- Validate on the Galaxy A15 and iPad with consecutive runs through all three realms. Record sustained frame rate, memory pressure, thermal behavior and crash logs.
- Confirm distribution rights for the supplied sheets, fonts and third-party assets. Review NOTICE and include the required credits.
- Confirm publisher details, privacy policy, support URL, privacy disclosures, content ratings and actual device screenshots before release.

## Store copy draft

**Moonfall • The Last Magus**

Choose one of nine heroes and outlast fifteen rivals as the eclipse closes in. Hold a moon seal to charge your Crown, switch spells to chain a combo, or blink away and detonate your echo. Hunt three guardians, take on Forty Nights, and spend earned moonstones on talents at the Observatory.

## Rebuild the seal

Run `blender -b -t 4 -P forge-moon.py` from the repository root and `python3 icons.py` from mobile with Pillow installed. Rebuild the web client and synchronize again.
