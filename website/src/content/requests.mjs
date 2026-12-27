import {featured,briefs} from './catalog.mjs'

// Service and project inquiries are not additional products.
export const requests = [
  ...featured,
  {slug:'special-caviar-tins',name:'Altri formati e colori',category:'requestTin'},
  ...briefs.map(({slug,name,category='requestTin',tailored})=>({slug,name,category,tailored})),
  ...[
    ['caviar-tins-china','Acquisti ed esportazioni dalla Cina'],
    ['wholesale-caviar-tins','Forniture all’ingrosso'],
    ['oem-caviar-tins','OEM e private label'],
    ['machines-accessories','Macchinari e accessori'],
    ['caviar-packaging-accessories','Accessori per il confezionamento'],
    ['repacking-training','Materiale per la formazione sul riconfezionamento'],
    ['testing-documents','Rapporti di prova sugli imballaggi'],
    ['supply-agreement','Contratto di fornitura continuativa']
  ].map(([slug,name])=>({slug,name,category:'project'}))
]

export function productInquiry(item,sampleLabel){
  if(item.tailored)return {label:'Richiedi una soluzione su misura',note:item.note}
  if(item.category==='accessory')return {
    label:'Chiedi informazioni su formati e disponibilità',
    note:'Vorrei conoscere la disponibilità e i formati compatibili e ricevere la documentazione tecnica.'
  }
  return {label:sampleLabel,note:'Potreste fornirmi campioni, disegni quotati e schede dei materiali?'}
}
