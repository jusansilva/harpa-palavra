import type { User } from "firebase/auth";
import { getToken } from "firebase/messaging";
import { getFirebaseMessaging } from "@/lib/firebase";
import { savePushSubscription } from "@/lib/firestore";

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
  await savePushSubscription(user.uid, token);
}
