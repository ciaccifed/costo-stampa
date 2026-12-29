// Solo per la versione web: installazione, uso senza rete, condivisione.
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
navigator.storage?.persist?.().catch(()=>{});
let ask=null;
const alone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;offer()});
addEventListener('appinstalled',()=>{document.getElementById('inst').hidden=true});
function offer(){const b=document.getElementById('inst');if(!b||alone)return;b.textContent='Installa';b.hidden=false;
  b.onclick=async()=>{if(ask){const p=ask;ask=null;p.prompt();if((await p.userChoice).outcome==='accepted')b.hidden=true;return}document.getElementById('come').showModal()}}
addEventListener('DOMContentLoaded',()=>{
  const d=document.createElement('dialog');d.id='come';d.setAttribute('aria-labelledby','come-t');
  d.innerHTML='<h2 id="come-t">Metti l’app sul telefono</h2>'+(ios?'<ol>'+(/CriOS/.test(navigator.userAgent)?'<li>Tocca <b>Condividi</b>, il quadrato con la freccia in su accanto all’indirizzo.</li>':/FxiOS|EdgiOS|OPiOS|OPT\/|GSA|Instagram|FBAN|FBAV/.test(navigator.userAgent)?'<li>Apri questa pagina in <b>Safari</b> o in <b>Chrome</b>.</li><li>Tocca <b>Condividi</b>, il quadrato con la freccia in su.</li>':'<li>Tocca <b>Condividi</b>, il quadrato con la freccia in su. Se non lo vedi, tocca prima i tre puntini.</li>')+'<li>Scorri e scegli <b>Aggiungi alla schermata Home</b>. Se manca, guarda sotto <b>Altro</b>.</li><li>Tocca <b>Aggiungi</b> e apri l’app dalla nuova icona.</li></ol>':'<ol><li>Apri il menu del browser.</li><li>Scegli <b>Installa app</b> o <b>Aggiungi a schermata Home</b>.</li></ol>')+'<p>Dopo la prima apertura funziona anche senza internet.</p><form method="dialog"><button>Ho capito</button></form>';
  document.body.append(d);offer();
});
