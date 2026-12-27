import {getCountries,getCountryCallingCode,parsePhoneNumberFromString} from 'libphonenumber-js/min'

// Neither the site language nor the delivery address determines a buyer's number.
export function parseInternational(value){
  if(typeof value!=='string' || value.length>40)return
  const text=value.trim().replace(/^00/,'+')
  if(!/^\+[\d ().\u00a0\u202f-]+$/.test(text))return
  const number=parsePhoneNumberFromString(text,{extract:false})
  if(number?.isValid())return number
}

export function internationalPhone(value){
  return parseInternational(value)?.formatInternational()||''
}

export function contactPhone(value,country){
  const text=value.trim()
  if(!text)return ''
  return internationalPhone(/^(?:\+|00)/.test(text)?text:'+'+getCountryCallingCode(country)+' '+text)
}

export function callingCountries(){
  const names=typeof Intl.DisplayNames==='function'?new Intl.DisplayNames('it',{type:'region'}):null
  const sort=new Intl.Collator('it')
  return getCountries().map(country=>({
    country,name:names?.of(country)||country,code:'+'+getCountryCallingCode(country)
  })).sort((a,b)=>sort.compare(a.name,b.name))
}
