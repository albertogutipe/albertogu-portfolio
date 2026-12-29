(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const projects = {where:'wherepace', q4:'q4plan', ofimar:'ofimar'}
  const labels = {es:['Ver demo','Parar demo'], en:['Play preview','Stop preview'], fr:['Voir la démo','Arrêter la démo']}
  let active
  const stop = () => {
    if (!active) return
    const {card,video,button} = active
    active = null
    video.pause()
    card.classList.remove('previewing')
    button.setAttribute('aria-pressed','false')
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
    button.setAttribute('aria-pressed','false')
    button.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 4L20 12 6 20Z"/><rect x="5" y="5" width="14" height="14" rx="2"/></svg>'
    card.append(link,button)
    const label = () => {
      const pair = labels[document.documentElement.lang] || labels.en
      button.setAttribute('aria-label', pair[Number(button.getAttribute('aria-pressed')==='true')]+' · '+link.querySelector('h3').textContent)
    }
    label()
    const language = new MutationObserver(label)
    language.observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
    language.observe(button,{attributes:true,attributeFilter:['aria-pressed']})
    const start = async manual => {
      if (!manual && (reduced.matches || active?.card === card)) return
      stop()
      const current = active = {card,video,button,manual}
      if (!video.src) video.src = 'assets/'+projects[project]+'.mp4'
      video.currentTime = 0
      button.setAttribute('aria-pressed','true')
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
    button.onclick = () => active?.card === card ? stop() : start(true)
    observer.observe(card)
  })
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
  document.addEventListener('keydown',e=>{if(e.key==='Escape')stop()})
  reduced.addEventListener('change',stop)
})()
