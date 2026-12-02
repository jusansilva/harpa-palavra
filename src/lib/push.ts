import type { User } from "firebase/auth";
import { getToken } from "firebase/messaging";
import { getFirebaseMessaging } from "@/lib/firebase";
import { savePushSubscription, type DeviceLocation } from "@/lib/firestore";

function currentLocation(){return new Promise<DeviceLocation|undefined>(resolve=>{if(!navigator.geolocation)return resolve(undefined);navigator.geolocation.getCurrentPosition(position=>resolve({latitude:Number(position.coords.latitude.toFixed(2)),longitude:Number(position.coords.longitude.toFixed(2)),accuracy:Math.round(position.coords.accuracy),updatedAt:new Date().toISOString()}),()=>resolve(undefined),{enableHighAccuracy:false,maximumAge:86_400_000,timeout:8_000});});}
function installationId(){const key="harpa-palavra:push-installation",current=localStorage.getItem(key);if(current)return current;const value=crypto.randomUUID();localStorage.setItem(key,value);return value;}

export async function subscribeToPush(user: User) {
  if (!("Notification" in window) || !("serviceWorker" in navigator)) throw new Error("Este navegador não oferece suporte a notificações.");
  if (Notification.permission !== "granted") throw new Error("Permita as notificações para concluir a ativação.");
  const vapidKey = process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY;
  if (!vapidKey) throw new Error("As notificações ainda não foram configuradas no servidor.");
  const messaging = await getFirebaseMessaging();
  if (!messaging) throw new Error("As notificações não são suportadas neste navegador.");
  const registration = await navigator.serviceWorker.ready;
  const token = await getToken(messaging, { vapidKey, serviceWorkerRegistration: registration });
  if (!token) throw new Error("Não foi possível registrar este dispositivo para notificações.");
  const location = await currentLocation();
  await savePushSubscription(user.uid, token, { installationId: installationId(), device: navigator.userAgent, location });
}
