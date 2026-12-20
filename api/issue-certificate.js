import { cert, getApp, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import { createHmac, randomBytes } from 'node:crypto';

function adminApp(){const raw=process.env.FIREBASE_SERVICE_ACCOUNT_JSON;if(!raw)throw new Error('FIREBASE_SERVICE_ACCOUNT_JSON is not configured.');const account=JSON.parse(raw);return getApps().length?getApp():initializeApp({credential:cert(account),projectId:account.project_id});}
function signatureFor(secret,payload){return createHmac('sha256',secret).update(JSON.stringify(payload)).digest('hex');}
function timingSafeEqualHex(a,b){if(typeof a!=='string'||typeof b!=='string'||a.length!==b.length||a.length!==64||b.length!==64)return false;let diff=0;for(let i=0;i<a.length;i++)diff|=a.charCodeAt(i)^b.charCodeAt(i);return diff===0;}
export default async function handler(req,res){
 if(req.method!=='POST')return res.status(405).json({error:'Method not allowed.'});
 res.setHeader('Cache-Control','no-store');
 try{
  const secret=process.env.CERTIFICATE_SIGNING_SECRET;if(!secret||secret.length<32)return res.status(503).json({error:'Certificate signing is not configured yet. Please contact the Academy administrator.'});
  const match=(req.headers.authorization||'').match(/^Bearer (.+)$/);if(!match)return res.status(401).json({error:'Please sign in before issuing a certificate.'});
  const app=adminApp(),auth=getAuth(app),db=getFirestore(app),decoded=await auth.verifyIdToken(match[1]);
  const body=req.body||{},courseId=body.courseId,courseTitle=body.courseTitle,lessonIds=body.lessonIds,kind=body.kind==='programme'?'programme':body.kind==='reconcile'?'reconcile':'course';
  if(kind!=='reconcile'&&(typeof courseId!=='string'||!courseId||typeof courseTitle!=='string'||!courseTitle||!Array.isArray(lessonIds)||!lessonIds.length||lessonIds.length>250||lessonIds.some(x=>typeof x!=='string'||x.length>180)))return res.status(400).json({error:'The certificate request is incomplete.'});
  if(kind==='course'&&(courseId==='programme'||lessonIds.some((id,index)=>id!==courseId+':'+index)))return res.status(400).json({error:'The course completion reference is invalid.'});
  if(kind==='programme'&&courseId!=='programme')return res.status(400).json({error:'The programme certificate reference is invalid.'});
  const userRef=db.collection('users').doc(decoded.uid),userSnap=await userRef.get();if(!userSnap.exists||userSnap.data().status==='disabled')return res.status(403).json({error:'This learner account cannot receive a certificate.'});
  const staticCourses={
   'digital-world':{title:'Discovering the Digital World',lessonCount:7},
   'digital-skills':{title:'Digital Skills in Practice',lessonCount:9},
   'basics':{title:'Cybersecurity Foundations',lessonCount:6},
   'phishing':{title:'Phishing & Social Engineering',lessonCount:4},
   'operations':{title:'Security Operations & Incident Response',lessonCount:4},
   'emerging-ai':{title:'Emerging Threats & AI Security',lessonCount:6}
  };
  const [managedSnap,tombstoneSnap]=await Promise.all([db.collection('managedCourses').get(),db.collection('courseTombstones').get()]);
  const managedCourses=managedSnap.docs.filter(d=>d.data().published===true&&Array.isArray(d.data().lessons)).map(d=>({id:d.id,title:d.data().title,lessonCount:d.data().lessons.length}));
  const managedById=new Map(managedCourses.map(c=>[c.id,c])),deletedIds=new Set(tombstoneSnap.docs.map(d=>d.id));
  const catalogue=[...Object.entries(staticCourses).filter(([id])=>!deletedIds.has(id)).map(([id,v])=>managedById.get(id)||({id,...v})),...managedCourses.filter(c=>!staticCourses[c.id]&&!deletedIds.has(c.id))];
  if(kind==='reconcile'){
   const completed=new Set(Array.isArray(userSnap.data().done)?userSnap.data().done:[]);
   const eligible=catalogue.filter(c=>c.lessonCount>0&&Array.from({length:c.lessonCount},(_,i)=>c.id+':'+i).every(id=>completed.has(id)));
   if(eligible.length>catalogue.length)return res.status(400).json({error:'The completion record could not be reconciled.'});
   const issued=[];
   for(const course of eligible){
    const indexId=createHmac('sha256',secret).update(decoded.uid+'|'+course.id).digest('hex');
    const indexRef=db.collection('certificateIndexes').doc(indexId);
    const record=await db.runTransaction(async tx=>{
     const index=await tx.get(indexRef);
     if(index.exists){
      const existing=await tx.get(db.collection('certificates').doc(index.data().certificateId));
      if(existing.exists)return existing.data();
     }
     const certificateId='INF-'+new Date().getUTCFullYear()+'-'+randomBytes(12).toString('hex').toUpperCase();
     const issuedAt=new Date().toISOString();
     const payload={certificateId,uid:decoded.uid,learnerName:String(userSnap.data().displayName||decoded.name||decoded.email||'Infoshield Academy Learner').slice(0,160),courseId:course.id,courseTitle:course.title,issuedAt,kind:'course'};
     const record={...payload,signature:signatureFor(secret,payload),status:'active',createdAt:new Date()};
     tx.set(db.collection('certificates').doc(certificateId),record);
     tx.set(indexRef,{certificateId,uid:decoded.uid,courseId:course.id,createdAt:new Date()});
     return record;
    });
    issued.push({certificateId:record.certificateId,learnerName:record.learnerName,courseId:record.courseId,courseTitle:record.courseTitle,issuedAt:record.issuedAt,kind:record.kind,signature:record.signature,status:record.status});
   }
   return res.status(200).json({reconciled:true,issued,completedCourses:eligible.length});
  }
  let expectedLessonIds=[];
  if(kind==='course'){
   const trusted=catalogue.find(c=>c.id===courseId);
   if(!trusted)return res.status(404).json({error:'This course is not in the published Academy catalogue.'});
   if(courseTitle!==trusted.title||lessonIds.length!==trusted.lessonCount||lessonIds.some((id,index)=>id!==courseId+':'+index))return res.status(400).json({error:'The certificate request does not match the published course structure.'});
   expectedLessonIds=lessonIds;
  }else{
   if(courseTitle!=='Infoshield Academy Learning Programme')return res.status(400).json({error:'The programme certificate details are invalid.'});
   expectedLessonIds=catalogue.flatMap(c=>Array.from({length:c.lessonCount},(_,i)=>c.id+':'+i));
   if(lessonIds.length!==expectedLessonIds.length||expectedLessonIds.some(id=>!lessonIds.includes(id)))return res.status(400).json({error:'The programme certificate request does not match the published Academy catalogue.'});
  }
  const completed=new Set(Array.isArray(userSnap.data().done)?userSnap.data().done:[]);if(!expectedLessonIds.every(id=>completed.has(id)))return res.status(403).json({error:'The Academy progress record does not show all required lessons as complete yet.'});
  const now=Date.now(),rateRef=db.collection('apiRateLimits').doc('certificate-'+decoded.uid);
  const allowed=await db.runTransaction(async tx=>{const snap=await tx.get(rateRef);const data=snap.exists?snap.data():{};const start=Number(data.windowStart||0),count=start>now-60000?Number(data.count||0):0;if(count>=5)return false;tx.set(rateRef,{windowStart:count?start:now,count:count+1,updatedAt:new Date(now)});return true;});
  if(!allowed)return res.status(429).json({error:'Too many certificate requests. Please wait a minute and try again.'});
  const learnerName=String(userSnap.data().displayName||decoded.name||decoded.email||'Infoshield Academy Learner').slice(0,160);
  const indexId=createHmac('sha256',secret).update(decoded.uid+'|'+courseId).digest('hex');
  const indexRef=db.collection('certificateIndexes').doc(indexId);
  const certificate=await db.runTransaction(async tx=>{
   const index=await tx.get(indexRef);
   if(index.exists){const existing=await tx.get(db.collection('certificates').doc(index.data().certificateId));if(existing.exists)return existing.data();}
   const certificateId='INF-'+new Date().getUTCFullYear()+'-'+randomBytes(12).toString('hex').toUpperCase();
   const issuedAt=new Date().toISOString();
   const payload={certificateId,uid:decoded.uid,learnerName,courseId,courseTitle,issuedAt,kind};
   const signature=signatureFor(secret,payload);
   const record={...payload,signature,status:'active',createdAt:new Date()};
   tx.set(db.collection('certificates').doc(certificateId),record);
   tx.set(indexRef,{certificateId,uid:decoded.uid,courseId,createdAt:new Date()});
   return record;
  });
  return res.status(200).json({certificate:{certificateId:certificate.certificateId,learnerName:certificate.learnerName,courseId:certificate.courseId,courseTitle:certificate.courseTitle,issuedAt:certificate.issuedAt,kind:certificate.kind,signature:certificate.signature,status:certificate.status}});
 }catch(error){console.error('Certificate issuance failed:',error);return res.status(500).json({error:'The certificate could not be issued. Please try again.'});}
}