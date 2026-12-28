// Keep weights and decimal measurements intact when splitting at punctuation.
export function normalizeSearch(text){
  const words=text.toLocaleLowerCase('it').normalize('NFD').replace(/\p{M}/gu,'')
    .replace(/(\d),(\d)/g,'$1.$2')
    .replace(/[-–—]/g,' ')
    .replace(/\b(\d+(?:\.\d+)?)\s*(kg|chilogramm[io]|chil[oi]|kil[oi]|gramm[oi]|gr|g)\b/g,
      (_,n,unit)=>Number(unit.startsWith('g')?n:n+'e3')+'g')
    .match(/\d+\.\d+g?|[\p{L}\p{N}]+/gu)
  return words?.join(' ')||''
}

function terms(text){
  const words=text.split(' ')
  // A bare "50" can find 50 g, but never 250 g or 500 g.
  return new Set(words.flatMap(word=>/^\d+(?:\.\d+)?g$/.test(word)?[word,word.slice(0,-1)]:[word]))
}

export function searchIndex(entries){
  const index=entries.map(({title,keywords,item})=>{
    const name=normalizeSearch(title)
    return {item,name,titleWords:terms(name),tags:terms(normalizeSearch(keywords))}
  })
  return text=>{
    const query=normalizeSearch(text)
    if(!query)return text.trim()?[]:index.map(entry=>entry.item)
    const words=query.split(' ')
    const results=[]
    for(const {name,titleWords,tags,item} of index){
      let score=0
      for(const word of words){
        if(titleWords.has(word))score+=/^\d+(?:\.\d+)?g?$/.test(word)?10:1
        else if(!tags.has(word)){score=-1;break}
      }
      if(score>=0)results.push({item,score,exact:name===query})
    }
    return results.sort((a,b)=>b.exact-a.exact||b.score-a.score).map(row=>row.item)
  }
}
