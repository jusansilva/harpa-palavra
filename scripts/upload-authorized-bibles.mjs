import { readFileSync } from "node:fs";

const token = process.env.FIREBASE_ACCESS_TOKEN;
const project = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
if (!token || !project) throw new Error("Missing Firebase credentials.");
const endpoint = `https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents:commit`;
const encode = value => typeof value === "number" ? { integerValue: String(value) } : { stringValue: String(value) };
const run = async file => {
  const bible = JSON.parse(readFileSync(file, "utf8"));
  const writes = [{ update: { name: `projects/${project}/databases/(default)/documents/bibleTranslations/${bible.version}`, fields: Object.fromEntries(Object.entries({ code: bible.version.toUpperCase(), name: bible.name, language: bible.language, license: bible.license, attribution: bible.version === "web" ? "World English Bible, Public Domain — eBible.org" : "Original work of the Open Scriptures Hebrew Bible available at https://github.com/openscriptures/morphhb — CC BY 4.0", updatedAt: new Date().toISOString() }).map(([k,v])=>[k,encode(v)])) } }];
  for (const book of bible.books) for (const chapter of book.chapters) for (const verse of chapter.verses) writes.push({ update: { name: `projects/${project}/databases/(default)/documents/bibleVerses/${bible.version}_${book.bookId}_${chapter.chapter}_${verse.number}`, fields: Object.fromEntries(Object.entries({ translationId:bible.version,bookName:book.book,bookPosition:book.bookId,chapterNumber:chapter.chapter,number:verse.number,text:verse.text,license:bible.license,updatedAt:new Date().toISOString() }).map(([k,v])=>[k,encode(v)])) } });
  const from=Math.max(0,Number(process.env.IMPORT_START||0)),chunks=[];for(let start=from;start<writes.length;start+=400)chunks.push(writes.slice(start,start+400));let done=from;const send=async chunk=>{for(let attempt=0;attempt<5;attempt++){const response=await fetch(endpoint,{method:"POST",headers:{Authorization:`Bearer ${token}`,"Content-Type":"application/json"},body:JSON.stringify({writes:chunk})});if(response.ok){done+=chunk.length;console.log(`${bible.version}: ${done}/${writes.length}`);return}await new Promise(resolve=>setTimeout(resolve,500*(attempt+1)))}throw new Error(`${bible.version}: lote recusado`)};let cursor=0;await Promise.all(Array.from({length:6},async()=>{while(cursor<chunks.length){const chunk=chunks[cursor++];await send(chunk)}}));
};
await run(process.argv[2]);
