export type Day = string;
export type Progress = {status:'playing'|'solved'|'abandoned', hint:boolean, abandoned:Day[], solved?:Day, originalHint?:boolean};
export type Game = Record<string,Progress>;
export const normalize = (input:string) => input.normalize('NFC').toLocaleLowerCase('ca').replace(/[’‘ʼ]/g,"'").trim().replace(/\s+/g,' ').replace(/[.!?…,:;]+$/u,'').trim();
const withoutArticle = (s:string) => s.replace(/^(?:(?:el|la|els|les|un|una|uns|unes) |l')/u,'');
export function matches(input:string, answers:string[], preserveArticle=false){
  const n=normalize(input);
  return !!n && answers.some(a=>n===normalize(a)||(!preserveArticle && !!withoutArticle(n) && withoutArticle(n)===withoutArticle(normalize(a))));
}
export function localDay(date=new Date()):Day {
  const parts=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(date);
  return ['year','month','day'].map(k=>parts.find(p=>p.type===k)!.value).join('-');
}
export function shift(day:Day, amount:number):Day {
  const date=new Date(day+'T12:00:00Z');date.setUTCDate(date.getUTCDate()+amount);return date.toISOString().slice(0,10);
}
// Proposta GDD §4.1: el primer encert cobreix la data real, els extres cobreixen els buits més recents fins a 30 dies.
export function coverage(game:Game,today:Day) {
  const real=new Set<Day>(), recovered=new Set<Day>();
  const dates=Object.values(game).flatMap(p=>p.solved&&p.solved<=today?[p.solved]:[]).sort();
  for(const d of dates){
    if(!real.has(d)){real.add(d);recovered.delete(d);continue}
    for(let i=1;i<=30;i++){const prior=shift(d,-i); if(!real.has(prior)&&!recovered.has(prior)&&prior>=dates[0]){recovered.add(prior);break}}
  }
  const all=new Set([...real,...recovered]);let streak=0,best=0;
  for(let d=today;all.has(d);d=shift(d,-1))streak++;
  let run=0,last='';
  for(const d of [...all].sort()){run=last&&shift(last,1)===d?run+1:1;best=Math.max(best,run);last=d;}
  return {real,recovered,streak,best};
}
export function initial():Progress{return {status:'playing',hint:false,abandoned:[]}}
export function solve(p:Progress,day:Day):Progress{return {...p,status:'solved',solved:p.solved??day,originalHint:p.originalHint??p.hint}}
export function abandon(p:Progress,day:Day):Progress{return {...p,status:'abandoned',abandoned:[...p.abandoned,day]}}
export function validBackup(raw:unknown):raw is {version:1,game:Game} {
  if(!raw||typeof raw!=='object')return false;
  const r=raw as Record<string,unknown>; if(r.version!==1||!r.game||typeof r.game!=='object'||Array.isArray(r.game))return false;
  const date=(v:unknown)=>typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&!Number.isNaN(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v;
  return Object.entries(r.game).every(([key,v])=>{if(!/^[a-z0-9-]+$/.test(key)||['constructor','prototype'].includes(key)||!v||typeof v!=='object')return false;const p=v as Progress;
  return ['playing','solved','abandoned'].includes(p.status)&&typeof p.hint==='boolean'&&Array.isArray(p.abandoned)&&p.abandoned.every(date)&&(p.solved===undefined||date(p.solved))&&(p.status!=='solved'||!!p.solved)&&(p.originalHint===undefined||typeof p.originalHint==='boolean');});
}
