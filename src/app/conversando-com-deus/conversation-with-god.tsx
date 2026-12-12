"use client";

import { onAuthStateChanged, type User } from "firebase/auth";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getFirebaseAuth } from "@/lib/firebase";
import { createStudyNote, listBibleBooks, listBibleChapters, listTranslations, readChapter, type BibleTranslation } from "@/lib/firestore";
import { portugueseBibleBooks } from "@/lib/bible-books";

type Message={translation: BibleTranslation; bookPosition:number; bookName:string; chapter:number; verse:number; text:string};
const choose=<T,>(items:T[])=>items[Math.floor(Math.random()*items.length)];

export default function ConversationWithGod(){
  const [user,setUser]=useState<User|null|undefined>(undefined),[message,setMessage]=useState<Message|null>(null),[loading,setLoading]=useState(false),[error,setError]=useState(""),[note,setNote]=useState(""),[saved,setSaved]=useState(false),[saving,setSaving]=useState(false),[translationOptions,setTranslationOptions]=useState<BibleTranslation[]>([]),[language,setLanguage]=useState("");
  useEffect(()=>onAuthStateChanged(getFirebaseAuth(),setUser),[]);
  useEffect(()=>{listTranslations().then(items=>{setTranslationOptions(items);setLanguage(current=>current||translationLanguage(items[0]));}).catch(()=>setTranslationOptions([]));},[]);
  useEffect(()=>{try{const encoded=new URLSearchParams(window.location.search).get("message"),saved=encoded||sessionStorage.getItem("harpa-palavra:conversation-message");if(saved)setMessage(JSON.parse(saved) as Message)}catch{}},[]);
  async function receiveVerse(){
    setLoading(true);setError("");setSaved(false);setNote("");
    try{
      const available=translationOptions.length?translationOptions:await listTranslations();
      const matchingTranslations=language?available.filter(item=>translationLanguage(item)===language):available;
      if(!matchingTranslations.length) throw new Error("Ainda não há uma tradução disponível neste idioma.");
      // Há instalações que mantêm traduções antigas no catálogo, sem livros importados.
      // Testamos cada catálogo até encontrar um que realmente tenha texto disponível.
      for(const translation of [...matchingTranslations].sort(()=>Math.random()-.5)){
        const books=await listBibleBooks(translation.id);
        // Também cobre importações antigas, que possuem versículos mas ainda não
        // ganharam o índice em bibleBooks.
        const candidates:{position:number;name:string}[]=books.length?books:Array.from({length:66},(_,index)=>({position:index+1,name:portugueseBibleBooks[index]}));
        for(let attempt=0;attempt<12;attempt++){
          const book=choose(candidates),chapters=await listBibleChapters(translation.id,book.position);
          if(!chapters.length) continue;
          const chapter=choose(chapters),verses=await readChapter(translation.id,book.position,chapter.number);
          if(!verses.length) continue;
          const verse=choose(verses);
          setMessage({translation,bookPosition:book.position,bookName:book.name,chapter:chapter.number,verse:verse.number,text:verse.text});
          return;
        }
      }
      throw new Error("Não foi possível encontrar um versículo agora. Tente novamente.");
    }catch(reason){setError(reason instanceof Error?reason.message:"Não foi possível buscar um versículo agora.");}
    finally{setLoading(false);}
  }
  async function saveNote(){if(!user||!message||!note.trim()||saving)return;setSaving(true);setError("");try{await createStudyNote(user.uid,{translationId:message.translation.id,bookPosition:message.bookPosition,bookName:message.bookName,chapter:message.chapter,verse:message.verse,quote:message.text,body:note.trim()});setSaved(true)}catch{setError("Não foi possível guardar sua anotação. Verifique sua conexão e tente novamente.")}finally{setSaving(false)}}
  const languages=[...new Set(translationOptions.map(translationLanguage))];
  if(user===undefined)return <p>Verificando sua conta…</p>;
  if(!user)return <div className="empty">Entre para acessar Conversando com Deus. <a href="/entrar">Entrar</a></div>;
  return <section className="conversation-page"><div className="conversation-intro"><p className="eyebrow">UM MOMENTO DE ESCUTA</p><h1>Conversando com Deus</h1><p>Reserve um instante. Escolha o idioma da sua Bíblia e toque na luz para receber um versículo.</p></div>{languages.length>0&&<div className="conversation-languages" aria-label="Idioma da tradução"><span>Idioma</span>{languages.map(item=><button type="button" key={item} title={languageName(item)} aria-label={languageName(item)} aria-pressed={language===item} className={language===item?"active":""} onClick={()=>{setLanguage(item);setMessage(null);setError("")}}>{languageFlag(item)}</button>)}</div>}<div className="light-space"><button type="button" className="divine-light" onClick={receiveVerse} disabled={loading} aria-label="Receber um versículo aleatório"><span>✦</span></button><p>{loading?"Buscando uma palavra para este momento…":"Toque na luz"}</p></div>{error&&<div className="empty">{error}</div>}{message&&<article className="received-verse"><p className="eyebrow">{message.bookName} {message.chapter}:{message.verse} · {message.translation.code}</p><blockquote>“{message.text}”</blockquote><Link onClick={()=>sessionStorage.setItem("harpa-palavra:conversation-message",JSON.stringify(message))} href={`/biblia?from=conversation&returnMessage=${encodeURIComponent(JSON.stringify(message))}&translation=${encodeURIComponent(message.translation.id)}&book=${message.bookPosition}&chapter=${message.chapter}&verse=${message.verse}`}>Ler no contexto →</Link></article>}{message&&(user===undefined?<p>Carregando sua conta…</p>:!user?<div className="note-signin">Entre para escrever e guardar sua conversa com Deus. <a href="/entrar">Entrar</a></div>:<section className="conversation-note"><label htmlFor="conversation-note">O que Deus falou ao seu coração?</label><textarea id="conversation-note" value={note} onChange={event=>{setNote(event.target.value);setSaved(false)}} placeholder="Escreva sua oração, reflexão ou propósito…"/><div><button type="button" onClick={saveNote} disabled={!note.trim()||saved||saving}>{saving?"Guardando…":saved?"Anotação guardada":"Guardar anotação"}</button><a className="secondary-button button" href="/anotacoes">Ver minhas anotações</a></div></section>)}</section>}

function translationLanguage(translation?:BibleTranslation){const value=(translation?.language||translation?.code||"pt").toLowerCase();if(/^(he|heb|iw)|oshb|wlc/.test(value))return "he";if(/^(en|eng)/.test(value))return "en";if(/^(es|spa)/.test(value))return "es";return "pt"}
function languageFlag(language:string){return ({pt:"🇧🇷",en:"🇺🇸",es:"🇪🇸",he:"🇮🇱"} as Record<string,string>)[language]||"🌐"}
function languageName(language:string){return ({pt:"Português",en:"English",es:"Español",he:"עברית"} as Record<string,string>)[language]||language}
