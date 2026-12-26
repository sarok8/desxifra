import {test} from 'node:test';import assert from 'node:assert/strict';import {readManifest,currentPuzzle,available} from '../src/published.ts';
const base={id:'synthetic-01',revision:1,level:5,question:'Pregunta de prova',alt:'Dibuix de prova',answer:'prova',acceptedAnswers:[],hint:'Pista fictícia',explanation:'Explicació fictícia',publishDate:'2026-12-25',image:'synthetic-01.svg'};
test('mode demo explícit, només reptes publicats i Avui no mostra un repte antic',()=>{
 const m=readManifest({version:1,mode:'live',puzzles:[base,{...base,id:'synthetic-02',publishDate:'2026-12-26',level:6,image:'synthetic-02.svg'}]},'2026-12-25');
 assert.equal(available(m).length,1);assert.equal(currentPuzzle(m,'2026-12-25',null)?.id,base.id);assert.equal(currentPuzzle(m,'2026-12-26',null),undefined);assert.equal(currentPuzzle(m,'2026-12-26',base.id)?.id,base.id);
 assert.equal(available(readManifest({version:1,mode:'demo',puzzles:[]},'2026-12-25')).length,3);
});
test('rebuig de ruta externa, duplicats i nivell incorrecte',()=>{
 for(const puzzles of [[{...base,image:'https://example.com/a.svg'}],[base,base],[{...base,level:4}]])assert.throws(()=>readManifest({version:1,mode:'live',puzzles},'2026-12-25'));
});
