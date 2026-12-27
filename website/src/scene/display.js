// Limit the live drawing buffer on constrained devices. Proof exports have their
// own resolution and never inherit the interactive pixel budget.
export const constrained=!!(navigator.connection?.saveData || navigator.deviceMemory<=4 || navigator.hardwareConcurrency<=4)

export function fitBuffer(renderer,w,h,minRatio=1.5,budget=1760000,dpr=devicePixelRatio,limited=constrained){
  if(!w||!h)return
  const limit=limited?Math.min(820000,budget):budget
  const ratio=Math.min(Math.max(minRatio,dpr),limited?1.5:2,Math.sqrt(limit/(w*h)))
  const width=Math.round(w*ratio),height=Math.round(h*ratio)
  const canvas=renderer.domElement
  if(canvas.width!==width||canvas.height!==height)renderer.setSize(width,height,false)
}
