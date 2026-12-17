# Card Vault for Android: setup

## 1. Create the project
In Android Studio: **File > New > New Project > Empty Views Activity**, then enter:

| Field | Value |
|---|---|
| Name | `Card Vault` |
| Package name | `com.personal.cardvault` (must match exactly) |
| Language | Kotlin |
| Minimum SDK | API 26 (Android 8.0) |
| Build configuration language | Kotlin DSL |

Click **Finish** and wait for the first Gradle sync to complete.

## 2. Drop in these files
Copy the `app` folder from this zip over the project's `app` folder, replacing files when asked:

- `app/src/main/java/com/personal/cardvault/MainActivity.kt`
- `app/src/main/AndroidManifest.xml`
- `app/src/main/res/xml/data_extraction_rules.xml`
- `app/src/main/res/xml/backup_rules.xml`
- `app/src/main/assets/www/` (the web app: card-vault.html, icons, manifest)

(Studio's Project view: switch the dropdown at the top-left from "Android" to "Project" to see real folders.)

## 3. Add one library
Open `app/build.gradle.kts` and add this inside the `dependencies { ... }` block:

```kotlin
implementation("androidx.webkit:webkit:1.12.1")
```

Click **Sync Now**. If Studio offers a newer version, accepting it is fine.

## 4. App icon (optional)
Right-click `app/src/main/res` > **New > Image Asset**. Choose **Image** as the
asset type and select `assets/www/icon-512.png` as the path. Set the background
color to `#0F1115`, then click **Next > Finish**.

## 5. Build a signed APK
**Build > Generate Signed App Bundle or APK > APK > Next**
- Click **Create new...** to make a keystore. Save it somewhere safe and remember its passwords.
  **Every future update must be signed with this same key**, or it won't install over the old version.
- Choose **release**, then click **Create**.
- The APK ends up in `app/release/app-release.apk`.

## 6. Install
Copy the APK to your phone (USB cable or a local file share), tap it, and allow
"install unknown apps" for your file manager when Android asks.

## 7. Move your data
The app has its own storage, separate from the browser version.
1. In the browser version: **Settings > Export encrypted backup**.
2. In the new app: **Restore from backup**, pick the file, and unlock with the
   password that was active when you made the backup.

Once you've confirmed everything is there, you can uninstall the browser version and shut down the VM.

## Troubleshooting
- **Blank white page / "ERR_CACHE_MISS"**: some WebView versions want the network
  permission even for internal pages. Add
  `<uses-permission android:name="android.permission.INTERNET" />` above `<application>`
  in AndroidManifest.xml. The page's own security policy still blocks all network requests.
- **"Theme.CardVault not found"**: your theme got a different name. Open
  `res/values/themes.xml` and use the name shown there in AndroidManifest.xml.
- **Red errors in MainActivity on imports**: make sure step 3 synced.

## Updating later
Edit `assets/www/card-vault.html`, increase `versionCode` in `app/build.gradle.kts`,
rebuild with the same keystore, and install over the top. Your data is kept.
