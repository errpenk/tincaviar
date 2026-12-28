// Treat a weight as one token: 50 g must not also match 250 g.
export function normalizeSearch(text){
  return text.toLocaleLowerCase('it').normalize('NFD').replace(/\p{M}/gu,'')
    .replace(/(\d),(\d)/g,'$1.$2')
    .replace(/[-,‘’']/g,' ')
    .replace(/(\d+(?:\.\d+)?)\s*(kg|chilogramm[io]|chil[oi]|kil[oi]|gramm[oi]|gr|g)\b\.?/g,
      (_,n,unit)=>(unit.startsWith('g')?n:Math.round(Number(n)*1000))+'g')
    .replace(/\s+/g,' ').trim()
}

export function searchIndex(entries){
  const index=entries.map(({title,keywords,item})=>{
    const name=normalizeSearch(title)
    return {item,name,content:name+' '+normalizeSearch(keywords)}
  })
  return text=>{
    const query=normalizeSearch(text)
    if(!query)return index.map(entry=>entry.item)
    const words=query.split(' ')
    const results=[]
    for(const {name,content,item} of index){
      let score=0
      for(const word of words){
        const weight=/^\d+(?:\.\d+)?g$/.test(word)
        const matches=source=>weight?source.split(/[^\w.]+/).includes(word):source.includes(word)
        if(!matches(content)){score=-1;break}
        if(matches(name))score+=weight?10:1
      }
      if(score>=0)results.push({item,score})
    }
    return results.sort((a,b)=>b.score-a.score).map(row=>row.item)
  }
}
