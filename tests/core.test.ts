import {test} from 'node:test';
import assert from 'node:assert/strict';
import {matches,coverage,initial,abandon,solve,localDay,validBackup} from '../src/core.ts';
test('normalització estricta i variants explícites',()=>{
 assert(matches('  L’ÀNEC! ',['ànec']));assert(!matches('anec',['ànec']));
 assert(!matches('raim',['raïm']));assert(!matches('collaborar',['col·laborar']));assert(!matches('calçot',['calsot']));
 assert(matches('espill',['mirall','espill']));assert(!matches('espill',['mirall']));assert(!matches('sol',['el sol'],true));
});
test('data catalana a mitjanit i canvi d’hora',()=>{assert.equal(localDay(new Date('2026-03-29T22:00:00Z')),'2026-03-30');assert.equal(localDay(new Date('2026-12-25T23:00:00Z')),'2026-12-26');});
test('abandonament, resolució i recuperació',()=>{const p=solve(abandon(initial(),'2026-12-23'),'2026-12-25');assert.deepEqual(p.abandoned,['2026-12-23']); const c=coverage({a:solve(initial(),'2026-12-23'),b:p,c:solve(initial(),'2026-12-25')},'2026-12-25');assert.equal(c.streak,3);assert(c.recovered.has('2026-12-24'));assert.equal(coverage({a:p},'2026-12-26').streak,0);});
test('finestra de 30 dies',()=>{const c=coverage({a:solve(initial(),'2026-10-01'),b:solve(initial(),'2026-12-25'),c:solve(initial(),'2026-12-25')},'2026-12-25');assert(c.recovered.has('2026-12-24'));assert(!c.recovered.has('2026-11-24'));});
test('formats de còpia',()=>{assert(validBackup({version:1,game:{x:initial()}}));assert(!validBackup({version:2,game:{}}));assert(!validBackup({version:1,game:{x:{status:'solved',hint:false,abandoned:[],solved:'2026-02-31'}}}));});
