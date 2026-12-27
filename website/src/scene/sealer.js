import {MeshBasicMaterial} from 'three'

// Direct hits on the recessed keycaps control an illustrative cycle. Keep the
// idle display clear, with just a light bar for adjustments and elapsed time.
export function sealerPanel({screen,gauge},{root,display,origin},kit,request,setDoor){
  const [x,y,z,w,h]=screen
  const screenFinish=display['Blue LCD'].material.uniforms.finish
  const lamp=display['Status green'].material.uniforms.finish
  const needle=display['Gauge needle']
  const dial=kit.group(needle.parent,origin.x+gauge[0],origin.y+gauge[1],0)
  dial.add(needle)
  needle.position.copy(dial.position).negate()
  const bar=kit.plane(root,new MeshBasicMaterial({color:0xbfeaff}),1,h*.22,0,origin.y+z,origin.z-y+.002,0)
  let power=true,level=3,until=0,timer
  function indicate(fraction){
    bar.visible=power && fraction>0
    bar.scale.x=w*.83*fraction
    bar.position.x=origin.x+x-.415*w+bar.scale.x/2
    request()
  }
  function stop(){
    clearTimeout(timer)
    if(until)setDoor(true)
    until=0
    screenFinish.value=power?34:31
    lamp.value=power?36:31
    indicate(0)
  }
  function tick(){
    const remaining=until-performance.now()
    if(remaining<=0)return stop()
    indicate(remaining/(level*2000))
    timer=setTimeout(tick,250)
  }
  function press(id){
    if(id==='power'){power=!power;return stop()}
    if(id==='stop')return stop()
    if(!power || until)return
    if(id==='start'){
      setDoor(false)
      until=performance.now()+level*2000
      return tick()
    }
    if(id==='program')level=level<3?3:level<5?5:1
    else level=Math.max(1,Math.min(5,level+(id==='plus'?1:-1)))
    indicate(level/5)
  }
  function advance(reduced){
    const elapsed=level*2000-(until-performance.now())
    const t=until?reduced?1:Math.max(0,Math.min(1,(elapsed-720)/Math.min(3200,level*1000))):0
    dial.rotation.z=4.18*t*t*(3-2*t)
    if(until && t<1)request()
  }
  function reset(){
    power=true
    level=3
    stop()
  }
  return {advance,press,reset,stop,get running(){return !!until}}
}
