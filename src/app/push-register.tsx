"use client";
import { onAuthStateChanged } from "firebase/auth";
import { onMessage } from "firebase/messaging";
import { useEffect } from "react";
import { getFirebaseAuth, getFirebaseMessaging } from "@/lib/firebase";
import { subscribeToPush } from "@/lib/push";
export default function PushRegister(){useEffect(()=>{let unsubscribe:()=>void=()=>undefined;const stop=onAuthStateChanged(getFirebaseAuth(),async user=>{if(!user||!("Notification" in window)||Notification.permission!=="granted")return;try{await subscribeToPush(user);const messaging=await getFirebaseMessaging();if(!messaging)return;unsubscribe=onMessage(messaging,payload=>{if(Notification.permission!=="granted")return;const notification=new Notification(payload.data?.title||payload.notification?.title||"Harpa & Palavra",{body:payload.data?.body||payload.notification?.body,icon:"/images/harpa-palavra-app-icon.png"}),link=String(payload.data?.link||"/");notification.onclick=()=>{window.focus();window.location.assign(link);notification.close();};});}catch(error){console.error("Não foi possível registrar notificações push.",error)}});return()=>{stop();unsubscribe();};},[]);return null;}
