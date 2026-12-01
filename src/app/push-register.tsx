"use client";
import { onAuthStateChanged } from "firebase/auth";
import { getToken, onMessage } from "firebase/messaging";
import { useEffect } from "react";
import { getFirebaseAuth, getFirebaseMessaging } from "@/lib/firebase";
import { savePushSubscription } from "@/lib/firestore";
export default function PushRegister(){useEffect(()=>{let unsubscribe:()=>void=()=>undefined;const stop=onAuthStateChanged(getFirebaseAuth(),async user=>{if(!user||!("Notification" in window)||Notification.permission==="denied")return;try{const messaging=await getFirebaseMessaging();if(!messaging)return;const registration=await navigator.serviceWorker.ready;const token=await getToken(messaging,{vapidKey:process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY,serviceWorkerRegistration:registration});if(token)await savePushSubscription(user.uid,token);unsubscribe=onMessage(messaging,payload=>{if(Notification.permission!=="granted")return;const notification=new Notification(payload.notification?.title||"Harpa & Palavra",{body:payload.notification?.body,icon:"/images/harpa-palavra-app-icon.png"}),link=String(payload.data?.link||"/");notification.onclick=()=>{window.focus();window.location.assign(link);notification.close();};});}catch{}});return()=>{stop();unsubscribe();};},[]);return null;}
