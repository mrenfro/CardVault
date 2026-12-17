# Card Vault

A private, offline wallet for credit cards and logins. Everything is encrypted
on the device with a master password. There are no accounts, no servers and no
cloud sync.

## Security model

- **Encryption:** AES-256-GCM. The key is derived from the master password with
  PBKDF2-SHA256 (600,000 iterations) and a random 16-byte salt. Only ciphertext is stored.
- **No network:** the page's Content-Security-Policy blocks all requests, and the
  Android app doesn't request the `INTERNET` permission.
- **Auto-lock:** after 2 minutes idle, and whenever the app goes to the background.
- **Clipboard:** copied values are cleared after 30 seconds. On Android they're also
  marked sensitive, which hides them from clipboard previews.
- **Android extras:** `FLAG_SECURE` blocks screenshots and the recent-apps preview,
  and cloud backup and device transfer are disabled for the app's data.
- **Backups** are exported still encrypted, as JSON, and restored from that file.

There is no password recovery. If you forget the master password, the data cannot be opened.

## Layout

| Folder | What it is |
|---|---|
| `web/` | The app as a standalone web app (installable PWA, works offline). |
| `android/` | Drop-in files for an Android Studio "Empty Views Activity" project. See [`android/SETUP.md`](android/SETUP.md). |

The single source of the app is `card-vault.html`. The copy in
`android/app/src/main/assets/www/` must match `web/card-vault.html`.

## Web version

Serve `web/` over HTTPS or from `http://localhost`, since browsers only allow the
encryption API on secure pages. Open `card-vault.html` and install it from the browser menu.
To ship an update, bump `CACHE` in `sw.js`.

## Android version

Follow [`android/SETUP.md`](android/SETUP.md). In short: create an Empty Views Activity
project with the package `com.personal.cardvault`, copy `android/app` over it, add
`androidx.webkit:webkit`, then build a signed release APK.

## Never commit

- Your signing keystore (`*.jks`, `*.keystore`) or its passwords.
- Vault backups (`card-vault-backup-*.json`). They're encrypted, but they still don't belong in a repo.
- Built APKs.

`.gitignore` covers these.
