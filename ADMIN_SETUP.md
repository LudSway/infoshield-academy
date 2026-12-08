# Infoshield Academy administration setup

The Admin Portal is part of the learner application. It uses Firebase Authentication and Firestore role documents.

## 1. Publish the Firestore security rules

1. Open the Firebase project: https://console.firebase.google.com/project/infoshield-academy/firestore
2. Open **Firestore Database → Rules**.
3. Replace the current rules with the contents of `firestore.rules` in this repository.
4. Select **Publish**.

Do this before creating administrator roles. The rules allow learners to read published course content and announcements, while only assigned administrators can manage them.

## 2. Assign the first Super Admin

1. Open the Academy and sign in using the Google or email account that should own administration.
2. Select **Admin Portal** in the top navigation.
3. The setup screen displays that account's Firebase Authentication user ID.
4. In Firebase Console, open **Firestore Database → Data** and create a collection named `admins`.
5. Use the signed-in user's exact Authentication UID as the document ID.
6. Add a string field named `role` with the value `superadmin`.
7. Sign out of the Academy and sign in again, then open **Admin Portal**.

The initial role document must be created by the Firebase project owner in the Firebase Console. The application intentionally does not allow a learner to grant themselves administrator access.

## 3. Add Content Managers

A Super Admin can open **Admin Portal → Admin access** and assign the `content-manager` role using the intended person's Firebase Authentication UID.

- **Super Admin:** learner management, administrator roles, courses, lessons and announcements.
- **Content Manager:** courses, lessons and announcements.

Only assign roles to trusted people.

## 4. Manage the Academy

- **Learners:** view registered learner profiles and progress, suspend or reactivate Academy access. Suspension is enforced in active sessions and on the next sign-in; it does not delete the person's Google or email account.
- **Courses & lessons:** edit the course JSON, save changes and publish. Keep course IDs, lesson order and existing lesson identifiers stable to preserve progress records. Published changes appear in the learner catalogue after a page refresh.
- **Announcements:** publish notices that appear on the learner homepage.

New learner profiles are created automatically when learners sign in. Account registration remains on the learner-facing sign-in page.

## Important limitations

This portal manages Academy access and Firestore learner profiles. It does not create, delete or disable Firebase Authentication accounts, send invitation emails, or provide a full audit log. Those functions require a trusted server-side Firebase Admin SDK service; never place a service-account key in the browser application.
