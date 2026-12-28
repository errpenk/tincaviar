import {newId} from './revision.js'

// Only the current drawer's entries belong to us. Keep the product URL, the
// catalogue's history state and the browser's own scroll restoration intact.
export function quoteHistory(restore,host=window){
  const {history}=host
  let session,desired=0,rewinding=false
  function current(){
    const entry=history.state?.tcQuote
    return session && entry?.session===session?entry.step:0
  }
  function visit(step){
    desired=step
    // history.go is asynchronous. A close followed immediately by a reopen
    // must finish the first rewind before adding the new entry.
    if(rewinding)return
    const depth=current()
    if(depth===step){
      if(!step)session=null
      return
    }
    // If an entry could not be created, never rewind over an unrelated page.
    if(step>depth+1)return
    try{
      if(depth>step){
        rewinding=true
        history.go(step-depth)
        return
      }
      session??=newId()
      history.pushState({...history.state,tcQuote:{session,step}},'')
    }catch{
      // History can be unavailable in embedded or local previews.
      if(!depth)session=null
      rewinding=false
    }
  }
  host.addEventListener('popstate',()=>{
    if(!session)return
    if(rewinding){
      rewinding=false
      visit(desired)
      return
    }
    const step=current()
    if(!step)session=null
    restore(step)
  })
  return visit
}
