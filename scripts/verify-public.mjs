import {readFile,readdir} from 'node:fs/promises';
import {readManifest} from '../src/published.ts';
import {localDay} from '../src/core.ts';
const raw=JSON.parse(await readFile('public/reptes/index.json','utf8')),m=readManifest(raw,localDay());
if(m.puzzles.length!==raw.puzzles.length)throw Error('No es permeten dates futures al joc públic');
const expected=new Set(['index.json',...m.puzzles.map(x=>x.image)]);const actual=await readdir('public/reptes');
if(actual.some(x=>!expected.has(x))||expected.size!==actual.length)throw Error('El directori públic conté fitxers orfes o incomplets');
console.log('Catàleg públic verificat:',m.mode,m.puzzles.length,'reptes');
