(()=>{
const $=s=>document.querySelector(s),html=document.documentElement
const tr=t=>t.split('|')[{es:0,en:1,fr:2}[html.lang]??1]
function add(tag,cls,parent,content=''){
 const e=document.createElement(tag);e.className=cls;e.innerHTML=content;parent.append(e);return e
}
const links=[...document.querySelectorAll('.world-nav a')]
const nav=add('nav','jump-nav',document.body)
const destinations=['top','projects','experience','education','skills','running','approach','contact'].map(id=>{
 const section=$('#'+id),a=add('a','',nav)
 a.href='#'+id
 return {section,a,id,source:links.find(link=>link.hash===a.hash)}
}).filter(x=>x.section)
function track(){
 const hide=$('#top .hero-side').getBoundingClientRect().bottom>90||!$('#top').offsetHeight
 nav.hidden=hide
 if(hide)return
 const active=scrollY+innerHeight>=html.scrollHeight-4?destinations.at(-1):destinations.filter(x=>x.section.getBoundingClientRect().top<=Math.min(190,innerHeight*.32)).at(-1)
 if(!active||active.a.hasAttribute('aria-current'))return
 nav.querySelector('[aria-current]')?.removeAttribute('aria-current')
 active.a.setAttribute('aria-current','location')
 nav.scrollLeft=active.a.offsetLeft-(nav.clientWidth-active.a.offsetWidth)/2
}
addEventListener('scroll',track,{passive:true});addEventListener('resize',track)
const actor=$('#character-button')
let taps=0,last=0
function animate(el,frames,duration=540){
 if(el&&!matchMedia('(prefers-reduced-motion: reduce)').matches)el.animate(frames,{duration,easing:'ease-out'})
}
const nod=()=>animate(actor.querySelector('.character-head'),[{rotate:'0deg'},{rotate:'-7deg',translate:'0 -5px'},{rotate:'0deg'}])
actor.addEventListener('pointerenter',nod)
actor.addEventListener('click',e=>{
 const rect=actor.querySelector('.character-head').getBoundingClientRect()
 if(e.detail&&!(e.clientY>=rect.top&&e.clientY<=rect.bottom&&e.clientX>=rect.left&&e.clientX<=rect.right))return
 if(!e.detail&&!e.shiftKey)return
 e.stopImmediatePropagation();e.preventDefault()
 nod()
 taps=performance.now()-last<1400?taps+1:1;last=performance.now()
 if(taps!==5)return
 taps=0
 const d=add('dialog','runner-secret',document.body,'<button autofocus>×</button><h2>'+tr('¡Maratonista secreto!|Secret marathoner!|Marathonien secret !')+'</h2><p>42.195 km · 2:46:09 · Sevilla</p>')
 d.setAttribute('aria-label',d.querySelector('h2').textContent)
 d.querySelector('button').ariaLabel=tr('Cerrar|Close|Fermer')
 d.querySelector('button').onclick=()=>d.close()
 d.onclose=()=>d.remove()
 const runner=cloneAlberto(actor.querySelector('svg'),'secret')
 d.prepend(runner);d.showModal()
 celebrate(d)
},true)
document.addEventListener('toggle',e=>{
 if(e.target.matches('details[name=ask][open]'))animate($('.ask-title img'),[{rotate:'0deg'},{rotate:'-12deg',translate:'0 -5px'},{rotate:'5deg'},{rotate:'0deg'}],780)
},true)
function celebrate(d){
 if(!d)return
 const burst=add('span','victory',d)
 burst.setAttribute('aria-hidden','true')
 for(let i=0;i<18;i++){
  const bit=add('i','',burst)
  bit.style.setProperty('--x',(i*37%100)+'%')
  bit.style.setProperty('--delay',i%5*60+'ms')
 }
 setTimeout(()=>burst.remove(),1600)
 animate(d.querySelector('.timing-touch svg,.runner-secret>svg'),[{translate:'0 0'},{translate:'0 -15px',rotate:'6deg'},{translate:'0 0'}])
}
const zone='Europe/Madrid',dateFmt=new Intl.DateTimeFormat('sv-SE',{timeZone:zone}),today=()=>dateFmt.format(new Date())
const key='agu-play-v1',dayMs=86400000
let records={}
try{records=JSON.parse(localStorage.getItem(key))||{}}catch{}
const stats=document.createElement('details')
stats.className='play-stats wrap'
$('.games-pair').after(stats)
stats.innerHTML='<summary><strong></strong><span></span></summary><div class="game-history"><section></section><section></section></div>'
const storageNote=add('p','activity-storage',stats)
const fmt=ms=>Math.floor(ms/60000)+':'+String(Math.floor(ms/1000)%60).padStart(2,'0')+'.'+String(Math.floor(ms%1000/10)).padStart(2,'0')
const iso=t=>new Date(t).toISOString().slice(0,10)
let currentDay=today()
function render(){
 storageNote.innerHTML=tr('Tu actividad se guarda en este navegador sin caducidad automática.|Your activity is stored in this browser without automatic expiry.|Votre activité est conservée dans ce navigateur sans expiration automatique.')+' <a href="#legal-privacidad">'+tr('Privacidad y borrado de datos|Privacy and data deletion|Confidentialité et suppression des données')+'</a>'
 const end=Date.parse(currentDay)
 let streak=0
 for(let t=end-(records[currentDay]?0:dayMs);records[iso(t)];t-=dayMs)streak++
 stats.querySelector('strong').textContent=tr('Mi actividad|My activity|Mon activité')+' · '+streak+' '+(streak===1?tr('día de racha|day streak|jour de série'):tr('días de racha|day streak|jours de série'))
 const rows=Object.values(records)
 const best=k=>Math.min(...rows.map(r=>r[k]??Infinity))
 const route=best('route'),timing=best('timing')
 const [results,calendar]=stats.querySelectorAll('section')
 results.innerHTML='<h3>'+tr('Récords en este dispositivo|Best on this device|Records sur cet appareil')+'</h3><p>'+tr('Ruta más rápida|Fastest route|Parcours le plus rapide')+' <b>'+(isFinite(route)?fmt(route):'—')+'</b></p><p>'+tr('Desvío en 5 s|5 s deviation|Écart sur 5 s')+' <b>'+(isFinite(timing)?timing.toFixed(2)+' s':'—')+'</b></p>'
 calendar.innerHTML='<h3>'+tr('Últimos 28 días|Last 28 days|28 derniers jours')+'</h3>'
 const grid=add('div','days',calendar)
 for(let i=27;i>=0;i--){
  const t=end-i*dayMs,day=iso(t),r=records[day]
  const cell=add('span',r?'played':'',grid,String(new Date(t).getUTCDate()))
  cell.title=day+' · '+(r?tr('Jugado|Played|Joué'):tr('Sin actividad|No activity|Aucune activité'))
  cell.setAttribute('role','img');cell.ariaLabel=cell.title
 }
}
function nextDay(){
 let lo=Date.now(),hi=lo+26*3600000
 while(hi-lo>1){
  const mid=Math.floor((lo+hi)/2)
  if(dateFmt.format(mid)===currentDay)lo=mid
  else hi=mid
 }
 return hi
}
let midnight=nextDay()
function tick(){
 if(today()!==currentDay){currentDay=today();midnight=nextDay();render()}
 const left=Math.max(0,Math.ceil((midnight-Date.now())/1000))
 const el=stats.querySelector('summary span')
 const value=tr('Próxima ruta|Next route|Prochain parcours')+' · '+[Math.floor(left/3600),Math.floor(left/60)%60,left%60].map(v=>String(v).padStart(2,'0')).join(':')
 if(!el.firstChild)el.textContent=value;else el.firstChild.nodeValue=value
}
function save(day,type,value){
 const row=records[day]??={}
 if(type)row[type]=Math.min(row[type]??Infinity,value)
 try{localStorage.setItem(key,JSON.stringify(records))}catch{}
 render()
}
document.addEventListener('timing-result-ready',({detail:r})=>{
 save(today(),r.target===5?'timing':null,r.error)
 celebrate($('.timing-game'))
})
document.addEventListener('route-finished',({detail:r})=>{
 save(r.day,'route',r.ms)
 const d=$('#route-dialog')
 celebrate(d)
 card(r)
})
document.addEventListener('route-card',e=>card(e.detail))
function card(r){
 const share=$('#route-share')
 $('.result-art')?.remove()
 const download=document.createElement('button')
 download.className='result-art'
 download.textContent=tr('Guardar tarjeta|Save card|Enregistrer la carte')
 share.after(download)
 download.onclick=()=>{
  const canvas=document.createElement('canvas')
  canvas.width=1080;canvas.height=720
  const c=canvas.getContext('2d')
  c.fillStyle='#102c31';c.fillRect(0,0,1080,720)
  c.strokeStyle='#397362';c.lineWidth=7
  for(let i=0;i<6;i++){c.beginPath();c.arc(1040,100,150+i*27,0,Math.PI*2);c.stroke()}
  function line(text,y,size,color='#f5f8ee'){
   c.fillStyle=color;c.font='700 '+size+'px "Host Grotesk",sans-serif';c.fillText(text,76,y,920)
  }
  line($('#route-modal-title').textContent+'   /   '+r.day,114,42)
  line(fmt(r.ms),350,146,'#d7f297')
  line(r.limit+' km   ·   '+r.hints+' '+tr('pistas|hints|indices'),458,52)
  line('albertogu.com',634,36,'#d7f297')
  const a=document.createElement('a');a.href=canvas.toDataURL();a.download='albertogu-'+r.day+'.png';a.click()
 }
}
$('#route-open').addEventListener('click',e=>{
 if($('#route-demo').dataset.day!==today()){e.stopImmediatePropagation()
  try{sessionStorage.setItem('agu-next-route',today())}catch{}
  location.reload()}
},true)
try{
 if(sessionStorage.getItem('agu-next-route')===today()){
  sessionStorage.removeItem('agu-next-route')
  $('#route-open').scrollIntoView({block:'center',behavior:'instant'})
  $('#route-open').click()
 }
}catch{}
function language(){
 actor.setAttribute('aria-keyshortcuts','Shift+Enter')
 nav.ariaLabel=tr('Secciones|Sections|Rubriques')
 destinations.forEach(({a,source,id})=>a.textContent=source?.textContent.trim()||(id==='top'?'↑ '+tr('Inicio|Home|Accueil'):tr('Formación|Education|Formation')))
 track();render();tick()
}
language()
new MutationObserver(()=>requestAnimationFrame(language)).observe(html,{attributes:true,attributeFilter:['lang']})
setInterval(()=>{if(!document.hidden)tick()},1000)
})()
