(() => {
const $ = s=>document.querySelector(s)
const all = s=>[...document.querySelectorAll(s)]
const html=document.documentElement
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const tr = text=>text.split('|')[({es:0,en:1,fr:2})[html.lang]??1] || text.split('|')[0]
const make=(tag,cls,parent)=>{
 const el=document.createElement(tag)
 el.className=cls
 if(parent)parent.append(el)
 return el
}
const icon=d=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>'
const arrow=icon('M4 12h16m-6-6 6 6-6 6')
const tags=items=>'<div class="ux-tags">'+items.map(t=>'<span>'+tr(t)+'</span>').join('')+'</div>'
const cases=[
 [['Product Design','UX/UI','Desarrollo web|Web development|Développement web'],
 'Al preparar una carrera, calculaba a mano dónde y cuándo podría verme mi familia.|Before a race, I used to work out by hand where and when my family could see me.|Avant chaque course, je calculais à la main où et quand mes proches pourraient me voir.',
 'Reuní el recorrido GPX, el ritmo objetivo y los tiempos de paso en una misma herramienta.|I combined the GPX route, target pace and estimated split times in one tool.|J’ai réuni le tracé GPX, l’allure cible et les temps de passage dans un seul outil.',
 'El corredor puede elegir un punto del recorrido y compartir la hora prevista de paso con quienes van a animarlo.|Runners can pick a spot on the course and share their expected arrival time with supporters.|Le coureur peut choisir un point du parcours et partager son heure de passage estimée avec ses proches.'],
 [['Business Intelligence','Gantt','Planificación|Planning|Planification'],
 'En el equipo necesitábamos ver qué campañas coincidían en el tiempo y en qué mercados.|Our team needed to see which campaigns overlapped and in which markets.|Notre équipe devait repérer les campagnes simultanées sur chaque marché.',
 'Construí un calendario de Gantt con filtros por mercado y una barra de duración para cada campaña.|I built a Gantt calendar with market filters and a timeline for each campaign.|J’ai créé un calendrier de Gantt avec un filtre par marché et une barre de durée par campagne.',
 'El equipo puede aislar un mercado y detectar qué promociones compiten por las mismas fechas antes de ajustar el plan.|The team can isolate a market and spot competing promotions before adjusting the schedule.|L’équipe peut isoler un marché et repérer les promotions qui se chevauchent avant d’ajuster le calendrier.'],
 [['SEO','Analytics','CMS'],
 'El estudio necesitaba mostrar sus proyectos y poder actualizar su portfolio tras la migración web.|The studio needed to showcase its projects and keep its portfolio up to date after migrating the site.|Le cabinet souhaitait présenter ses projets et actualiser son portfolio après la migration du site.',
 'Desarrollé la galería y el gestor de contenidos, gestioné la migración SEO y configuré la analítica y el consentimiento de cookies.|I built the gallery and CMS, managed the SEO migration and set up analytics and cookie consent.|J’ai développé la galerie et le CMS, géré la migration SEO et configuré les statistiques et le consentement aux cookies.',
 'El estudio puede editar y publicar proyectos desde el CMS. Los visitantes pueden filtrarlos por tipo de obra.|The studio can edit and publish projects from the CMS. Visitors can filter them by building type.|Le cabinet peut modifier et publier des projets dans le CMS. Les visiteurs peuvent les filtrer par type de réalisation.']
]
const modal=make('dialog','ux-panel',document.body)
modal.setAttribute('aria-labelledby','ux-title')
const close=make('button','ux-close',modal)
close.innerHTML=icon('M6 6l12 12M6 18 18 6')
close.onclick=()=>modal.close()
const content=make('div','ux-content',modal)
modal.onclick=e=>{
 const r=modal.getBoundingClientRect()
 if(e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))modal.close()
}
function show(body){
 content.innerHTML=body
 close.setAttribute('aria-label',tr('Cerrar|Close|Fermer'))
 modal.showModal()
 modal.scrollTop=0
}
const cards=all('.demo-card')
cards.forEach((card,i)=>{
 const link=card.querySelector('.demo-link')
 const more=make('button','case-open',card)
 more.setAttribute('aria-haspopup','dialog')
 more.onclick=()=>{
  const playing=card.querySelector('[aria-pressed=true].demo-button')
  if(playing)playing.click()
  const art=link.querySelector('.project-art')
  const labels=['El reto|Challenge|Le défi','Mi trabajo|My work|Mon travail','El resultado|Outcome|Le résultat']
  show('<div class="case-brand '+art.classList[1]+'"><img alt="" src="'+art.querySelector('img').src+'"></div><h2 id="ux-title">'+link.querySelector('h3').textContent+'</h2>'+tags(cases[i][0])+labels.map((l,n)=>'<section><h3>'+tr(l)+'</h3><p>'+tr(cases[i][n+1])+'</p></section>').join('')+'<a class="ux-action" href="'+link.href+'" target="_blank" rel="noopener noreferrer">'+tr('Visitar proyecto|Visit project|Voir le projet')+' ↗</a>')
 }
})
const jobs=all('.timeline-item')
const tools=[['Looker','Excel','Salesforce'],['Email','Afiliación|Affiliates|Affiliation','Performance','KPIs'],['Patrocinios|Sponsorships|Parrainage','Imagen corporativa|Brand identity|Identité visuelle']]
const flags={
 ES:'<rect width="24" height="16" fill="#c9323c"/><path stroke="#ffce46" stroke-width="8" d="M0 8h24"/>',
 FR:'<path stroke="#244997" stroke-width="8" d="M4 0v16"/><path stroke="#e3424e" stroke-width="8" d="M20 0v16"/>',
 IT:'<path stroke="#17805c" stroke-width="8" d="M4 0v16"/><path stroke="#d33941" stroke-width="8" d="M20 0v16"/>',
 PT:'<rect width="24" height="16" fill="#d53534"/><rect width="10" height="16" fill="#097443"/><circle cx="10" cy="8" r="3" fill="#ffda66"/><path d="M8.5 6.5h3v2l-1.5 1-1.5-1z" fill="#fff"/>'
}
jobs.forEach((job,i)=>{
 const detail=job.querySelector('div')
 if(i<2){
  const row=make('div','ux-flags')
  row.innerHTML=(i?['FR','ES']:Object.keys(flags)).map(k=>'<span><svg aria-hidden="true" viewBox="0 0 24 16">'+flags[k]+'</svg>'+k+'</span>').join('')
  job.querySelector('time').append(row)
 }
 make('div','job-tags',detail)
})
const questions=[
 ['¿En qué trabajas?|What do you do?|Quel est ton métier ?', 'En Logitravel analizo mercados y planifico campañas para España, Francia, Italia y Portugal. Antes trabajé en marketing de larga distancia para Francia y España.|At Logitravel, I analyse markets and plan campaigns for Spain, France, Italy and Portugal. Previously I worked on long-haul travel marketing for France and Spain.|Chez Logitravel, j’analyse les marchés et planifie les campagnes pour l’Espagne, la France, l’Italie et le Portugal. Avant cela, je travaillais sur les voyages long-courriers en France et en Espagne.', 'experience','Ver experiencia|View experience|Voir mon parcours'],
 ['¿Qué herramientas utilizas?|Which tools do you use?|Quels outils utilises-tu ?', 'Uso Looker, Excel y Salesforce para tomar decisiones comerciales. También trabajo con SQL, Python y Power BI para analizar y visualizar datos.|I use Looker, Excel and Salesforce for commercial decisions. I also work with SQL, Python and Power BI for analysis and visualisation.|J’utilise Looker, Excel et Salesforce pour les décisions commerciales, ainsi que SQL, Python et Power BI pour analyser et visualiser les données.', 'skills','Ver competencias|View skills|Voir mes compétences'],
 ['¿Qué has estudiado?|What did you study?|Quelle est ta formation ?', 'Estudié Marketing e Investigación de Mercados en Sevilla y en la Universidad de Alta Alsacia. Después cursé másteres en Marketing y Ventas y en Data Science, Business Analytics y Big Data.|I studied marketing and market research in Seville and at the University of Upper Alsace, followed by master’s studies in marketing and sales, and in data science, business analytics and big data.|J’ai étudié le marketing et les études de marché à Séville et à l’Université de Haute-Alsace, puis suivi des masters en marketing et vente et en science des données, business analytics et big data.', 'education','Ver formación|View education|Voir ma formation'],
 ['¿Qué proyectos has creado?|What have you built?|Quels projets as-tu réalisés ?', 'Creé Wherepace para preparar carreras, Q4Plan para coordinar campañas y la web de Ofimar para que el estudio pueda publicar sus obras.|I built Wherepace to plan races, Q4Plan to coordinate campaigns and the Ofimar website so the studio can publish its work.|J’ai créé Wherepace pour préparer des courses, Q4Plan pour coordonner des campagnes et le site d’Ofimar pour publier les réalisations du cabinet.', 'projects','Explorar proyectos|Explore projects|Voir les projets']
]
const ask=make('button','ask-alberto',$('.companion-options'))
ask.setAttribute('aria-haspopup','dialog')
ask.onclick=()=>{
 show('<div class="ask-title"><img src="assets/a002dab570bea31324bf.png" alt=""><h2 id="ux-title">'+ask.textContent+'</h2></div>'+questions.map(([q,a,id,cta])=>'<details name="ask"><summary>'+tr(q)+'</summary><p>'+tr(a)+'</p><a href="#'+id+'">'+tr(cta)+' ↓</a></details>').join(''))
 content.querySelectorAll('a').forEach(a=>a.onclick=()=>modal.close())
}

const emailRow=make('div','email-row',$('.contact-copy'))
emailRow.append($('.contact-email'))
const copy=make('button','copy-mail',emailRow)
const mail=$('.contact-email').href.slice(7).split('?')[0]
copy.setAttribute('aria-live','polite')
let reset
copy.onclick=async()=>{
 clearTimeout(reset)
 try{
  await navigator.clipboard.writeText(mail)
  copy.textContent=tr('Correo copiado|Email copied|Adresse copiée')
 }catch{
  const area=make('input','copy-fallback',emailRow.parentElement)
  area.value=mail;area.select()
  area.onblur=()=>area.remove()
  copy.textContent=tr('Copia la dirección|Copy the address|Copiez l’adresse')
 }
 reset=setTimeout(copyLabel,2500)
}
function copyLabel(){
 copy.innerHTML=icon('M9 9h11v12H9zM5 15H3V3h11v2')+tr('Copiar correo|Copy email|Copier l’adresse')
}
const bar=$('.language-switch')
const theme=make('button','ux-theme',bar)
const system=matchMedia('(prefers-color-scheme: dark)')
let choice
try{choice=localStorage.getItem('ag-theme')}catch{}
function applyTheme(){
 const dark=choice?choice==='dark':system.matches
 html.classList.toggle('night',dark)
 theme.setAttribute('aria-label',tr('Modo oscuro|Dark mode|Mode sombre'))
 theme.setAttribute('aria-pressed',String(dark))
 theme.innerHTML=icon(dark?'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1':'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z')
}
theme.onclick=()=>{
 choice=html.classList.contains('night')?'light':'dark'
 try{localStorage.setItem('ag-theme',choice)}catch{}
 applyTheme()
}
system.addEventListener('change',applyTheme)
function localise(){
 cards.forEach((card,i)=>{
  card.querySelector('.ux-tags')?.remove()
  card.querySelector('h3').insertAdjacentHTML('afterend',tags(cases[i][0]))
  const more=card.querySelector('.case-open')
  more.innerHTML=tr('Ver caso|View case study|Voir le cas')+arrow
  more.setAttribute('aria-label',more.textContent+' · '+card.querySelector('h3').textContent)
 })
 jobs.forEach((job,i)=>job.querySelector('.job-tags').innerHTML=tags(tools[i]))
 ask.textContent=tr('Pregúntale a Alberto|Ask Alberto|Demander à Alberto')
 copyLabel()
 applyTheme()
}
localise()
new MutationObserver(()=>{
 localise()
 if(!motion.matches)all('.project-body,.story-aside,.section-title,.timeline-item h3,.portrait-role,.skill-group,.contact-copy').forEach(el=>{
 if(el.getBoundingClientRect().bottom>0&&el.getBoundingClientRect().top<innerHeight)el.animate([{opacity:.55},{opacity:1}],{duration:260})
 })
}).observe(html,{attributes:true,attributeFilter:['lang']})
const progress=make('div','read-progress',document.body)
progress.setAttribute('aria-hidden','true')
let frame
function draw(){
 frame=0
 progress.style.transform='scaleX('+Math.min(1,Math.max(0,scrollY/Math.max(1,html.scrollHeight-innerHeight)))+')'
 jobs.forEach(job=>{
 const r=job.getBoundingClientRect()
 const f=motion.matches?1:Math.max(0,Math.min(1,(innerHeight*.72-r.top)/r.height))
 job.style.setProperty('--lit',f*100+'%')
 job.classList.toggle('reached',f>0)
 })
}
function update(){if(!frame)frame=requestAnimationFrame(draw)}
addEventListener('scroll',update,{passive:true})
addEventListener('resize',update)
new ResizeObserver(update).observe(document.body)
draw()
const reveal=new IntersectionObserver(events=>events.forEach(e=>{
 if(!e.isIntersecting)return
 reveal.unobserve(e.target)
 if(!motion.matches)e.target.animate([{opacity:.45,translate:'0 10px'},{opacity:1,translate:'0 0'}],{duration:410,easing:'ease-out'})
}))
all('.demo-card,.timeline-item,.education-row,.skill-group,.running-layout,.games-pair,.contact-copy').forEach(el=>reveal.observe(el))
})()

