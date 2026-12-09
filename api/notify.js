import { cert, getApp, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import { getMessaging } from 'firebase-admin/messaging';

function getAdminApp() {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!raw) throw new Error('FIREBASE_SERVICE_ACCOUNT_JSON is not configured.');
  const serviceAccount = JSON.parse(raw);
  return getApps().length ? getApp() : initializeApp({
    credential: cert(serviceAccount),
    projectId: serviceAccount.project_id
  });
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed.' });
  try {
    const authorization = req.headers.authorization || '';
    const match = authorization.match(/^Bearer (.+)$/);
    if (!match) return res.status(401).json({ error: 'Sign-in is required.' });

    const app = getAdminApp();
    const auth = getAuth(app);
    const db = getFirestore(app);
    const decoded = await auth.verifyIdToken(match[1]);
    const adminDoc = await db.collection('admins').doc(decoded.uid).get();
    if (!adminDoc.exists || !['superadmin', 'content-manager'].includes(adminDoc.data().role)) {
      return res.status(403).json({ error: 'Administrator permission is required.' });
    }

    const now = Date.now();\n    const rateRef = db.collection('apiRateLimits').doc(`notify-${decoded.uid}`);\n    const allowed = await db.runTransaction(async (tx) => {\n      const snap = await tx.get(rateRef);\n      const data = snap.exists ? snap.data() : {};\n      const windowStart = Number(data.windowStart || 0);\n      const count = windowStart > now - 60_000 ? Number(data.count || 0) : 0;\n      if (count >= 5) return false;\n      tx.set(rateRef, { windowStart: count ? windowStart : now, count: count + 1, updatedAt: new Date(now) });\n      return true;\n    });\n    if (!allowed) return res.status(429).json({ error: 'Too many notification requests. Please wait one minute and try again.' });\n\n    const announcementId = req.body?.announcementId;
    if (typeof announcementId !== 'string' || !announcementId.trim()) {
      return res.status(400).json({ error: 'A valid announcement ID is required.' });
    }
    const announcementDoc = await db.collection('announcements').doc(announcementId).get();
    if (!announcementDoc.exists || announcementDoc.data().published !== true) {
      return res.status(404).json({ error: 'Published announcement not found.' });
    }

    const announcement = announcementDoc.data();
    const tokenSnapshot = await db.collectionGroup('fcmTokens').get();
    const tokenDocs = tokenSnapshot.docs.filter((doc) => typeof doc.data().token === 'string' && doc.data().token.length > 0);
    let sent = 0;
    let failed = 0;
    const invalidDocs = [];

    for (let i = 0; i < tokenDocs.length; i += 500) {
      const batch = tokenDocs.slice(i, i + 500);
      const response = await getMessaging(app).sendEachForMulticast({
        tokens: batch.map((doc) => doc.data().token),
        notification: {
          title: announcement.title || 'New Infoshield Academy update',
          body: announcement.body || 'There is new learning content in the Academy.'
        },
        data: { announcementId },
        webpush: {
          notification: { icon: '/favicon.ico', tag: announcementId, renotify: false },
          fcmOptions: { link: new URL('/', process.env.APP_BASE_URL || 'https://infoshield-academy.vercel.app').toString() }
        }
      });
      sent += response.successCount;
      failed += response.failureCount;
      response.responses.forEach((result, index) => {
        if (!result.success && ['messaging/registration-token-not-registered', 'messaging/invalid-registration-token'].includes(result.error?.code)) {
          invalidDocs.push(batch[index].ref);
        }
      });
    }

    if (invalidDocs.length) {
      const batch = db.batch();
      invalidDocs.forEach((ref) => batch.delete(ref));
      await batch.commit();
    }
    return res.status(200).json({ sent, failed, removedExpiredTokens: invalidDocs.length });
  } catch (error) {
    console.error('Academy push notification error:', error);
    return res.status(500).json({ error: error.message || 'Push notification delivery failed.' });
  }
}
