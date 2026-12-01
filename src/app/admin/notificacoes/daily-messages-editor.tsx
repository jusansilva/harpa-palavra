"use client";
import { FormEvent, useEffect, useState } from "react";
import { listDailyMessages, updateDailyMessage, type DailyMessage } from "@/lib/firestore";
import { portugueseBibleBooks } from "@/lib/bible-books";

const dateLabel=(id:string)=>new Intl.DateTimeFormat("pt-BR",{day:"numeric",month:"long",timeZone:"UTC"}).format(new Date(`2024-${id}T12:00:00Z`));
export default function DailyMessagesEditor({version,onNotice}:{version:number;onNotice:(message:string)=>void}){
 const [messages,setMessages]=useState<DailyMessage[]>([]),[selected,setSelected]=useState(""),[saving,setSaving]=useState(false);
 const refresh=()=>listDailyMessages().then(items=>{setMessages(items);setSelected(current=>items.some(item=>item.id===current)?current:items[0]?.id||"");}).catch(()=>onNotice("Não foi possível carregar o calendário diário."));
 useEffect(()=>{refresh();},[version]);
 const item=messages.find(message=>message.id===selected);
 async function save(event:FormEvent<HTMLFormElement>){event.preventDefault();if(!item)return;const form=new FormData(event.currentTarget),bookPosition=Number(form.get("bookPosition")),chapter=Number(form.get("chapter")),verse=Number(form.get("verse"));setSaving(true);try{await updateDailyMessage(item.id,{title:String(form.get("title")).trim(),body:String(form.get("body")).trim(),reference:bookPosition&&chapter&&verse?{bookPosition,chapter,verse}:undefined});onNotice(`Mensagem de ${dateLabel(item.id)} atualizada.`);refresh();}catch{onNotice("Não foi possível salvar a mensagem diária.");}finally{setSaving(false);}}
 if(!messages.length)return <p className="hint">Crie o calendário para visualizar e editar as 366 mensagens.</p>;
 return <div className="daily-editor"><label>Dia do calendário<select value={selected} onChange={event=>setSelected(event.target.value)}>{messages.map(message=><option key={message.id} value={message.id}>{dateLabel(message.id)} — {message.title}</option>)}</select></label>{item&&<form key={item.id} className="notification-form" onSubmit={save}><p><b>{dateLabel(item.id)}</b> · esta é a mensagem enviada às 08:00 nesse dia.</p><label>Título<input name="title" required maxLength={65} defaultValue={item.title}/></label><label>Mensagem<textarea name="body" required maxLength={240} defaultValue={item.body}/></label><div className="notification-reference"><label>Livro<select name="bookPosition" defaultValue={item.reference?.bookPosition||""}><option value="">Sem referência</option>{portugueseBibleBooks.map((name,index)=><option key={name} value={index+1}>{name}</option>)}</select></label><label>Capítulo<input name="chapter" type="number" min="1" defaultValue={item.reference?.chapter||""}/></label><label>Versículo<input name="verse" type="number" min="1" defaultValue={item.reference?.verse||""}/></label></div><button disabled={saving}>{saving?"Salvando…":"Salvar mensagem deste dia"}</button></form>}</div>;
}
