# Infoshield Academy

A separate, mobile-friendly cybersecurity learning portal built with React, Vite and Firebase.

## MVP features
- Public homepage and course catalogue
- Three cybersecurity courses, from beginner to intermediate
- Structured lessons, curated YouTube learning links and practical defensive exercises
- Interactive knowledge checks with instant feedback
- Lesson completion and learner progress dashboard
- Firebase email/password registration and login
- Firestore learner progress sync when configured
- Future learning areas for Data Protection, Information Security Governance, Risk & Compliance, and AI Governance

## Run locally
1. Install Node.js 20 or later.
2. Copy .env.example to .env and add the Firebase Web App configuration.
3. Run npm install, then npm run dev.

## Firebase setup
Use the dedicated Firebase project infoshield-academy. Add a Web App, enable Authentication with Email/Password, create a Cloud Firestore database, and publish firestore.rules. Add the six VITE_FIREBASE values to the local environment and Vercel project settings. Never place service-account private keys in Vite environment variables.

## Vercel
Connect this repository to a Vercel project. Framework: Vite. Build command: npm run build. Output directory: dist.

## Production checklist
Add admin roles and course authoring, trusted certificate issuance and public verification, privacy notice and retention policy, and thoroughly test Firestore security rules. Expand isolated defensive labs and accessibility testing.

All exercises focus on defensive awareness and authorised learning. Never target real systems without explicit authorisation.
