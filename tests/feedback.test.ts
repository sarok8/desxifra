import {test} from 'node:test';
import assert from 'node:assert/strict';
import {makeReport,formEndpoint,sendReport} from '../src/feedback.ts';
const context={id:'demo-1',level:2,revision:1,publishDate:null};
test('avís sense dades personals, estadístiques o resposta',()=>{
 assert.deepEqual(makeReport(context,'dificil','  Dubte  '),{repte:'demo-1',revisio:1,nivell:2,data_publicacio:null,motiu:'És massa difícil per al nivell',comentari:'Dubte'});
 assert.throws(()=>makeReport(null,'altre',''));
 assert.throws(()=>makeReport(context,'error','a'.repeat(1001)));
 assert.equal(formEndpoint('abc123'), 'https://formspree.io/f/abc123');
 assert.equal(formEndpoint('https://evil.example'),null);
});
test('enviament explícit a destinació privada; errors no són èxits',async()=>{
 const payload=makeReport(context,'irresoluble','');let calls=0;
 const mock:typeof fetch=async (url,options)=>{calls++;assert.equal(url,'https://formspree.io/f/abc123');assert.equal(options?.credentials,'omit');assert.equal(options?.referrerPolicy,'no-referrer');assert.deepEqual(JSON.parse(String(options?.body)),payload);return new Response('{}',{status:200})};
 await sendReport('https://formspree.io/f/abc123',payload,mock);assert.equal(calls,1);
 await assert.rejects(sendReport('https://other.invalid/f/abc123',payload,mock));assert.equal(calls,1);
 await assert.rejects(sendReport('https://formspree.io/f/abc123',payload,async()=>new Response('{}',{status:429})));
});
