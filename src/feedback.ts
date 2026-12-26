export const reasons = {
 irresoluble:'Em sembla irresoluble',
 error:'Hi ha un error al jeroglífic, pista o solució',
 facil:'És massa fàcil per al nivell',
 dificil:'És massa difícil per al nivell',
 altre:'Comentari o suggeriment',
} as const;
export type Reason=keyof typeof reasons;
export type FeedbackContext={id:string;revision:number;level:number;publishDate:string|null};
export function formEndpoint(id:unknown){return typeof id==='string'&&/^[a-zA-Z0-9]{5,32}$/.test(id)?'https://formspree.io/f/'+id:null}
export function makeReport(context:FeedbackContext|null,reason:Reason,comment:string){
 if(!Object.hasOwn(reasons,reason))throw Error('Motiu no vàlid');
 const note=comment.trim();
 if(note.length>1000)throw Error('El comentari és massa llarg');
 if(reason==='altre'&&!note)throw Error('Escriu el comentari');
 return {repte:context?.id??'general',revisio:context?.revision??null,nivell:context?.level??null,data_publicacio:context?.publishDate??null,motiu:reasons[reason],comentari:note};
}
export async function sendReport(endpoint:string,report:ReturnType<typeof makeReport>,transport:typeof fetch=fetch){
 if(!/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]{5,32}$/.test(endpoint))throw Error('Destinació no vàlida');
 const r=await transport(endpoint,{method:'POST',headers:{Accept:'application/json','Content-Type':'application/json'},body:JSON.stringify(report),credentials:'omit',referrerPolicy:'no-referrer'});
 if(!r.ok)throw Error('No s’ha pogut enviar l’avís');
}
