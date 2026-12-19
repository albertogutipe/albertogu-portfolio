(()=>{
const orbit=document.querySelector('#orbit'),hero=orbit.parentElement

const photos=['assets/857d1578613ada4a2128.jpg','assets/20ac5c898cba30ef2df1.jpg']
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
const extraSkills={
 6:['Meta Ads','M3 9v6h5l12 5V4L8 9zM8 9v6l2 5H6l-1-5'],
 15:['Social Media','M4 4h16v12H9l-5 4zM8 9h8M8 12h5'],
 27:['Quantum Metric','M2 12h5l3-8 4 16 3-8h5'],
 36:['Affiliate marketing','M9 15l6-6M11 6l2-2a5 5 0 0 1 7 7l-2 2M13 18l-2 2a5 5 0 0 1-7-7l2-2']
}
const tiles=Array.from({length:42},(_,i)=>{
 const tile=document.createElement('div')
 const image=[photos[0],logos[0],photos[1],logos[1],logos[2]][[10,17,29,32,8].indexOf(i)]
 if(image){
  const img=new Image()
  img.src=image
  if(!photos.includes(image))img.className='logo'
  else img.style.scale=i===10?'1.55':'2.2'
  tile.append(img)
 }else{
  const labelText=i===21?'42.195 km':i%3!==0?skills.shift():extraSkills[i]?.[0]
  const mapping={'CRO':0,'SQL':1,'Python':2,'SEO':3,'Power BI':4,'CRM':5,'Looker':6,'Excel':7,'Google Ads':8,'GA4':9,'KPIs':10,'QlikView':11,'Data Science':2,'Marketing':8,'Analytics':4,'Dashboards':11,'Reporting':7,'Search Console':3,'42.195 km':10}
  const path=extraSkills[i]?.[1]??icons[mapping[labelText]??(i*5+Math.floor(i/6))%icons.length]
  tile.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>'
  if(labelText){
   const label=document.createElement('span')
   label.textContent=labelText
   tile.append(label)
  }
  tile.className='skill tone'+(i*7%5)
 }
 orbit.append(tile)
 return tile
})
const reduce=matchMedia('(prefers-reduced-motion: reduce)'), pause=document.querySelector('#companion-pause')
let angle=.4,dx=0,dy=0,x=0,y=0,last=0,frame=0,visible=true,size=0
function draw(t){
 frame=0
 const still=reduce.matches||pause.getAttribute('aria-pressed')==='true'
 if(!still){
  angle+=Math.min(50,t-last)*.00010
  x+=(dx-x)*.04;y+=(dy-y)*.04
 }
 last=t
 const n=tiles.length
 const tilt=.24+y,c=Math.cos(tilt),s=Math.sin(tilt)
 tiles.forEach((tile,i)=>{
  if(i>=n){tile.style.display='none';return}
  tile.style.display=''
  const v=(i+.5)*2/n-1,r=Math.sqrt(1-v*v),a=i*2.39996323+angle+x
  const u=Math.sin(a)*r,w=Math.cos(a)*r,b=v*c-w*s,z=v*s+w*c
  const depth=(z+1)/2
  const distance=Math.hypot(u/.49,b/.86)
  const fade=Math.min(1,Math.max(0,(distance-.8)*3.3),Math.max(0,(Math.abs(u)-.25)*6+(Math.abs(b-.66)-.13)*3))
  tile.style.opacity=(.15+.85*depth**1.5)*fade
  tile.style.zIndex=Math.round(depth*100)
  tile.style.transform='translate3d('+u*size*.45+'px,'+b*size*.45+'px,0) scale('+((.52+.65*depth)*(.7+.3*fade))+')'
 })
 if(visible&&!still)frame=requestAnimationFrame(draw)
}
function update(){if(!frame)frame=requestAnimationFrame(draw)}
new ResizeObserver(()=>{size=orbit.offsetWidth;update()}).observe(orbit)
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)update()}).observe(hero)
hero.addEventListener('pointermove',e=>{
 const rect=hero.getBoundingClientRect()
 dx=(e.clientX/rect.width-.5)*1.7;dy=((e.clientY-rect.top)/rect.height-.5)*.8
})
hero.addEventListener('pointerleave',()=>{dx=dy=0})
new MutationObserver(update).observe(pause,{attributes:true,attributeFilter:['aria-pressed']})
reduce.addEventListener('change',update)
})()
