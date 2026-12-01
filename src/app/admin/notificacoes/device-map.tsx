"use client";
import { useEffect, useRef } from "react";
import type { PushSubscription } from "@/lib/firestore";

function displayPoints(devices:PushSubscription[]){const groups=new Map<string,PushSubscription[]>();devices.forEach(device=>{const location=device.location!,key=`${location.latitude},${location.longitude}`,group=groups.get(key)||[];group.push(device);groups.set(key,group);});return [...groups.values()].flatMap(group=>group.map((device,index)=>{const location=device.location!,angle=(Math.PI*2*index)/group.length,radius=group.length>1?.006:0;return {device,latitude:location.latitude+Math.cos(angle)*radius,longitude:location.longitude+Math.sin(angle)*radius};}));}
function escapeHtml(value:string){return value.replace(/[&<>"']/g,character=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"})[character]!);}
export default function DeviceMap({devices}:{devices:PushSubscription[]}){
 const element=useRef<HTMLDivElement>(null),located=devices.filter(device=>device.location);
 useEffect(()=>{
  let map:import("leaflet").Map|undefined;
  if(!element.current||!located.length)return;
  void import("leaflet").then(L=>{
   if(!element.current)return;
   map=L.map(element.current,{scrollWheelZoom:false}).setView([located[0].location!.latitude,located[0].location!.longitude],located.length===1?8:3);
   L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{attribution:"© OpenStreetMap contributors",maxZoom:18}).addTo(map);
   const bounds=L.latLngBounds([]);
   const pin=L.divIcon({className:"",html:'<span style="font-size:32px;line-height:32px;filter:drop-shadow(0 2px 2px rgba(0,0,0,.35))">📍</span>',iconSize:[32,32],iconAnchor:[16,30],popupAnchor:[0,-28]});
   displayPoints(located).forEach(({device,latitude,longitude},index)=>{const point=L.latLng(latitude,longitude),name=escapeHtml(device.userName||device.userEmail||`Aparelho ${index+1}`),identity=device.userName&&device.userEmail?`<br>${escapeHtml(device.userEmail)}`:"";bounds.extend(point);L.marker(point,{icon:pin}).bindPopup(`<b>${name}</b>${identity}<br>Atualizado: ${new Date(device.location!.updatedAt).toLocaleString("pt-BR")}<br>Precisão: ~${device.location!.accuracy} m`).addTo(map!)});
   if(located.length>1)map.fitBounds(bounds,{padding:[28,28],maxZoom:12});
  });
  return()=>{map?.remove();};
 },[located]);
 if(!located.length)return <div style={{borderLeft:"3px solid #b87927",background:"#f3ecd9",padding:18}}>Nenhum aparelho compartilhou localização ainda. Ao atualizar as notificações, a pessoa poderá permitir a localização.</div>;
 return <><div ref={element} style={{height:360,borderRadius:6,overflow:"hidden"}} aria-label="Mapa dos aparelhos com notificações ativadas"/>{located.length>1&&<small className="hint">Pins na mesma localização aproximada são separados apenas para visualização.</small>}</>;
}
