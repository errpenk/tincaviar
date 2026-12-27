// Use native scroll position so anchors, trackpads and touch all follow the same path.
;(() => {
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  // Campaign stills already have their final framing in the 3D camera.
  const photos=[...document.querySelectorAll('.banner,.feature:not(.portrait) .feature-media')]
    .filter(frame=>!frame.querySelector('img[src*="/campaign/"]'))
  if(!photos.length || !window.IntersectionObserver)return
  const nearby=new Set()
  let tick=0
  function move(){
    tick=0
    if(motion.matches)return
    for(const frame of nearby){
      const img=frame.querySelector('img')
      const rect=frame.getBoundingClientRect()
      const progress=(innerHeight-rect.top)/(innerHeight+rect.height)
      const amplitude=.045
      img.style.transform='translateY('+((progress-.5)*amplitude*155)+'%) scale('+(1+amplitude*1.95)+')'
    }
  }
  function queue(){
    if(!tick && !motion.matches && nearby.size)tick=requestAnimationFrame(move)
  }
  const observer=new IntersectionObserver(changes=>{
    for(const change of changes){
      if(change.isIntersecting)nearby.add(change.target)
      else nearby.delete(change.target)
    }
    queue()
  },{rootMargin:'60px'})
  photos.forEach(photo=>observer.observe(photo))
  motion.addEventListener('change',()=>{
    for(const f of photos)f.querySelector('img').style.removeProperty('transform')
    queue()
  })
  window.addEventListener('scroll',queue,{passive:true})
  window.addEventListener('resize',queue)
})()
