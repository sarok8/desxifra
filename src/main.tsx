import React,{useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {matches,coverage,initial,solve,abandon,localDay,validBackup,shift} from './core.ts';
import type {Game,Progress} from './core.ts';
import {read,write} from './db.ts';
import {demos} from './demo.ts';
import logo from '../design/brand/logotip-paper.svg';
import darkLogo from '../design/brand/logotip-dark.svg';
import '../design/fonts/fonts.css';
import '../design/tokens/tokens.css';
import '../design/themes/paper.css';
import '../design/themes/dark.css';
import '../design/components/components.css';
import './style.css';
const nav=['Avui','Arxiu','El meu joc','Ajuda'] as const;
type Page=typeof nav[number];
function App(){
 const [page,setPage]=useState<Page>('Avui'),[index,setIndex]=useState(0),[game,setGame]=useState<Game>({}),[ready,setReady]=useState(false),[problem,setProblem]=useState(''),[input,setInput]=useState(''),[feedback,setFeedback]=useState(''),[practice,setPractice]=useState<Progress|null>(null),[theme,setTheme]=useState(()=>matchMedia('(prefers-color-scheme: dark)').matches?'dark':'paper'),[calendar,setCalendar]=useState('publicació');
 const today=localDay(),puzzle=demos[index],p=practice??game[puzzle.id]??initial(),stats=coverage(game,today),solved=Object.values(game).filter(p=>p.solved);
 useEffect(()=>{read().then(setGame).catch(()=>setProblem('No s’ha pogut llegir el progrés local.')).finally(()=>setReady(true));},[]);
 useEffect(()=>{document.documentElement.dataset.theme=theme},[theme]);
 async function save(next:Game){try{await write(next);setGame(next);setProblem('')}catch{setProblem('No s’ha pogut desar el progrés. Torna-ho a provar.');}}
 async function update(next:Progress){if(practice){setPractice(next);return}await save({...game,[puzzle.id]:next});}
 function open(i:number){setIndex(i);setPage('Avui');setInput('');setFeedback('');setPractice(null);}
 const btn='dx-button';
 function exportData(){const url=URL.createObjectURL(new Blob([JSON.stringify({version:1,game},null,2)],{type:'application/json'})); const a=document.createElement('a');a.href=url;a.download='desxifra-progres.json';a.click();URL.revokeObjectURL(url);}
 async function importData(file:File|undefined){if(!file)return;try{if(file.size>2_000_000)throw Error();const raw:unknown=JSON.parse(await file.text());if(!validBackup(raw))throw Error();if(confirm('Substituir les dades locals per les de la còpia?'))await save(raw.game);}catch{setProblem('La còpia no té un format vàlid.')}}
 return <div className="dx-container app"><header><img className="logo" src={theme==='dark'?darkLogo:logo} alt="Desxifra"/><button className={btn} aria-label="Canvia el mode de color" onClick={()=>setTheme(theme==='paper'?'dark':'paper')}>{theme==='paper'?'Mode fosc':'Mode clar'}</button></header>
 <p className="tagline">Mira. Pensa. Desxifra.</p><nav className="dx-nav" aria-label="Navegació principal">{nav.map(n=><button key={n} aria-current={page===n?'page':undefined} onClick={()=>{if(n==='Avui')open(0);else setPage(n)}}>{n}</button>)}</nav>
 <p className="demo">Prototip · Reptes de demostració</p>{problem&&<p role="alert" className="dx-message dx-message--error">{problem}</p>}
 {!ready?<p>Carregant el progrés…</p>:page==='Avui'?<main>
 <div className="meta"><span>Demostració {index+1} de {demos.length}</span><span className="dx-level">Nivell {puzzle.level}/7 <span className="dx-level-bars" aria-hidden="true">{Array.from({length:7},(_,i)=><i key={i} className={i<puzzle.level?'on':''}/>)}</span></span></div>
 <h1 className="dx-title">{puzzle.question}</h1><div className="dx-puzzle" role="img" aria-label={puzzle.alt}><div aria-hidden="true" className="rebus">{puzzle.visual}</div></div>
 {p.status==='playing'?<>
 <form className="dx-field" onSubmit={async e=>{e.preventDefault();if(!input.trim())return;if(matches(input,[puzzle.answer])){await update(solve(p,today));setFeedback('');setInput('')}else setFeedback('Encara no. Torna-ho a provar.');}}>
 <label htmlFor="answer">La teva resposta</label><input id="answer" className="dx-input" value={input} onChange={e=>{setInput(e.target.value);setFeedback('')}} autoComplete="off" autoCorrect="off" spellCheck={false} aria-invalid={!!feedback}/><button type="submit" className={btn+' dx-button--primary full'}>Comprova</button></form>
 {feedback&&<p role="status" className="dx-message dx-message--error">{feedback}</p>}{p.hint&&<aside className="dx-card"><strong>Pista</strong><p>{puzzle.hint}</p></aside>}
 <div className="actions"><button className={btn} disabled={p.hint} onClick={()=>update({...p,hint:true})}>Pista</button><button className={btn+' dx-button--text'} onClick={()=>{if(confirm('Abandonar i veure la solució?'))update(abandon(p,today))}}>Abandonar</button></div></>:
 <div className="dx-card"><p role="status" className={p.status==='solved'?'dx-message dx-message--success':'dx-message'}>{p.status==='solved'?'Molt bé!':'Has abandonat aquest repte.'}</p><h2>{puzzle.answer}</h2><p>{puzzle.explanation}</p><button className={btn} onClick={()=>{setInput('');setFeedback('');if(p.solved||practice)setPractice(initial());else update({...p,status:'playing'});}}>Torna a jugar</button></div>}
 </main>:page==='Arxiu'?<main><h1 className="dx-title">Arxiu</h1>{demos.map((d,i)=><div key={d.id} className="dx-list-row"><div><strong>Demostració {i+1}</strong><div className="dx-muted">Nivell {d.level} · {game[d.id]?.solved?'Resolt':game[d.id]?.status==='abandoned'?'Abandonat':game[d.id]?'En curs':'Pendent'}</div></div><button className={btn} onClick={()=>open(i)}>Obre</button></div>)}</main>:page==='El meu joc'?<main><h1 className="dx-title">El meu joc</h1><div className="stats">{[['Resolts',solved.length],['Ratxa actual',stats.streak],['Millor ratxa',stats.best],['Amb pista',solved.filter(p=>p.originalHint).length]].map(([label,n])=><div key={label} className="dx-stat"><strong>{n}</strong>{label}</div>)}</div>
 <h2>Calendari</h2><div className="dx-switch">{['publicació','activitat'].map(c=><button key={c} className={btn} aria-pressed={calendar===c} onClick={()=>setCalendar(c)}>{c==='publicació'?'Publicació':'Activitat'}</button>)}</div>
 {calendar==='activitat'?<div className="dx-calendar">{Array.from({length:28},(_,i)=>shift(today,i-27)).map(d=><div key={d} title={d} aria-label={d+': '+(stats.real.has(d)?'resolt':stats.recovered.has(d)?'recuperat':'sense activitat')} className={'dx-day '+(stats.real.has(d)?'dx-day--solved':stats.recovered.has(d)?'dx-day--recovered':'')}>{d.slice(-2)}</div>)}</div>:<p>El calendari de publicació s'activarà amb el corpus real; les demostracions no tenen data editorial.</p>}
 <h2>Assoliments</h2>{solved.length>0&&<p>La primera clau</p>}{stats.best>=7&&<p>Una setmana de descoberta</p>}{stats.best>=30&&<p>Un cicle complet</p>}{solved.filter(p=>!p.originalHint&&!p.abandoned.length).length>=10&&<p>Per intuïció</p>}{solved.some(p=>p.abandoned.length)&&<p>Segones oportunitats</p>}{solved.length>=100&&<p>Cent descobertes</p>}{solved.length>=365&&<p>Un any de descobertes</p>}{!solved.length&&<p>Els descobriràs a mesura que juguis.</p>}
 <h2>Les teves dades</h2><p>El progrés es desa en aquest dispositiu.</p><div className="actions"><button className={btn} onClick={exportData}>Exporta</button><label className={btn}>Importa<input className="file" type="file" accept=".json,application/json" onChange={e=>{void importData(e.target.files?.[0]);e.target.value=''}}/></label></div><button className={btn+' dx-button--text'} onClick={()=>{if(confirm('Vols reiniciar les estadístiques?')&&confirm('Confirmes que esborrem tot el progrés local?'))void save({})}}>Reinicia les estadístiques</button></main>:
 <main><h1 className="dx-title">Ajuda</h1><p>Observa la imatge i respon la pregunta en català. Tens intents il·limitats i una pista. Si abandones, veuràs la solució i l’explicació.</p><p>Els accents, la dièresi, l’ela geminada i la ce trencada compten. Les majúscules i els espais sobrants no.</p><p>Resoldre un jeroglífic cada dia manté la ratxa; els addicionals poden recuperar dies perduts.</p><p>El joc no té comptes ni classificació. Aquest prototip no recull analítica.</p><p>Codi GPL v3. Continguts CC BY-NC-SA 4.0. <a href="https://github.com/sarok8/desxifra">Codi font i llicències</a>.</p></main>}
 <footer>Desxifra · Desenvolupament</footer></div>;
}
createRoot(document.getElementById('root')!).render(<App/>);
