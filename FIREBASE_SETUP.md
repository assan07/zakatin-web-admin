# Firebase Setup — Step-by-Step

> The Zakatin dashboard runs in **MOCK MODE** until you add Firebase env vars.
> Once added, the app automatically switches to real Firebase — no code changes.

## 1. Create Firebase project

1. Open https://console.firebase.google.com
2. **Add project** → enter a name (e.g. `zakatin-prod`) → follow the wizard.
3. (Optional) Disable Google Analytics if you don't need it.

## 2. Register a Web app

1. In **Project Overview** click the **Web** icon `</>`.
2. Nickname: `Zakatin Admin Dashboard` → **Register**.
3. Copy the `firebaseConfig` object — you'll need these 6 values.

## 3. Enable Email/Password Authentication

1. **Authentication** → **Get started** → **Sign-in method**.
2. Enable **Email/Password** (leave email-link disabled unless needed).

## 4. Create your first admin user

1. **Authentication → Users → Add user**.
2. Email + a strong password → **Add user**.
3. **Copy the UID** that appears next to the user.

## 5. Provision Firestore

1. **Firestore Database** → **Create database**.
2. Choose **Start in production mode**.
3. Pick region close to your users (e.g. `asia-southeast2` for Indonesia).

## 6. Bootstrap the admin role document

In the Firestore Database UI:

1. **Start collection** → ID: `users` → **Next**.
2. **Document ID**: paste the UID from step 4.
3. Add fields:

| Field        | Type   | Value                       |
| ------------ | ------ | --------------------------- |
| `role`       | string | `admin`                     |
| `displayName`| string | `Ahmad Hidayat`             |
| `village`    | string | `Desa Sukamaju`             |
| `email`      | string | (same as Auth user email)   |

4. **Save**.

## 7. Deploy security rules (recommended)

The project includes `/app/firestore.rules`. Deploy with the Firebase CLI:

```bash
npm install -g firebase-tools
firebase login
firebase use --add  # pick your project, alias as 'default'
firebase deploy --only firestore:rules
```

Or paste the contents of `firestore.rules` into **Firestore Database → Rules** in the console and publish.

## 8. Plug credentials into the dashboard

Edit `/app/.env` (this file is git-ignored). Add the 6 (or 7) values:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSy...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=zakatin-prod.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=zakatin-prod
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=zakatin-prod.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=1234567890
NEXT_PUBLIC_FIREBASE_APP_ID=1:1234567890:web:abc123
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=G-XXXXXXX   # optional
```

Restart the dev server:

```bash
sudo supervisorctl restart nextjs
```

## 9. Verify

- Open `/login` — you should see a small badge change from **Demo Mode** to **Firebase**.
- Sign in with the admin email/password from step 4. → you should land in `/dashboard`.
- Try signing in with a **non-admin** user (one without `users/{uid}.role == 'admin'`) — the **Akses Ditolak** screen should appear.

## 10. Flutter app integration

The Flutter app should write to these collections (the dashboard reads them):

- `muzakki/{id}` — zakat payers
- `mustahiq/{id}` — zakat recipients (8 asnaf)
- `distributions/{id}` — active distributions
- `distribution_history/{id}` — historical distributions
- `devices/{id}` — device sync metadata
- `settings/{id}` — e.g. `settings/rice_price`, `settings/distribution_config`

The dashboard's repository layer (`/app/services/repositories/`) already targets
these exact collection names — once Flutter starts writing, the dashboard will
automatically pick up data.
