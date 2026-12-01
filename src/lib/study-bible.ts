/** URL adapter for opening the existing reader without copying biblical text. */
export function getBibleReference(bookId:number,chapter:number,verse?:number){const params=new URLSearchParams({book:String(bookId),chapter:String(chapter)});if(verse)params.set("verse",String(verse));return `/biblia?${params}`;}
export function openBible(bookId:number,chapter:number,verse?:number,studyId?:string){const url=getBibleReference(bookId,chapter,verse);return studyId?`${url}&study=${encodeURIComponent(studyId)}`:url;}
export function returnToStudy(studyId:string){return `/estudo?lesson=${encodeURIComponent(studyId)}`;}
export function openDiscipleshipBible(bookId:number,chapter:number,verse:number,lessonId:string){return `${getBibleReference(bookId,chapter,verse)}&discipleship=${encodeURIComponent(lessonId)}`;}
export function returnToDiscipleship(lessonId:string){return `/discipulado?lesson=${encodeURIComponent(lessonId)}#${encodeURIComponent(lessonId)}`;}
