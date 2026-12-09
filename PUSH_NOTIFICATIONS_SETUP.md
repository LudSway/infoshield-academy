# Infoshield Academy push notifications

Push notifications use Firebase Cloud Messaging (FCM). Learners must sign in and enable device notifications once on each browser/device.

## Firebase Console setup

1. Open Firebase Console → Project settings → Cloud Messaging.
2. Under Web configuration, create or select a Web Push certificate and copy its public key (VAPID key).
3. In Vercel → infoshield-academy → Settings → Environment Variables, add:
   - `VITE_FIREBASE_VAPID_KEY`: the public Web Push certificate key.
   - `FIREBASE_SERVICE_ACCOUNT_JSON`: the complete JSON for a Firebase service account belonging to this Firebase project. Keep this server-only; never add a `VITE_` prefix.
   - `APP_BASE_URL`: `https://infoshield-academy.vercel.app`
4. For the service account, use Firebase Console → Project settings → Service accounts → Generate new private key. Store the full JSON value securely in Vercel. Do not paste the private key into source code, GitHub, chat, or a learner-facing page.
5. Redeploy the Vercel production project after adding the environment variables.

## Firebase App Check (recommended before enforcement)

1. In Firebase Console, open **App Check** and register the Academy web app with **reCAPTCHA Enterprise**.
2. Copy the public site key and add it to Vercel as `VITE_RECAPTCHA_ENTERPRISE_SITE_KEY` for Production and Preview.
3. Redeploy. The client initializes App Check when this variable is present.
4. Start in monitoring mode. Review legitimate traffic and app-check metrics before enabling enforcement for Firestore. Do not enforce until the production deployment has the site key and normal learner flows have been tested.
5. Never expose service-account credentials or private keys in a `VITE_` variable.

## Firestore

Publish the latest `firestore.rules` in Firebase Console → Firestore Database → Rules. The new nested rule allows a signed-in learner to register, refresh, and remove only their own browser push token.

## Learner setup

Learners sign in, open **Updates** in the Academy header, and choose **Enable device notifications**. The browser asks for permission. The learner must allow it. They can repeat this on each device/browser they want to receive alerts on.

## Delivery

When an administrator publishes a course, simulator scenario update, or Academy announcement, the Academy creates a published announcement and calls `/api/notify`. The server verifies the administrator's Firebase ID token and role before sending FCM notifications to registered learner devices. Expired tokens are removed.

Push notifications require HTTPS and a browser that supports Firebase Cloud Messaging. iOS devices generally need the site installed as a Home Screen web app and notification permission granted. Browser and operating-system notification settings can still suppress alerts.
