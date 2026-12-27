// iOS can resize only the visual viewport while a software keyboard is open.
// Keep the dialog scrollable above it without interfering with pinch zoom.
function fitFormViewport(panel) {
  const view=window.visualViewport
  if(!view || !matchMedia('(pointer:coarse)').matches)return
  function fit(){
    const covered=panel.open && innerWidth<=1024 && view.scale===1 && innerHeight-view.height>80
    if(!covered){
      panel.style.removeProperty('height')
      panel.style.removeProperty('top')
      return
    }
    panel.style.height=view.height+'px'
    panel.style.top=view.offsetTop+'px'
    const field=document.activeElement
    if(!field?.matches('.tq-form :is(input,textarea,select)') || !panel.contains(field))return
    const box=field.getBoundingClientRect()
    const top=panel.querySelector('.tq-head').getBoundingClientRect().bottom+6
    const bottom=panel.getBoundingClientRect().bottom-8
    if(box.bottom>bottom)panel.scrollTop+=box.bottom-bottom
    else if(box.top<top)panel.scrollTop+=box.top-top
  }
  panel.addEventListener('focusin',()=>requestAnimationFrame(fit))
  panel.addEventListener('close',fit)
  view.addEventListener('resize',fit)
  view.addEventListener('scroll',fit)
}
