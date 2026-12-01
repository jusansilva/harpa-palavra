"use client";
import { useEffect, useRef } from "react";
import type { PushSubscription } from "@/lib/firestore";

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
   located.forEach((device,index)=>{const point=L.latLng(device.location!.latitude,device.location!.longitude);bounds.extend(point);L.marker(point,{icon:pin}).bindPopup(`<b>Aparelho ${index+1}</b><br>Atualizado: ${new Date(device.location!.updatedAt).toLocaleString("pt-BR")}<br>Precisão: ~${device.location!.accuracy} m`).addTo(map!)});
   if(located.length>1)map.fitBounds(bounds,{padding:[28,28],maxZoom:12});
  });
  return()=>{map?.remove();};
 },[located]);
 if(!located.length)return <div style={{borderLeft:"3px solid #b87927",background:"#f3ecd9",padding:18}}>Nenhum aparelho compartilhou localização ainda. Ao atualizar as notificações, a pessoa poderá permitir a localização.</div>;
 return <div ref={element} style={{height:360,borderRadius:6,overflow:"hidden"}} aria-label="Mapa dos aparelhos com notificações ativadas"/>;
}
