/* Liz's Spain offline service worker */
const CORE="lizs-core-v3",DATA="lizs-data-v3";
const CORE_FILES=["./","index.html","data.json","geo.json","manifest.webmanifest","lib/d3.min.js","lib/topojson-client.min.js","lib/d3-composite-projections.min.js","icons/apple-touch-icon.png","icons/icon-192.png",
 "fonts/unbounded-latin-700-normal.woff2","fonts/unbounded-cyrillic-700-normal.woff2","fonts/unbounded-latin-900-normal.woff2","fonts/unbounded-cyrillic-900-normal.woff2","fonts/rubik-latin-400-normal.woff2","fonts/rubik-latin-ext-400-normal.woff2","fonts/rubik-cyrillic-400-normal.woff2","fonts/rubik-latin-600-normal.woff2","fonts/rubik-latin-ext-600-normal.woff2","fonts/rubik-cyrillic-600-normal.woff2"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CORE).then(c=>c.addAll(CORE_FILES)).then(()=>self.skipWaiting()));});
async function fillAll(){try{const list=await (await fetch("files.json",{cache:"no-store"})).json();const c=await caches.open(DATA);const q=[...list];
 const w=async()=>{while(q.length){const f=q.shift();try{if(!(await c.match(f))&&!(await (await caches.open(CORE)).match(f))){const r=await fetch(f);if(r.ok)await c.put(f,r);}}catch(e){}}};await Promise.all([w(),w(),w()]);}catch(e){}}
self.addEventListener("activate",e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(![CORE,DATA].includes(k))await caches.delete(k);await self.clients.claim();})());fillAll();});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url); if(e.request.method!=="GET"||u.origin!==location.origin)return;
  if(e.request.mode==="navigate"||u.pathname.endsWith("/index.html")||u.pathname.endsWith("/")){
    e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(CORE).then(c=>c.put("index.html",cp));return r;}).catch(()=>caches.match("index.html")));return;}
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(DATA).then(c=>c.put(e.request,cp));}return r;})));
});
