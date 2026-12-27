import {studio,withoutPhoto} from './catalog.mjs'

export const groups=[
  {slug:'caviar-repacking-tools',name:'Utensili per il riconfezionamento',en:'Opening & Repacking Tools',
    image:'/images/campaign/guide-tools.webp',alt:'Spatola, cucchiaino in madreperla e lattina vuota',
    intro:'Scegli una chiave di apertura per le Original Tin e una per i formati più piccoli. Per il cucchiaio e la spatola, considera il diametro dell’imboccatura.',
    items:['caviar-tin-opener','ot-caviar-tin-opener','plastic-repacking-spoon','caviar-spatula']},
  {slug:'caviar-packaging-machines',name:'Macchinari per il confezionamento',en:'Sealing & Repacking Equipment',
    intro:'Indicaci i formati e il numero di lattine per lotto. Per ogni macchina destinata alla chiusura, al porzionamento, alla pesatura o alla sterilizzazione verificheremo modello, compatibilità e disponibilità.',
    inquiry:'machines-accessories',
    items:['vacuum-sealer-for-caviar-tins','caviar-repacking-equipment','digital-scale','tin-tool-sterilizer']},
  {slug:'caviar-packaging-accessories',name:'Coperchi ed etichette',en:'Lids & Labels',
    alt:'Rotolo di etichette personalizzate e coperchio con etichetta',
    intro:'Verifica le misure del bordo per scegliere il coperchio ermetico in alluminio. Sull’etichetta, prevedi lo spazio per il marchio e i dati del lotto.',
    items:['aluminium-sealing-lid','caviar-traceability-labels']},
  {slug:'caviar-gift-accessories',name:'Cofanetti e degustazione',en:'Gifting',
    alt:'Cucchiaino in madreperla e chiave di apertura dorata',
    intro:'Scegli il cofanetto in base al formato della lattina. Puoi abbinarlo a un cucchiaino in madreperla per la degustazione o per una confezione regalo.',
    items:['caviar-gift-boxes','mother-of-pearl-spoon']},
  {slug:'cold-chain-packaging',name:'Catena del freddo',en:'Insulated Storage',
    intro:'Durante il riconfezionamento puoi usare un contenitore isotermico o una postazione refrigerata. Per il trasporto, scegli gli accumulatori di freddo in base allo spazio libero nel contenitore.',
    inquiry:'insulated-cooler-box',
    items:['insulated-cooler-box','refrigerated-workstation','cooling-packs']}
]
// The drawer and the collection filters share the same names, links and membership.
export const tinGroups=[
  {id:'empty',name:'Lattine vuote',preview:'shell',items:['empty-caviar-tins','tinplate-caviar-tins','aluminium-caviar-tins','pre-sterilized-caviar-tins','fish-roe-tins','caviar-tin-125g','caviar-tin-200g']},
  {id:'vacuum',name:'Lattine sottovuoto',preview:'seal',items:['vacuum-caviar-tins']},
  {id:'retail',name:'Tradizionali e ad apertura facilitata',preview:'retail',items:['easy-open-caviar-tins','traditional-caviar-tins']},
  {id:'ot',name:'Original Tin (OT)',src:studio('ot'),items:['original-caviar-tins','original-tin-1000g','original-tin-1700g','stapled-caviar-tins']},
  {id:'printed',name:'Personalizzate',preview:'print',items:['custom-caviar-tins','printed-caviar-tins']},
  {id:'gift',name:'Cofanetti',preview:'coffret',items:['caviar-gift-boxes']}
]
export const tinLinks=[
  {id:'all',name:'Tutti',preview:'series'},...tinGroups
].map(row=>({...row,href:'/caviar-tins/#'+row.id,src:row.src||'/images/campaign/'+row.preview+'.webp'}))
tinLinks.push(
  {name:'Configuratore 3D',href:'/caviar-tins/#products',src:'/images/tincaviar.webp'},
  {name:'Tabella formati',dialog:'format-chart',href:'/empty-caviar-tins/#dimensions',src:'/products/tc-formati.jpg'}
)
export const tins={name:'Lattine e cofanetti',slug:'caviar-tins',items:['empty-caviar-tins','tinplate-caviar-tins','aluminium-caviar-tins','custom-caviar-tins','caviar-gift-boxes','vacuum-caviar-tins','easy-open-caviar-tins','traditional-caviar-tins','original-caviar-tins','original-tin-1000g','original-tin-1700g','stapled-caviar-tins','printed-caviar-tins','pre-sterilized-caviar-tins','fish-roe-tins','caviar-tin-125g','caviar-tin-200g']}
export const families=[tins,...groups]

export const directories=[
  {slug:'machines-accessories',name:'Macchinari e accessori',en:'Equipment & Accessories',
   alt:'Lattina dorata su pietra scura, coperchio nero e oro con logo TinCaviar e chiave di apertura dorata sulla destra',
   intro:'Dall’apertura delle Original Tin alla chiusura delle lattine per la vendita al dettaglio, scegli gli utensili e i macchinari per ogni fase del lavoro.',inquiry:'machines-accessories',
   // Keep related uses together without a full row of empty photo slots.
   items:[
     'caviar-tin-opener','ot-caviar-tin-opener','caviar-spatula',
     'vacuum-sealer-for-caviar-tins','aluminium-sealing-lid','caviar-repacking-equipment',
     'plastic-repacking-spoon','digital-scale','caviar-traceability-labels',
     'tin-tool-sterilizer','mother-of-pearl-spoon','insulated-cooler-box',
     'refrigerated-workstation','caviar-gift-boxes','cooling-packs'
   ]},...groups
].map(p=>({...p,heading:p.name,description:p.intro,title:p.name+' | TinCaviar',
 image:p.items.every(slug=>withoutPhoto.has(slug))?undefined:p.image||'/images/campaign/'+p.slug+'.webp',
 inquiry:p.inquiry||'caviar-packaging-accessories'}))
export const equipmentLinks=directories.map((d,i)=>({
  name:i?d.name:'Tutti',href:'/'+d.slug+'/',src:d.image,slug:d.slug,items:i?d.items:[]
}))
