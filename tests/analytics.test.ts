import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const code=html.match(/<script>\s*(if \(location\.hostname[\s\S]*?)<\/script>/)?.[1];
assert.ok(code,'Falta integració d’analítica');
function load(hostname:string,pathname:string){
 const scripts:unknown[]=[];
 const document={
  createElement(tag:string){assert.equal(tag,'script');return {attributes:{} as Record<string,string>,setAttribute(key:string,value:string){this.attributes[key]=value;}}},
  head:{appendChild(node:unknown){scripts.push(node);}}
 };
 runInNewContext(code!,{document,location:{hostname,pathname,search:'?private=do-not-send',hash:'#private'}});
 return scripts;
}
test('GoatCounter només compta el joc públic amb ruta fixa i sense esdeveniments',()=>{
 const scripts=load('sarok8.github.io','/desxifra/');
 assert.equal(scripts.length,1);
 const script=scripts[0] as {attributes:Record<string,string>,async:boolean,src:string,referrerPolicy:string};
 assert.equal(script.attributes['data-goatcounter'],'https://desxifra.goatcounter.com/count');
 assert.equal(script.src,'https://gc.zgo.at/count.js');
 assert.equal(script.async,true);
 assert.equal(script.referrerPolicy,'no-referrer');
 assert.deepEqual(JSON.parse(script.attributes['data-goatcounter-settings']),{path:'/desxifra/',title:'Desxifra',referrer:'',no_events:true});
 assert.equal(load('localhost','/desxifra/').length,0);
 assert.equal(load('sarok8.github.io','/other/').length,0);
 assert.equal(load('example.org','/desxifra/').length,0);
 const main=readFileSync(new URL('../src/main.tsx',import.meta.url),'utf8');
 assert.ok(!main.includes('goatcounter.count(') && !main.includes('data-goatcounter-click'));
});
