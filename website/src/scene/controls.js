// Move the live canvas into the top layer; retaining the renderer also keeps
// the uploaded texture, camera pose and current animation intact on phones.
export function fullscreen(view){
  const button=view.querySelector('[data-expand]')
  const dialog=view.parentElement.querySelector('.design-full')
  function label(name){
    button.title=name
    button.setAttribute('aria-label',name)
  }
  // The browser's default WebGL save action can capture an empty buffer.
  view.querySelector('canvas').addEventListener('contextmenu',event=>{
    event.preventDefault()
    view.querySelector('[data-work=export]').click()
  })
  button.onclick=()=>{
    if(dialog.open)return dialog.close()
    dialog.append(view)
    dialog.showModal()
    label('Esci da schermo intero')
    button.focus({preventScroll:true})
  }
  dialog.addEventListener('close',()=>{
    dialog.before(view)
    label('Schermo intero')
    button.focus({preventScroll:true})
  })
}
