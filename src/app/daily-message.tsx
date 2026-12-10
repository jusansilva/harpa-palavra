"use client";

import { useEffect, useState } from "react";
import { listDailyMessages, type DailyMessage as Message } from "@/lib/firestore";

function todayKey(){const date=new Date();return `${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`}

export default function DailyMessage(){
  const [message,setMessage]=useState<Message|null>(null);
  useEffect(()=>{let active=true;listDailyMessages().then(items=>{if(active)setMessage(items.find(item=>item.id===todayKey())||null)}).catch(()=>undefined);return()=>{active=false}},[]);
  if(!message)return <aside className="daily-message" aria-live="polite"><strong>Mensagem do dia</strong><span>Preparando uma palavra para você…</span></aside>;
  const reference=message.reference,href=reference?`/biblia?book=${reference.bookPosition}&chapter=${reference.chapter}&verse=${reference.verse}`:"/conversando-com-deus";
  return <aside className="daily-message"><p className="eyebrow">MENSAGEM DO DIA</p><strong>{message.title}</strong><span>{message.body}</span><a href={href}>{reference?"Ler versículo na Bíblia →":"Refletir nesta mensagem →"}</a></aside>;
}
