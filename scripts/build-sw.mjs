import {readdir,readFile,writeFile} from 'node:fs/promises';
import {join,relative} from 'node:path';import {createHash} from 'node:crypto';
async function files(dir){return (await Promise.all((await readdir(dir,{withFileTypes:true})).map(e=>e.isDirectory()?files(join(dir,e.name)):[join(dir,e.name)]))).flat()}
const catalog=JSON.parse(await readFile('dist/reptes/index.json','utf8'));
if(catalog.mode==='live'){const index='dist/index.html';await writeFile(index,(await readFile(index,'utf8')).replace(/<meta name="robots" content="noindex, nofollow"\s*\/?>/,''))}
const root='dist',list=(await files(root)).filter(f=>!f.endsWith('/sw.js')).sort();const hash=createHash('sha256');for(const f of list)hash.update(f).update(await readFile(f));
const cache='desxifra-'+hash.digest('hex').slice(0,16);const assets=list.map(f=>'./'+relative(root,f));
await writeFile(join(root,'sw.js'),`const CACHE=${JSON.stringify(cache)}, ASSETS=${JSON.stringify(assets)};const root=self.registration.scope;
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);for(const path of ASSETS){await cache.add(new Request(new URL(path,root),{cache:'reload'}))}await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('desxifra-')&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const request=event.request,u=new URL(request.url);if(request.method!=='GET'||!u.href.startsWith(root))return;const isIndex=request.mode==='navigate'||u.pathname.endsWith('/reptes/index.json');if(isIndex){event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const r=await fetch(request);if(r.ok)await cache.put(request,r.clone());return r}catch{const saved=await cache.match(request)||await cache.match(new URL(request.mode==='navigate'?'./index.html':'./reptes/index.json',root));return saved||Response.error()}})());return}event.respondWith((async()=>{const cache=await caches.open(CACHE);const existing=await cache.match(request);if(existing)return existing;return fetch(request)})())});
`);
