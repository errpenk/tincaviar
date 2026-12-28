// The catalogue shortcut and the product page share just the primary stock line.
// Keep it local to this tab, storefront and account, never the submitted list.
const key='tc-stock:'+document.querySelector('link[rel=home]').href+window.tcScope

export function rememberStock(size,cartons){
  if(!cartons.validity.valid)return
  try{sessionStorage.setItem(key,JSON.stringify({size,cartons:cartons.valueAsNumber}))}catch{}
}

export function savedStock(cartons){
  try{
    const choice=JSON.parse(sessionStorage.getItem(key))
    if(choice && Number.isInteger(choice.cartons) && choice.cartons>=1 && choice.cartons<=+cartons.max)return choice
  }catch{}
}
