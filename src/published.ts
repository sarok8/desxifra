import {localDay} from './core.ts';
import {demos} from './demo.ts';
export type Puzzle={id:string;revision:number;level:number;question:string;alt:string;answer:string;acceptedAnswers:string[];hint:string;explanation:string;publishDate:string|null;image?:string;visual?:string};
export type Manifest={version:1;mode:'demo'|'live'|'beta';betaEnd?:string;puzzles:Puzzle[]};
export function validDate(d:unknown):d is string{
 return typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&!Number.isNaN(Date.parse(d))&&new Date(d+'T12:00:00Z').toISOString().slice(0,10)===d;
}
export function readManifest(raw:unknown,today=localDay()):Manifest{
 if(!raw||typeof raw!=='object')throw Error('Catàleg no vàlid');
 const m=raw as Manifest;
 if(m.version!==1||!['demo','live','beta'].includes(m.mode)||!Array.isArray(m.puzzles)||m.mode==='demo'&&m.puzzles.length)throw Error('Catàleg no vàlid');
 if(m.mode==='beta'&&(!validDate(m.betaEnd)||m.puzzles.length>7))throw Error('Beta no vàlida');
 const ids=new Set<string>(),dates=new Set<string>();
 for(const p of m.puzzles){
  if(!p||typeof p!=='object'||!/^([a-z0-9-]{1,100})$/.test(p.id)||['constructor','prototype'].includes(p.id)||ids.has(p.id)||!validDate(p.publishDate)||dates.has(p.publishDate)||!Number.isInteger(p.revision)||p.revision<1||!Number.isInteger(p.level)||p.level<1||p.level>7||p.image!==p.id+'.svg'||![p.question,p.alt,p.answer,p.hint,p.explanation].every(s=>typeof s==='string'&&s.trim())||!Array.isArray(p.acceptedAnswers)||!p.acceptedAnswers.every(s=>typeof s==='string'&&s.trim()))throw Error('Repte publicat no vàlid');
  const weekday=(new Date(p.publishDate+'T12:00:00Z').getUTCDay()+6)%7+1;
  if(m.mode==='beta'&&(p.publishDate!>m.betaEnd!||p.publishDate!<new Date(Date.parse(m.betaEnd!)-6*86400000).toISOString().slice(0,10)))throw Error('Data posterior a la beta');
  if(p.level!==weekday)throw Error('Nivell i dia no concorden');
  ids.add(p.id);dates.add(p.publishDate);
 }
 return {...m,puzzles:m.puzzles.filter(p=>p.publishDate!<=today).sort((a,b)=>a.publishDate!.localeCompare(b.publishDate!))};
}
export function available(m:Manifest):Puzzle[]{return m.mode==='demo'?demos.map(d=>({...d,revision:1,publishDate:null,acceptedAnswers:[]})):m.puzzles}
export function currentPuzzle(m:Manifest,today:string,selected:string|null):Puzzle|undefined{
 const list=available(m);return selected?list.find(p=>p.id===selected):m.mode==='demo'?list[0]:list.find(p=>p.publishDate===today);
}
export function puzzleImage(p:Puzzle){return p.image?import.meta.env.BASE_URL+'reptes/'+p.image:null}
