(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const projects = {where:'wherepace', q4:'q4plan', ofimar:'ofimar'}
  let active
  const stop = () => {
    if (!active) return
    const {card,video} = active
    active = null
    video.pause()
    card.classList.remove('previewing')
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
    card.append(link)
    const start = async () => {
      if (reduced.matches || active?.card === card) return
      stop()
      const current = active = {card,video}
      if (!video.src) video.src = 'assets/'+projects[project]+'.mp4'
      video.currentTime = 0
      try {
        await video.play()
        if (active === current) card.classList.add('previewing')
      } catch {
        if (active === current) stop()
      }
    }
    const leave = () => {if (active?.card === card) stop()}
    card.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse') start()})
    card.addEventListener('pointerleave', leave)
    link.addEventListener('focus',()=>{if(link.matches(':focus-visible'))start()})
    link.addEventListener('blur',leave)

    observer.observe(card)
  })
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
  document.addEventListener('keydown',e=>{if(e.key==='Escape')stop()})
  reduced.addEventListener('change',stop)
})()
