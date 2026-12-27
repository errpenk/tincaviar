// Local coordinates are fractions of the printable radius, positive y down.
// The farthest rotated corner, not the centre, must stay inside the circle.
export function placement(design,ratio){
  const radians=design.rotation*Math.PI/180
  const w=2*design.scale/100/Math.hypot(1,ratio), h=w*ratio
  let {x,y}=design
  const d=Math.hypot(x,y)
  if(d){
    const c=Math.cos(radians),s=Math.sin(radians)
    const reach=(Math.abs(x*c+y*s)*w+Math.abs(y*c-x*s)*h)/(2*d)
    const limit=Math.sqrt(Math.max(0,1-(w*w+h*h)/4)+reach*reach)-reach
    const k=Math.min(1,limit/d)
    x*=k
    y*=k
  }
  return {x,y,w,h,radians}
}
