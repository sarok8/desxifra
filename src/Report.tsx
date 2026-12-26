import React,{useState} from 'react';
import {formEndpoint,makeReport,reasons,sendReport} from './feedback.ts';
import type {FeedbackContext,Reason} from './feedback.ts';

const endpoint=formEndpoint(import.meta.env.VITE_FEEDBACK_FORM_ID);
export function Report({context=null}:{context?:FeedbackContext|null}){
 const [open,setOpen]=useState(false),[reason,setReason]=useState<Reason>('irresoluble'),[comment,setComment]=useState(''),[sending,setSending]=useState(false),[sent,setSent]=useState(false),[problem,setProblem]=useState(''),[copied,setCopied]=useState(false);
 const actualReason=context?reason:'altre';
 const label=context?'Avisa d’un problema':'Envia un comentari';
 function reset(){setReason('irresoluble');setComment('');setSent(false);setProblem('');setCopied(false)}
 async function submit(e:React.FormEvent){e.preventDefault();if(sending||!endpoint)return;setProblem('');setSending(true);try{const report=makeReport(context,actualReason,comment);await sendReport(endpoint,report);setSent(true);setComment('')}catch{setProblem('No s’ha pogut enviar. Conservem el comentari en aquest formulari; torna-ho a provar quan tinguis connexió.')}finally{setSending(false)}}
 async function copy(){try{const report=makeReport(context,actualReason,comment);await navigator.clipboard.writeText(JSON.stringify(report,null,2));setCopied(true);setProblem('')}catch{setProblem('No s’ha pogut copiar automàticament. Pots seleccionar el text del teu comentari.')}} 
 return <section className="report">
  <button type="button" className="dx-button dx-button--text report-trigger" aria-expanded={open} aria-controls="report-panel" onClick={()=>setOpen(!open)}>{open?'Tanca el formulari':label}</button>
  {open&&<div id="report-panel" className="dx-card report-panel">
   {sent?<><p role="status" className="dx-message dx-message--success">Gràcies! Hem rebut el teu avís.</p><button className="dx-button" onClick={reset}>Envia un altre avís</button></>:<form onSubmit={submit} className="report-form">
    <h2>{label}</h2>
    {context&&<p className="dx-muted">{context.publishDate??'Demostració'} · {context.id} · Nivell {context.level}/7</p>}
    {context&&<fieldset disabled={sending}><legend>Què passa?</legend>{Object.entries(reasons).map(([key,title])=><label key={key} className="report-choice"><input type="radio" name="report-reason" value={key} checked={reason===key} onChange={()=>setReason(key as Reason)}/>{title}</label>)}</fieldset>}
    <label htmlFor="report-comment">Comentari {actualReason==='altre'?'':'(opcional)'}</label>
    <textarea id="report-comment" className="dx-input" value={comment} onChange={e=>{setComment(e.target.value);setCopied(false)}} rows={4} maxLength={1000} required={actualReason==='altre'} disabled={sending} placeholder="Explica’ns què has observat."/>
    <p className="dx-muted">No cal que ens diguis qui ets. No s’envien les teves respostes, estadístiques ni historial. No incloguis dades personals al comentari. {endpoint?'L’avís s’envia de manera privada a través de Formspree, que pot tractar dades tècniques de connexió.':'El canal de recepció encara no està configurat.'}</p>
    {problem&&<p className="dx-message dx-message--error" role="alert">{problem}</p>}
    {copied&&<p role="status">Avís copiat. Encara no s’ha enviat.</p>}
    <div className="actions">{endpoint?<button type="submit" className="dx-button dx-button--primary" disabled={sending}>{sending?'Enviant…':'Envia l’avís'}</button>:<button type="button" className="dx-button" onClick={copy} disabled={actualReason==='altre'&&!comment.trim()}>Copia l’avís</button>}</div>
   </form>}
  </div>}
 </section>
}
