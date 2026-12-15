
## Firebase setup

The static site uses Firebase Authentication and Cloud Firestore.
The web API key in `firebase-config.js` identifies the public Firebase app; access
is controlled by Firebase Authentication and the rules in `firestore.rules`.
Payment screenshots are resized and compressed in the browser, then stored in the
order document to avoid requiring a paid Cloud Storage bucket.

Before using the site:

1. In Firebase Console, enable **Authentication → Sign-in method → Email/Password** and **Anonymous**.
2. Add the admin user `arroton52@gmail.com` under **Authentication → Users** and set its password.
3. Create a Cloud Firestore database and publish the contents of `firestore.rules` in its Rules tab.
4. In **Authentication → Settings → Authorized domains**, add `arroton52-eng.github.io`.
5. Deploy the site files to GitHub Pages. Admin and order data will then sync through Firebase.

The Firebase CLI deployment was not completed in this environment because Firebase
account authentication was unavailable. Updated rules must be published in the
Console before accepting orders. Existing browser-only localStorage data is not
migrated automatically. Cloud Storage is not required.
