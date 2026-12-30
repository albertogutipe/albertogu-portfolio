(()=>{
const orbit=document.querySelector('#orbit'),hero=orbit.parentElement

const photos=['assets/857d1578613ada4a2128-small.webp','assets/20ac5c898cba30ef2df1-small.webp']
const logos=Array.from(document.querySelectorAll('.project-art img'),i=>i.src)
const skills=['SQL','Python','SEO','Power BI','CRO','CRM','Looker','Excel','Google Ads','GA4','KPIs','QlikView','Tableau','Spark','Salesforce','Marketing','Data Science','Analytics','Reporting','Strategy','ML','Dashboards','Email','Search Console']
const icons=[
'M3 4h18l-7 9v6l-4 2v-8z',
'M4 6a8 3 0 1 0 16 0a8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0',
'M7 6l-5 6 5 6M17 6l5 6-5 6M14 3l-4 18',
'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
'M4 20v-6h3v6zM10 20V9h3v11zM16 20V4h3v16z',
'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 6 0 0 1 16 0',
'M3 18l6-7 4 4 8-10M15 5h6v6',
'M3 4h18v16H3zM3 9h18M3 14h18M9 4v16',
'M3 9v6h5l12 5V4L8 9zM8 9v6l2 5H6l-1-5',
'M10 3a9 9 0 1 0 11 11H10zM14 3v7h7a9 9 0 0 0-7-7z',
'M3 18a10 10 0 1 1 18 0M12 14l5-6M6 14H4M12 6V4',
'M3 4h7v8H3zM14 4h7v4h-7zM3 16h7v4H3zM14 12h7v8h-7z'
]
const symbols={
 'Meta Ads':'M12 12C8 5 5 3 3 11S6 22 12 12S20 4 22 12S17 21 12 12Z',
 'Social Media':'M4 4h16v12H9l-5 4zM8 9h8M8 12h5',
 'Quantum Metric':'M2 12h5l3-8 4 16 3-8h5',
 'Affiliate marketing':'M9 15l6-6M11 6l2-2a5 5 0 0 1 7 7l-2 2M13 18l-2 2a5 5 0 0 1-7-7l2-2',
 'Email':'M2 5h20v14H2zM2 6l10 8L22 6',
 'Tableau':'M12 2v6m-3-3h6M5 9v6m-3-3h6m11-3v6m-3-3h6m-10 4v6m-3-3h6',
 'Spark':'M13 2L4 14h7l-1 8 10-13h-8z',
 'Salesforce':'M7 18a5 5 0 1 1 0-10 6 6 0 0 1 11 1 4.5 4.5 0 0 1 0 9Z',
 'Strategy':'M4 21V3m0 1h16l-4 5 4 5H4',
 'ML':'M6 6h12v12H6zM9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4M10 10h4v4h-4z',
 '42.195 km':'M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0M10 2h4m-2 0v4m0 8 3-4m3-2 2-2',
 'Data Science':'M8 3h8m-6 0v7L4 20h16l-6-10V3M8 14h8',
 'Search Console':'M3 5h18v13h-6M3 5v13h4m3-8a4 4 0 1 0 .1 0m3 7 4 4'
}
const mapping={'CRO':0,'SQL':1,'Python':2,'SEO':3,'Power BI':4,'CRM':5,'Looker':6,'Excel':7,'Google Ads':8,'GA4':9,'KPIs':10,'QlikView':11,'Marketing':8,'Analytics':4,'Dashboards':11,'Reporting':7}
const items=[...skills]
for(const [i,name] of [[4,'Meta Ads'],[10,'Social Media'],[14,'42.195 km'],[19,'Quantum Metric'],[25,'Affiliate marketing']])items.splice(i,0,name)
for(const [i,url] of [[6,logos[2]],[9,photos[0]],[15,logos[0]],[24,photos[1]],[28,logos[1]]])items.splice(i,0,{url})
const tiles=items.map(item=>{
 const tile=document.createElement('div');tile.setAttribute('aria-hidden','true')
 if(item.url){
  const img=new Image()
  img.src=item.url
  if(!photos.includes(item.url))img.className='logo'
  else img.style.scale=item.url===photos[0]?'1.55':'2.2'
  tile.append(img)
 }else{
  const labelText=item
  const path=symbols[item]||icons[mapping[item]]
  tile.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>'
  if(labelText){
   const label=document.createElement('span')
   label.textContent=labelText
   tile.append(label)
  }
  tile.className='skill'
  if(['SQL','Python','Data Science','Power BI','ML','Spark','Analytics'].includes(item))tile.classList.add('data')
  if(['Meta Ads','Social Media','Google Ads','Marketing','SEO','CRM','Email','Affiliate marketing'].includes(item))tile.classList.add('media')
 }
 orbit.append(tile)
 return tile
})
const reduce=matchMedia('(prefers-reduced-motion: reduce)'), pause=document.querySelector('#companion-pause')
let angle=.4,dx=0,dy=0,x=0,y=0,last=0,frame=0,visible=true,size=0,tileWidth=0
const notes={
 SQL:'Cruzo ventas y campañas|Join sales and campaign data|Croiser ventes et campagnes',
 Python:'Automatizo análisis de datos|Automate data analysis|Automatiser les analyses',
 SEO:'Reviso la visibilidad orgánica|Track organic visibility|Suivre la visibilité naturelle',
 CRO:'Detecto fricción en la compra|Identify checkout friction|Repérer les freins à l’achat',
 Excel:'Comparo escenarios comerciales|Compare business scenarios|Comparer les scénarios commerciaux',
 GA4:'Analizo el recorrido de compra|Analyse purchase journeys|Analyser le parcours d’achat',
 'Quantum Metric':'Investigo problemas de navegación|Investigate navigation issues|Étudier les difficultés de navigation',
 '42.195 km':'15 maratones completados|15 marathons completed|15 marathons terminés'
}
for(const [group,copy] of [
 [['Power BI','QlikView','Tableau','Looker','Dashboards','Reporting','KPIs'],'Visualizo la evolución de los indicadores|Track performance trends|Visualiser les tendances des indicateurs'],
 [['Google Ads','Meta Ads','Social Media','Affiliate marketing','Marketing','Strategy'],'Comparo resultados por canal|Compare results across channels|Comparer les résultats par canal'],
 [['Salesforce','CRM','Email'],'Segmento audiencias para campañas|Segment campaign audiences|Segmenter les audiences'],
 [['Spark','ML','Data Science','Analytics'],'Busco patrones en los datos|Explore patterns in data|Explorer les tendances des données'],
 [['Search Console'],'Reviso consultas y clics|Review queries and clicks|Examiner les requêtes et les clics']
])for(const key of group)notes[key]=copy
const choices=tiles.filter(t=>notes[t.textContent])
for(const tile of choices)tile.dataset.key=tile.textContent
const tip=document.createElement('aside')
tip.id='orbit-note';tip.hidden=true;tip.setAttribute('role','status')
document.body.append(tip)
orbit.removeAttribute('aria-hidden')
orbit.tabIndex=0;orbit.setAttribute('aria-describedby',tip.id)
orbit.setAttribute('role','group')
function local(t){return t.split('|')[{es:0,en:1,fr:2}[document.documentElement.lang]??1]}
function nameOrbit(){orbit.setAttribute('aria-label',local('Competencias. Usa las flechas para explorar.|Skills. Use arrow keys to explore.|Compétences. Utilisez les flèches pour naviguer.'))}
nameOrbit()
new MutationObserver(nameOrbit).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
let active=null,drag=null
function highlight(tile){
 if(active===tile)return
 active=tile
 tip.hidden=!tile
 if(tile){
  const key=tile.dataset.key
  tip.innerHTML='<b>'+key+'</b>'+local(notes[key])
  const a=tile.getBoundingClientRect()
  tip.style.left=Math.max(8,Math.min(innerWidth-tip.offsetWidth-8,a.left+(a.width-tip.offsetWidth)/2))+'px'
  tip.style.top=(a.bottom+tip.offsetHeight+14>innerHeight?a.top-tip.offsetHeight-12:a.bottom+12)+'px'
 }
 update()
}
orbit.addEventListener('pointermove',e=>{
 if(drag){
  if(Math.abs(e.clientX-drag.x)>5)drag.moved=true
  if(drag.moved){angle=drag.angle+(e.clientX-drag.x)*5/size;update()}
 }else if(e.pointerType==='mouse')highlight(e.target.closest('[data-key]'))
})
orbit.onpointerleave=e=>{if(!drag&&e.pointerType==='mouse')highlight(null)}
orbit.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return
 drag={x:e.clientX,angle,tile:e.target.closest('[data-key]')}
 orbit.setPointerCapture(e.pointerId)
 highlight(null)
}
orbit.onlostpointercapture=()=>{
 if(drag&&!drag.moved)highlight(drag.tile)
 drag=null;update()
}
orbit.onpointercancel=()=>{drag=null;update()}
document.addEventListener('pointerdown',e=>{if(!orbit.contains(e.target))highlight(null)})
orbit.onblur=()=>highlight(null)
addEventListener('scroll',()=>{if(active)highlight(null)},{passive:true})
addEventListener('resize',()=>{if(active)highlight(null)})
orbit.onkeydown=e=>{
 if(e.key==='Escape')return highlight(null)
 if(!['ArrowLeft','ArrowRight','ArrowDown','ArrowUp'].includes(e.key))return
 e.preventDefault()
 const step=['ArrowLeft','ArrowUp'].includes(e.key)?-1:1
 const tile=choices[((active?choices.indexOf(active):step>0?-1:0)+step+choices.length)%choices.length]
 angle=1.28-tiles.indexOf(tile)*2.39996323-x
 highlight(null);cancelAnimationFrame(frame);frame=0;draw(performance.now());highlight(tile)
}

function draw(t){
 frame=0
 const still=active||drag||reduce.matches||pause.getAttribute('aria-pressed')==='true'
 if(!still){
  angle+=Math.min(50,t-last)*.00010
  x+=(dx-x)*.04;y+=(dy-y)*.04
 }
 last=t
 if(!size)return
 const n=tiles.length
 const tilt=.24+y,c=Math.cos(tilt),s=Math.sin(tilt)
 const radiusX=Math.min(size*.49,stageWidth/2-tileWidth*.56)
 const radiusY=Math.max(size*.45,Math.min(guideHeight/2+tileWidth*.55,stageHeight/2-158))
 const points=tiles.map((tile,i)=>{
  const v=(i+.5)*2/n-1,r=Math.sqrt(1-v*v),a=i*2.39996323+angle+x
  const u=Math.sin(a)*r,w=Math.cos(a)*r,b=v*c-w*s,z=v*s+w*c
  const depth=(z+1)/2
  const clearance=Math.max(Math.abs(u)*radiusX-guideWidth/2,Math.abs(b)*radiusY-guideHeight/2)
  const distance=Math.hypot(u/.49,b/.86)
  const fade=Math.min(1,Math.max(0,(distance-.8)*3.3),Math.max(0,(clearance-tileWidth*.22)/(tileWidth*.38)))
  return {tile,u,b,depth,fade,scale:(.60+.5*depth)*(.7+.3*fade)}
 })
 // Fade rear tiles before their labels cross a foreground card.
 const edge=tileWidth/size/.45
 const front=[]
 points.sort((a,b)=>b.depth-a.depth).forEach(({tile,u,b,depth,fade,scale})=>{
  for(const other of front){
   const separation=Math.max(Math.abs(u-other.u),Math.abs(b-other.b))/(edge*(scale+other.scale)/2)
   fade=Math.min(fade,Math.max(0,(separation-.72)/.31))
  }
  if(fade>.54)front.push({u,b,scale})
  tile.style.opacity=active===tile?1:(.40+.60*Math.min(1,depth*1.55))*fade*(active ? .32 : 1)
  const interactive=tile.dataset.key&&fade>.3?'auto':'none'
  if(tile.style.pointerEvents!==interactive)tile.style.pointerEvents=interactive
  tile.style.scale=active===tile?'1.16':'1'
  tile.style.zIndex=active===tile?110:Math.round(depth*100)
  tile.style.transform='translate3d('+u*radiusX+'px,'+b*radiusY+'px,0) scale('+scale+')'
 })
 if(visible&&!still)frame=requestAnimationFrame(draw)
}
function update(){if(!frame)frame=requestAnimationFrame(draw)}
let guideWidth=0,guideHeight=0,stageHeight=0,stageWidth=0
const guide=document.querySelector('#companion')
const sizes=new ResizeObserver(()=>{
 size=orbit.offsetWidth
 tileWidth=tiles[0].offsetWidth
 stageHeight=hero.clientHeight
 stageWidth=hero.clientWidth
 if(!guide.classList.contains('is-floating')){
  const scale=parseFloat(getComputedStyle(guide).scale)||1
  guideWidth=guide.offsetWidth*scale
  guideHeight=guide.offsetHeight*scale
 }
 update()
})
for(const el of [orbit,hero,guide])sizes.observe(el)
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)update()}).observe(hero)
hero.addEventListener('pointermove',e=>{
 const rect=hero.getBoundingClientRect()
 dx=(e.clientX/rect.width-.5)*1.7;dy=((e.clientY-rect.top)/rect.height-.5)*.8
})
hero.addEventListener('pointerleave',()=>{dx=dy=0})
new MutationObserver(update).observe(pause,{attributes:true,attributeFilter:['aria-pressed']})
reduce.addEventListener('change',update)
})()
