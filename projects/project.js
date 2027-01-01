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
  $('.legal-links').setAttribute('aria-label',{es:'Información legal',en:'Legal information',fr:'Informations légales'}[lang])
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
  const stage=phone.closest('.handset')
  const head=stage.querySelector('.character-head')
  const suit=stage.querySelector('.suit')
  const leftLeg=stage.querySelector('.leg-left path')
  const rightLeg=stage.querySelector('.leg-right path')
  const sleeve=stage.querySelector('.sleeve')
  const hand=stage.querySelector('.tap-hand')
  const finger=hand.querySelector('rect')
  // Video seconds, shoulder, elbow, palm and wrist angle in the 340-unit illustration.
  const rest=[84,140,62,179,53,211,106]
  const poses=[
   [.43,...rest],
   [.85,97,142,83,188,119,204,21],
   [1.18,121,144,141,186,188,171,-15],
   [1.48,130,143,169,179,220,163,-9],
   [1.59,130,143,169,179,220,163,-9],
   [1.89,121,144,141,186,188,171,-15],
   [2.26,97,142,83,188,119,204,21],
   [2.72,...rest]
  ]
  function smooth(v){
   v=Math.min(1,Math.max(0,v))
   return v*v*(3-2*v)
  }
  function pose(t){
   const turn=smooth((t-.18)/.98)*smooth((2.84-t)/1.07)
   head.setAttribute('transform',`translate(${110+21*turn} ${130+3*turn}) rotate(${10*turn}) translate(-110 -130)`)
   suit.setAttribute('transform',`translate(${110+8*turn} 223) rotate(${9*turn}) scale(${1-.33*turn} 1) translate(-110 -223)`)
   leftLeg.setAttribute('d',`M${97+11*turn} 220 L${90+6*turn} 264 L85 309`)
   rightLeg.setAttribute('d',`M${121+5*turn} 220 L130 264 L136 309`)
   const i=poses.findIndex(row=>row[0]>=t)
   const end=poses[i], start=poses[i-1]
   const u=i>0?smooth((t-start[0])/(end[0]-start[0])):0
   const [sx,sy,ex,ey,x,y,angle]=i>0?start.slice(1).map((v,k)=>v+u*(end[k+1]-v)):rest
   const rad=angle*Math.PI/180
   sleeve.setAttribute('d',`M${sx} ${sy} L${ex} ${ey} L${x-8*Math.cos(rad)} ${y-8*Math.sin(rad)}`)
   hand.setAttribute('transform',`translate(${x} ${y}) rotate(${angle})`)
   finger.setAttribute('opacity',smooth((t-.8)/.25)*smooth((2.3-t)/.3))
  }
  let active=false, frame
  function move(){
   pose(phone.currentTime)
   if(active && !phone.paused && phone.currentTime<2.84)frame=requestAnimationFrame(move)
  }
  phone.addEventListener('playing',()=>{cancelAnimationFrame(frame);move()})
  const observer=new IntersectionObserver(([entry])=>{
   if(entry.intersectionRatio>=.55 && !active){
    active=true
    phone.currentTime=0
    phone.play().catch(()=>{})
   }else if(!entry.isIntersecting && active){
    active=false
    cancelAnimationFrame(frame)
    pose(0)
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
