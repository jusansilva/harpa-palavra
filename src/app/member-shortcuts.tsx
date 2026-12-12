"use client";

import { onAuthStateChanged,type User } from "firebase/auth";
import { useEffect,useState } from "react";
import { getFirebaseAuth } from "@/lib/firebase";

export default function MemberShortcuts(){const [user,setUser]=useState<User|null|undefined>(undefined);useEffect(()=>onAuthStateChanged(getFirebaseAuth(),setUser),[]);if(!user)return null;return <><a className="app-shortcut conversation-shortcut" href="/conversando-com-deus"><span className="app-icon" aria-hidden="true">✦</span><b>Conversando<br/>com Deus</b></a><a className="app-shortcut discipleship-shortcut" href="/discipulado"><span className="app-icon" aria-hidden="true">💧</span><b>Discipulado<br/>Batismo</b></a></>}
