"use client";

import { onAuthStateChanged,type User } from "firebase/auth";
import { useEffect,useState } from "react";
import { getFirebaseAuth } from "@/lib/firebase";

export default function MemberNav(){const [user,setUser]=useState<User|null|undefined>(undefined);useEffect(()=>onAuthStateChanged(getFirebaseAuth(),setUser),[]);if(!user)return null;return <><a className="study-header-link" href="/estudo">Meu Estudo Bíblico</a><a className="discipleship-header-link" href="/discipulado">Discipulado</a><a className="conversation-header-link" href="/conversando-com-deus">Conversando com Deus</a></>}
