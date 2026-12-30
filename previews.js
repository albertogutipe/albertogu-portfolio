(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const projects = {where:'wherepace', q4:'q4plan', ofimar:'ofimar'}
  const tr = (es,en,fr)=>({es,en,fr}[document.documentElement.lang]||en)
  const frame=document.createElement('dialog')
  frame.className='demo-frame'
  frame.innerHTML='<header><span aria-hidden="true">● ● ●</span><strong></strong><button autofocus>×</button></header><main></main>'
  document.body.append(frame)
  const close=frame.querySelector('button'), screen=frame.querySelector('main')
  close.onclick=()=>frame.close()
  frame.onclose=()=>{screen.querySelector('video')?.pause();screen.replaceChildren()}
  frame.onclick=e=>{if(e.target===frame)frame.close()}
  function expand(name,title,shot){
    stop()
    close.setAttribute('aria-label',tr('Cerrar','Close','Fermer'))
    frame.setAttribute('aria-label',title)
    frame.querySelector('strong').textContent=title
    screen.innerHTML=shot?'<img alt="" src="'+shot+'">':'<video controls autoplay muted loop playsinline src="assets/'+name+'.mp4"></video>'
    frame.showModal()
  }
  window.caseScreens=(i,title)=>{
    const name=Object.values(projects)[i]
    return '<div class="case-shots">'+['000','040'].map((n,j)=>'<button aria-label="'+tr('Ampliar captura','Enlarge screenshot','Agrandir la capture')+' '+(j+1)+' · '+title+'"><img alt="" src="assets/'+name+'-'+n+'.webp"></button>').join('')+'</div>'
  }
  document.addEventListener('click',e=>{
    const shot=e.target.closest('.case-shots button')
    if(shot)expand(null,shot.getAttribute('aria-label'),shot.firstChild.src)
  })
  let active
  const stop = () => {
    if (!active) return
    const {card,video,button} = active
    active = null
    video.pause()
    card.classList.remove('previewing')
    button.removeAttribute('data-playing')
  }
  const observer = new IntersectionObserver(entries => {
    for (const e of entries) if (!e.isIntersecting && active?.card === e.target) stop()
  })
  document.querySelectorAll('#projects a.work-card').forEach(link => {
    const art = link.querySelector('.project-art')
    const project = Object.keys(projects).find(key=>art.classList.contains(key))
    if (!project) return
    const card = document.createElement('article')
    card.className = 'work-card demo-card'
    link.before(card)
    link.className = 'demo-link'
    const video = document.createElement('video')
    video.loop = video.muted = video.playsInline = true
    video.setAttribute('aria-hidden','true')
    video.preload = 'none'
    art.append(video)
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'demo-button'
    button.removeAttribute('data-playing')
    button.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 4L20 12 6 20Z"/><rect x="5" y="5" width="14" height="14" rx="2"/></svg>'
    card.append(link,button)
    const label = () => {
      button.setAttribute('aria-label', tr('Ampliar demo','Expand demo','Agrandir la démo')+' · '+link.querySelector('h3').textContent)
    }
    label()
    const language = new MutationObserver(label)
    language.observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
    const start = async manual => {
      if (!manual && (reduced.matches || active?.card === card)) return
      stop()
      const current = active = {card,video,button,manual}
      if (!video.src) video.src = 'assets/'+projects[project]+'.mp4'
      video.currentTime = 0
      button.dataset.playing='true'
      try {
        await video.play()
        if (active === current) card.classList.add('previewing')
      } catch {
        if (active === current) stop()
      }
    }
    const leave = () => {if (active?.card === card && !active.manual) stop()}
    card.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse') start(false)})
    card.addEventListener('pointerleave', leave)
    link.addEventListener('focus',()=>{if(link.matches(':focus-visible'))start(false)})
    link.addEventListener('blur',leave)
    button.setAttribute('aria-haspopup','dialog')
    button.onclick=()=>expand(projects[project],link.querySelector('h3').textContent)
    art.addEventListener('click',e=>{e.preventDefault();button.click()})
    observer.observe(card)
  })
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
  document.addEventListener('keydown',e=>{if(e.key==='Escape')stop()})
  reduced.addEventListener('change',stop)
})()
