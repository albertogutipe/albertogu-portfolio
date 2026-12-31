(()=>{
 const $=s=>document.querySelector(s)
 const all=s=>[...document.querySelectorAll(s)]
 const video=$('video'),dialog=$('dialog')
 const animated=!matchMedia('(prefers-reduced-motion: reduce)').matches
 let language='en'
 try{
  language=sessionStorage.getItem('ag-language')||'en'
  document.body.classList.toggle('dark',localStorage.getItem('ag-theme')==='dark')
 }catch{}
 function setLanguage(code){
  const lang=['es','en','fr'].includes(code)?code:'en'
  document.documentElement.lang=lang
  try{sessionStorage.setItem('ag-language',lang)}catch{}
  all('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)))
  $('dialog button').ariaLabel={es:'Cerrar',en:'Close',fr:'Fermer'}[lang]
  if($('.map')){
   $('.map').src='/assets/map-'+lang+'.webp'
   video.src='/assets/plan-'+lang+'.mp4'
   video.poster=$('.map').src
   if(animated)video.play().catch(()=>{})
  }
 }
 all('[data-lang]').forEach(b=>b.onclick=()=>setLanguage(b.dataset.lang))
 const phone=$('.handset video')
 if(phone && animated){
  phone.poster="/assets/wherepace-home.jpg"
  let active=false
  const observer=new IntersectionObserver(([entry])=>{
   if(entry.intersectionRatio>=.55 && !active){
    active=true
    phone.currentTime=0
    phone.play().catch(()=>{})
   }else if(!entry.isIntersecting && active){
    active=false
    phone.pause()
    phone.currentTime=0
   }
  },{threshold:[0,.55]})
  observer.observe(phone)
 }
 setLanguage(language)
 if(animated&&!$('.map'))video.play().catch(()=>{})
 document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause()})
 all('[data-filter]').forEach(b=>b.onclick=()=>{
  all('[data-filter]').forEach(k=>k.setAttribute('aria-pressed',String(b===k)))
  all('.lane').forEach(l=>l.hidden=b.dataset.filter!=='0'&&l.dataset.market!==b.dataset.filter)
 })
 all('.gallery button').forEach(b=>b.onclick=()=>{
  const img=b.querySelector('img')
  dialog.querySelectorAll('img').forEach(el=>el.remove())
  b.querySelectorAll('img').forEach(el=>dialog.append(el.cloneNode()))

  dialog.ariaLabel=img.alt
  dialog.showModal()
 })
 dialog.onclick=()=>dialog.close()
})()
