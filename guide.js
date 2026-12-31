(()=>{
 const $=s=>document.querySelector(s)
 const actor=$('#character-button')
 const dock=document.createElement('aside')
 dock.id='scroll-guide'
 dock.hidden=true
 dock.innerHTML='<button class="dock-person" aria-haspopup="dialog"><span></span></button>'
 const person=dock.querySelector('.dock-person'),note=person.querySelector('span')
 const figure=cloneAlberto(actor.querySelector('svg'),'dock')
 figure.setAttribute('aria-hidden','true')
 person.append(figure)
 const restore=$('#companion-toggle')
 dock.append(restore)
 document.body.append(dock)
 const text={
  projects:'Te cuento cómo hice cada proyecto.|Open a project to see how I built it.|Découvrez les coulisses de chaque projet.',
  experience:'¿Qué hago en Logitravel?|What do I do at Logitravel?|Mon rôle chez Logitravel ?',
  education:'De marketing a ciencia de datos.|From marketing to data science.|Du marketing à la science des données.',
  skills:'¿Qué herramientas utilizo?|Which tools do I use?|Quels outils j’utilise ?',
  running:'Así nació Wherepace.|This is how Wherepace started.|Voici comment Wherepace est né.',
  approach:'Elige una carrera para ver los detalles.|Pick a race to see the details.|Choisissez une course pour voir le détail.',
  games:'¿Jugamos una partida?|Fancy a game?|On joue ?',
  contact:'¿Hablamos de tu idea?|Shall we talk about your idea?|On parle de votre idée ?'
 }
 const tr=s=>s.split('|')[{es:0,en:1,fr:2}[document.documentElement.lang]??1]
 const sections=Object.keys(text).map(id=>[id,$(id==='games'?'.games-pair':'#'+id)])
 function minimise(value,focus){
  dock.classList.toggle('compact',value)
  restore.setAttribute('aria-expanded',String(!value))
  restore.setAttribute('aria-label',tr('Abrir la guía de Alberto|Open Alberto’s guide|Ouvrir le guide d’Alberto'))
  if(focus)(value?restore:person).focus({preventScroll:true})
 }

 restore.onclick=()=>minimise(false,true)
 const release=attachCharacterDrag(person,dock,false)
 person.onclick=()=>$('.ask-alberto').click()
 addEventListener('resize',release)
 const syncMotion=()=>dock.classList.toggle('still',$('#companion-pause').getAttribute('aria-pressed')==='true')
 new MutationObserver(syncMotion).observe($('#companion-pause'),{attributes:true,attributeFilter:['aria-pressed']})
 syncMotion()
 dock.onkeydown=e=>{if(e.key==='Escape')minimise(true,true)}
 minimise(false,false)
 let frame=0,previous=''
 function update(){
  frame=0
  const hidden=actor.getBoundingClientRect().bottom>0||!actor.offsetHeight
  if(dock.hidden!==hidden)dock.hidden=hidden
  if(hidden){release();previous='';return}
  let id='projects'
  for(const [key,section] of sections)if(section?.getBoundingClientRect().top<=innerHeight*.54)id=key
  if(scrollY+innerHeight>=document.documentElement.scrollHeight-4)id='contact'
  const state=id+document.documentElement.lang
  if(state===previous)return
  previous=state
  dock.dataset.context=id
  note.textContent=tr(text[id])
  person.ariaLabel=$('.ask-alberto').textContent
  dock.classList.remove('speaking')
  requestAnimationFrame(()=>dock.classList.add('speaking'))
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(update)}
 document.addEventListener('guide-arrival',()=>{cancelAnimationFrame(frame);update()})
 addEventListener('scroll',schedule,{passive:true})
 addEventListener('resize',schedule)
 addEventListener('pageshow',schedule)
 new ResizeObserver(schedule).observe(document.body)
 new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 update()
})()
