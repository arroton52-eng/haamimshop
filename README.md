
## Firebase setup

The static site uses Firebase Authentication, Cloud Firestore, and Cloud Storage.
The web API key in `firebase-config.js` identifies the public Firebase app; access
is controlled by Firebase Authentication and the rules in `firestore.rules` and
`storage.rules`.

Before using the site:

1. In Firebase Console, enable **Authentication → Sign-in method → Email/Password** and **Anonymous**.
2. Add the admin user `arroton52@gmail.com` under **Authentication → Users** and set its password.
3. Create a Cloud Firestore database and publish the contents of `firestore.rules` in its Rules tab.
4. Set up the default Cloud Storage bucket and publish `storage.rules` in Storage Rules.
5. In **Authentication → Settings → Authorized domains**, add `arroton52-eng.github.io`.
6. Deploy the site files to GitHub Pages. Admin and order data will then sync through Firebase.

The Firebase CLI deployment was not completed in this environment because Firebase
account authentication was unavailable. Rules must be published in the Console
before accepting orders. Existing browser-only localStorage data is not migrated
automatically.
