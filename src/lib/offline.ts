import { collection,getDocs } from "firebase/firestore";
import { getDb } from "./firebase";
const bibleOfflineKey="harpa-palavra:bible-offline-v1";
export function hasBibleOfflineCopy(){return typeof window!=="undefined"&&localStorage.getItem(bibleOfflineKey)==="complete";}
export async function downloadOffline(onProgress:(label:string)=>void){const db=getDb();onProgress("Preparando a Bíblia para leitura offline…");const [translations,books,verses]=await Promise.all([getDocs(collection(db,"bibleTranslations")),getDocs(collection(db,"bibleBooks")),getDocs(collection(db,"bibleVerses"))]);if(!verses.size)throw new Error("Nenhum versículo foi indexado ainda.");localStorage.setItem(bibleOfflineKey,"complete");onProgress(`${verses.size.toLocaleString("pt-BR")} versículos, ${books.size} livros e ${translations.size} traduções prontos para uso offline.`);}
