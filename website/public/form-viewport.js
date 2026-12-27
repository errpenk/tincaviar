// iOS can resize only the visual viewport while a software keyboard is open.
// Keep the dialog scrollable above it without interfering with pinch zoom.
function fitFormViewport(panel) {
  const view=window.visualViewport
  if(!view || !matchMedia('(pointer:coarse)').matches)return
  const head=panel.querySelector('.tq-head')
  const body=panel.querySelector('.tc-body')
  const foot=panel.querySelector('footer')
  function fit(){
    const covered=panel.open && innerWidth<=1024 && view.scale===1 && innerHeight-view.height>80
    panel.style.height=covered?view.height+'px':''
    panel.style.top=covered?view.offsetTop+'px':''
    panel.toggleAttribute('data-short-view',covered && view.height<420)
    if(body){
      // The bottom sheet's auto margin would push it back behind the keyboard.
      panel.style.marginTop=covered?'0':''
      // If the fixed actions leave no room for a field, scroll the whole sheet.
      const compact=covered && view.height<head.offsetHeight+foot.offsetHeight+120
      panel.style.overflowY=compact?'auto':''
      body.style.overflow=compact?'visible':''
    }
    if(!covered || !head)return
    const field=document.activeElement
    if(!field?.matches('input,textarea,select') || !panel.contains(field))return
    const scroller=body && getComputedStyle(body).overflowY==='auto'?body:panel
    const box=field.getBoundingClientRect()
    const top=head.getBoundingClientRect().bottom+6
    const bottom=scroller.getBoundingClientRect().bottom-8
    if(box.top<top || box.height>bottom-top)scroller.scrollTop+=box.top-top
    else if(box.bottom>bottom)scroller.scrollTop+=box.bottom-bottom
  }
  panel.addEventListener('focusin',()=>requestAnimationFrame(fit))
  panel.addEventListener('close',fit)
  // Delivery notices can resize the footer while the buyer is still typing.
  if(foot && window.ResizeObserver)new ResizeObserver(fit).observe(foot)
  view.addEventListener('resize',fit)
  view.addEventListener('scroll',fit)
}
