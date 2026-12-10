import { cert, getApp, getApps, initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { createHmac } from 'node:crypto';
function adminApp(){const raw=process.env.FIREBASE_SERVICE_ACCOUNT_JSON;if(!raw)throw new Error('FIREBASE_SERVICE_ACCOUNT_JSON is not configured.');const account=JSON.parse(raw);return getApps().length?getApp():initializeApp({credential:cert(account),projectId:account.project_id});}
function signatureFor(secret,payload){return createHmac('sha256',secret).update(JSON.stringify(payload)).digest('hex');}
function safeEqual(a,b){if(typeof a!=='string'||typeof b!=='string'||a.length!==64||b.length!==64)return false;let diff=0;for(let i=0;i<64;i++)diff|=a.charCodeAt(i)^b.charCodeAt(i);return diff===0;}
export default async function handler(req,res){
 if(req.method!=='GET')return res.status(405).json({valid:false,error:'Method not allowed.'});
 res.setHeader('Cache-Control','no-store');res.setHeader('X-Robots-Tag','noindex, nofollow');
 try{
  const id=String(req.query?.id||'').trim();if(!/^INF-\d{4}-[A-F0-9]{24}$/.test(id))return res.status(400).json({valid:false,error:'Enter a valid certificate reference.'});
  const secret=process.env.CERTIFICATE_SIGNING_SECRET;if(!secret||secret.length<32)return res.status(503).json({valid:false,error:'The verification service is not configured yet.'});
  const snap=await getFirestore(adminApp()).collection('certificates').doc(id).get();if(!snap.exists)return res.status(404).json({valid:false,error:'No matching certificate was found in the Academy register.'});
  const r=snap.data(),payload={certificateId:r.certificateId,uid:r.uid,learnerName:r.learnerName,courseId:r.courseId,courseTitle:r.courseTitle,issuedAt:r.issuedAt,kind:r.kind};
  const valid=safeEqual(r.signature,signatureFor(secret,payload));
  if(!valid)return res.status(200).json({valid:false,error:'The certificate record failed its authenticity check.'});
  return res.status(200).json({valid:true,certificateId:r.certificateId,learnerName:r.learnerName,courseTitle:r.courseTitle,issuedAt:r.issuedAt,status:r.status==='revoked'?'revoked':'active'});
 }catch(error){console.error('Certificate verification failed:',error);return res.status(500).json({valid:false,error:'The verification service is temporarily unavailable.'});}
}