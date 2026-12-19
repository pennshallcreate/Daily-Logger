# Daily Logger

A small, password-protected journal for a phone browser. Record a day, revisit it in History, and save an encrypted backup. One entry per Eastern calendar date. No account service, analytics, API keys, external fonts, or third-party scripts.

## Getting started

- **Local copy** — Download [offline.html](./offline.html) with GitHub's **Download raw file** button. Open the saved file in a browser that supports Web Crypto and persistent storage for local files. Keep the same file, path, browser, and profile. Some phone file viewers only preview HTML or isolate storage. Before relying on it, save a test entry, fully close the file, reopen it and check History.
- **Web app** — If published, open the HTTPS site in Chrome on Android and choose **Add to Home screen** or **Install app**. On iPhone, open in Safari and use **Share → Add to Home Screen**. Launch from the new icon before setting your password. Installed apps and ordinary tabs can have separate storage. Open online once and verify it works in airplane mode before relying on offline access.
- Set a unique passphrase of 15 or more characters. A password manager can help. There is no recovery service. Each new browser can create an independent journal.
- Save before leaving the app. Hiding the page or two minutes of inactivity locks it and discards unsaved edits. Use **History** to edit an earlier entry. Workouts are manual. No data is synchronized to other apps.

## Backups and privacy

Use **Backup → Download backup** regularly. Store the .vault file privately, outside the browser. To restore, choose **Restore from backup** in a fresh browser profile, select the file and enter the original passphrase. Restore is only offered during setup so it cannot overwrite an existing journal. Browser data deletion, eviction, private browsing, or uninstalling the app can erase local entries.

The public code and setup page contain no journal data. Web Crypto derives a non-extractable AES-256-GCM key with PBKDF2-HMAC-SHA-256, 600,000 iterations and a random 16-byte salt. Every save encrypts the full journal with a fresh 12-byte IV. Only the encrypted envelope is stored in localStorage and exported. A strong passphrase matters because a copied file can be tried offline.

The downloaded offline.html has no remote dependencies and uses a policy that blocks network connections. Downloading the file or visiting a hosted version still exposes your connection IP to the provider. [GitHub Pages logs visitor IPs](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection). The hosted version may check for updates. Use a trusted browser and device. Extensions, a compromised device or host, and other scripts on the same origin can undermine protection. Avoid untrusted sites on the same origin. This app does not hide network traffic or protect an unlocked screen.

## Hosting

Serve the root directory over HTTPS or use GitHub Pages from the root of main. No build or server secrets are needed. The service worker caches only the app shell. When editing the embedded script, update its SHA-256 Content Security Policy hash and change the cache version in sw.js. Keep backups and credentials out of Git.
