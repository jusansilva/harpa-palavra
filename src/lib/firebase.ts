import { getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getMessaging, isSupported, type Messaging } from "firebase/messaging";
import { Firestore, initializeFirestore, persistentLocalCache, persistentSingleTabManager } from "firebase/firestore";
const config={apiKey:process.env.NEXT_PUBLIC_FIREBASE_API_KEY,authDomain:process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,projectId:process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,storageBucket:process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,messagingSenderId:process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,appId:process.env.NEXT_PUBLIC_FIREBASE_APP_ID};
export function getFirebaseApp(){return getApps()[0]??initializeApp(config);}
export function getFirebaseAuth(){return getAuth(getFirebaseApp());}
export async function getFirebaseMessaging():Promise<Messaging|null>{if(typeof window==="undefined"||!(await isSupported()))return null;return getMessaging(getFirebaseApp());}
let db:Firestore|undefined;
export function getDb(){return db??=initializeFirestore(getFirebaseApp(),{localCache:persistentLocalCache({tabManager:persistentSingleTabManager({})})});}
