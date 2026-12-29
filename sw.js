// Cora Space - funciona offline depois da primeira visita
const CACHE='cora-space-v74';
const ARQ=["./", "./icons/apple-touch-icon.png", "./icons/favicon-32.png", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png", "./lib/html2pdf.bundle.min.js", "./manifest.webmanifest", "./mascote/ban-agir.svg", "./mascote/ban-agir.webp", "./mascote/ban-corpo.svg", "./mascote/ban-corpo.webp", "./mascote/ban-dia.svg", "./mascote/ban-dia.webp", "./mascote/ban-observar.webp", "./mascote/ban-pensar.svg", "./mascote/ban-pensar.webp", "./mascote/cat-agir.webp", "./mascote/cat-corpo.webp", "./mascote/cat-dia.webp", "./mascote/cat-observar.webp", "./mascote/cat-pensar.webp", "./mascote/cenario-praia-noite.webp", "./mascote/cenario-praia.webp", "./mascote/cora-corpo.webp", "./mascote/cora-no.webp", "./mascote/cora-pisca.webp", "./mascote/cora-pontas.webp", "./mascote/e-alegria.webp", "./mascote/e-amor.webp", "./mascote/e-ansiedade.webp", "./mascote/e-calma.webp", "./mascote/e-ciume.webp", "./mascote/e-culpa.webp", "./mascote/e-incomodo.webp", "./mascote/e-medo-pisca.webp", "./mascote/e-medo.webp", "./mascote/e-naosei.webp", "./mascote/e-nojo.webp", "./mascote/e-raiva.webp", "./mascote/e-respirando.webp", "./mascote/e-tristeza.webp", "./mascote/e-vergonha.webp", "./mascote/e-zen.webp", "./mascote/respira.webp"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARQ)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin!==location.origin)return;
 if(r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html')){
  e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put('./index.html',cp));return res}).catch(()=>caches.match('./index.html')));return}
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res})));
});
