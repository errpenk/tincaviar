import {featured,briefs} from './catalog.mjs'

// Service and project inquiries are not additional products.
export const requests = [
  ...featured,
  {slug:'special-caviar-tins',name:'Altri formati e colori',category:'requestTin'},
  ...briefs.map(({slug,name,category='requestTin'})=>({slug,name,category})),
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

export function productInquiry(item){
  return item.category==='accessory'
    ?'Vorrei conoscere la disponibilità e i formati compatibili e ricevere la documentazione tecnica.'
    :'Potreste fornirmi campioni, disegni quotati e schede dei materiali?'
}
