import { readFileSync, writeFileSync } from "node:fs";
try{for(const line of readFileSync(".env","utf8").split(/\r?\n/)){const match=line.match(/^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/);if(!match||process.env[match[1]]!==undefined)continue;process.env[match[1]]=match[2].replace(/^(["'])(.*)\1$/,"$2");}}catch{}
const config={apiKey:process.env.NEXT_PUBLIC_FIREBASE_API_KEY,authDomain:process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,projectId:process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,storageBucket:process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,messagingSenderId:process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,appId:process.env.NEXT_PUBLIC_FIREBASE_APP_ID};
writeFileSync("public/firebase-config.js",`self.__FIREBASE_CONFIG__=${JSON.stringify(config.apiKey?config:null)};\n`);
