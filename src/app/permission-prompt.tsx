"use client";
import { useEffect, useState } from "react";
import { getFirebaseAuth } from "@/lib/firebase";
import { subscribeToPush } from "@/lib/push";

function requestLocation(){return new Promise<void>(resolve=>{if(!navigator.geolocation)return resolve();navigator.geolocation.getCurrentPosition(()=>resolve(),()=>resolve(),{enableHighAccuracy:false,maximumAge:86_400_000,timeout:8_000});});}

export default function PermissionPrompt(){
 const [open,setOpen]=useState(false),[busy,setBusy]=useState(false),[notice,setNotice]=useState("");
 useEffect(()=>{const standalone=window.matchMedia?.("(display-mode: standalone)").matches||(navigator as Navigator&{standalone?:boolean}).standalone===true;if(!standalone)return;void (async()=>{const notifications=typeof Notification==="undefined"?"denied":Notification.permission;let location="prompt";try{location=(await navigator.permissions?.query({name:"geolocation"} as PermissionDescriptor))?.state||"prompt";}catch{}if(notifications!=="granted"||location!=="granted")setOpen(true);})();},[]);
 async function allow(){setBusy(true);setNotice("");await requestLocation();const permission=await Notification.requestPermission();if(permission==="granted"){try{const user=getFirebaseAuth().currentUser;if(user)await subscribeToPush(user);setNotice("Permissões atualizadas. Obrigado!");setOpen(false);}catch{setNotice("As notificações foram permitidas, mas não foi possível concluir o cadastro agora.");}}else setNotice("As notificações foram bloqueadas. Você pode permitir nas configurações do navegador.");setBusy(false);}
 if(!open)return null;
 return <div role="presentation" style={{position:"fixed",inset:0,zIndex:1000,display:"grid",placeItems:"center",padding:20,background:"rgba(25,35,29,.64)"}}><section role="dialog" aria-modal="true" aria-labelledby="permission-title" style={{maxWidth:440,padding:28,borderRadius:8,background:"#faf7ed",boxShadow:"0 20px 55px rgba(0,0,0,.28)"}}><p className="eyebrow">BOAS-VINDAS</p><h2 id="permission-title">Fique por dentro da Palavra</h2><p>Permita notificações para receber mensagens e localização aproximada para mostrar este aparelho no mapa administrativo.</p>{notice&&<p role="status">{notice}</p>}<button disabled={busy} onClick={()=>void allow()}>{busy?"Solicitando permissões…":"Permitir notificações e localização"}</button></section></div>;
}
