// The lightboxes fit the whole source into the image box. Use its available
// pixels for the second click, with a small step for already life-size photos.
export function detailZoom(image,layer,limit,onChange){
  let factor=limit
  function measure(){
    const {clientWidth:w,clientHeight:h,naturalWidth:width,naturalHeight:height}=image
    if(!w||!h||!width||!height)return
    // A scale-down photo must never exceed its native resolution.
    const minimum=getComputedStyle(image).objectFit==='scale-down'?1:1.15
    factor=Math.min(limit,Math.max(minimum,width/w,height/h))
    layer.style.setProperty('--detail-zoom',factor)
    onChange?.(factor>1)
  }
  image.addEventListener('load',measure)
  new ResizeObserver(measure).observe(image)
  return ()=>factor-1
}
