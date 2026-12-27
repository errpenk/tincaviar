// The editor, reopened projects and the inquiry service share these values.
export const defaults={
  closure:'standard',color:'#245448',colorRef:'',
  method:'print',location:'lid',labelColor:'#202327',borderColor:'#d6b578',textColor:'#222222',
  brand:'',variety:'',caption:'',showWeight:false,
  seal:'none',sealLogo:false,sealColor:'#273f39',sealText:'',bodyText:'',bodyColor:'#222222',
  boxMode:'match',boxOriginal:false,boxColor:'#222222',boxText:'',boxInk:'#d6b578',boxScale:70,
  accessories:'key',insert:'standard',trace:'',other:''
}
export const limits={
  brand:30,variety:32,caption:60,bodyText:56,sealText:32,boxText:48,colorRef:40,trace:140,other:350
}
export const choices={
  closure:{standard:'Tradizionale',vacuum:'Sottovuoto','easy-open':'Apertura facilitata'},
  method:{print:'Stampa diretta',label:'Etichetta adesiva'},
  location:{lid:'Coperchio',body:'Corpo',both:'Coperchio e corpo'},
  seal:{none:'Nessuno',strip:'Fascia continua',tabs:'Due sigilli laterali'},
  boxMode:{match:'Logo della lattina',independent:'Grafica indipendente',plain:'Senza grafica'},
  accessories:{key:'Chiave',spoon:'Cucchiaino',both:'Chiave e cucchiaino',none:'Nessuno'},
  insert:{standard:'Standard',custom:'Su misura'}
}

export function validOption(key,value){
  if(!Object.hasOwn(defaults,key))return false
  if(key==='boxScale')return Number.isInteger(value)&&value>=10&&value<=100
  if(typeof defaults[key]==='boolean')return typeof value==='boolean'
  if(typeof value!=='string')return false
  if(Object.hasOwn(choices,key))return Object.hasOwn(choices[key],value)
  if(Object.hasOwn(limits,key)){
    const invalid=key==='trace'||key==='other'?/[\x00-\x08\x0b\x0c\x0e-\x1f]/:/[\x00-\x1f]/
    return value.length<=limits[key]&&!invalid.test(value)
  }
  return /^#[a-f0-9]{6}$/i.test(value)
}

// Old saved projects have no options. Keep valid values when a field changes.
export function normalizeOptions(value){
  const result={...defaults}
  if(value && typeof value==='object'){
    for(const [key,v] of Object.entries(value))if(validOption(key,v))result[key]=v
  }
  return result
}
