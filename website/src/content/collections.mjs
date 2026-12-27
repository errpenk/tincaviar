import {studio,withoutPhoto} from './catalog.mjs'

export const groups=[
  {slug:'caviar-repacking-tools',name:'Utensili per il riconfezionamento',en:'Opening & Repacking Tools',
    summary:['Chiavi per aprire le lattine, cucchiai','e spatole per riempirle di caviale.'],
    image:'/images/campaign/guide-tools.webp',alt:'Spatola, cucchiaino in madreperla e lattina vuota',
    intro:'Per scegliere la chiave di apertura, confronta il bordo delle Original Tin con quello delle lattine più piccole. Per il cucchiaio e la spatola, considera il diametro dell’imboccatura.',
    items:['caviar-tin-opener','ot-caviar-tin-opener','plastic-repacking-spoon','caviar-spatula']},
  {slug:'caviar-packaging-machines',name:'Macchinari per il confezionamento',en:'Sealing & Repacking Equipment',
    summary:['Esempi di attrezzature su misura','per pesare e confezionare il caviale.'],
    alt:'Bilancia digitale e due lattine dorate per il riconfezionamento',
    intro:'Le immagini e i modelli 3D hanno solo scopo illustrativo. Indicaci i formati e il numero di lattine per lotto. Ti proponiamo una soluzione su misura.',
    inquiry:'machines-accessories',
    items:['vacuum-sealer-for-caviar-tins','caviar-repacking-equipment','digital-scale','tin-tool-sterilizer']},
  {slug:'caviar-packaging-accessories',name:'Coperchi ed etichette',en:'Lids & Labels',
    summary:['Coperchi in alluminio per le lattine','ed etichette per tracciare ogni lotto.'],
    alt:'Rotolo di etichette personalizzate e coperchio con etichetta',
    intro:'Verifica le misure del bordo per scegliere il coperchio ermetico in alluminio. Sull’etichetta, prevedi lo spazio per il marchio e i dati del lotto.',
    items:['aluminium-sealing-lid','caviar-traceability-labels']},
  {slug:'caviar-gift-accessories',name:'Cofanetti e degustazione',en:'Gifting',
    summary:['Cofanetti per presentare il caviale','e cucchiaini in madreperla per servirlo.'],
    alt:'Cucchiaino in madreperla e chiave di apertura dorata',
    intro:'Per abbinare un cucchiaino in madreperla al cofanetto, verifica la lunghezza del manico e lo spazio disponibile nell’inserto.',
    items:['caviar-gift-boxes','mother-of-pearl-spoon']},
  {slug:'cold-chain-packaging',name:'Catena del freddo',en:'Insulated Storage',
    summary:['Esempi di banchi frigo su misura','e contenitori isotermici da trasporto.'],
    alt:'Contenitore isotermico aperto con coperchio, accumulatori di freddo e una lattina',
    intro:'La postazione refrigerata illustrata è solo un esempio. Ti proponiamo un banco su misura per il tuo spazio. Per il trasporto, indicaci il numero di lattine, la durata del viaggio e le esigenze di refrigerazione.',
    inquiry:'machines-accessories',
    items:['insulated-cooler-box','refrigerated-workstation','cooling-packs']}
]
// The drawer and the collection filters share the same names, links and membership.
export const tinGroups=[
  {id:'empty',name:'Lattine vuote',preview:'shell',
    summary:['Lattine in banda stagnata o alluminio','per caviale e altre uova di pesce.'],
    items:['empty-caviar-tins','tinplate-caviar-tins','aluminium-caviar-tins','pre-sterilized-caviar-tins','fish-roe-tins','caviar-tin-125g','caviar-tin-200g']},
  {id:'vacuum',name:'Lattine sottovuoto',preview:'seal',
    summary:['Lattine per il sottovuoto con coperchio','da scegliere in base alla macchina.'],
    items:['vacuum-caviar-tins']},
  {id:'retail',name:'Tradizionali e ad apertura facilitata',preview:'retail',
    summary:['Per servire il caviale a tavola, scegli','il coperchio classico o con linguetta.'],
    items:['easy-open-caviar-tins','traditional-caviar-tins']},
  {id:'ot',name:'Original Tin (OT)',src:studio('ot'),
    summary:['Lattine da 1 kg e 1,7 kg per il caviale','da suddividere in porzioni più piccole.'],
    items:['original-caviar-tins','original-tin-1000g','original-tin-1700g','stapled-caviar-tins']},
  {id:'printed',name:'Personalizzate',preview:'print',
    summary:['Stampa il tuo logo sul coperchio,','sul corpo della lattina o su entrambi.'],
    items:['custom-caviar-tins','printed-caviar-tins']},
  {id:'gift',name:'Cofanetti',preview:'coffret',
    summary:['L’inserto su misura accoglie la lattina,','la chiave e il cucchiaino in madreperla.'],
    items:['caviar-gift-boxes']}
]
export const tinLinks=[
  {id:'all',name:'Tutti',preview:'series',
    summary:['Lattine per la vendita al dettaglio','e cofanetti regalo con il tuo marchio.']},...tinGroups
].map(row=>({...row,href:'/caviar-tins/#'+row.id,src:row.src||'/images/campaign/'+row.preview+'.webp'}))
tinLinks.push(
  {name:'Scegli la confezione',href:'/caviar-tins/#products',src:'/images/tincaviar.webp'},
  {name:'Tabella formati',dialog:'format-chart',href:'/empty-caviar-tins/#dimensions',src:'/products/tc-formati.jpg'}
)
export const tins={name:'Lattine e cofanetti',slug:'caviar-tins',items:['empty-caviar-tins','tinplate-caviar-tins','aluminium-caviar-tins','custom-caviar-tins','caviar-gift-boxes','vacuum-caviar-tins','easy-open-caviar-tins','traditional-caviar-tins','original-caviar-tins','original-tin-1000g','original-tin-1700g','stapled-caviar-tins','printed-caviar-tins','pre-sterilized-caviar-tins','fish-roe-tins','caviar-tin-125g','caviar-tin-200g']}
export const families=[tins,...groups]

export const directories=[
  {slug:'machines-accessories',name:'Macchinari e accessori',en:'Equipment & Accessories',
   summary:['Strumenti per porzionare il caviale,','chiudere le lattine e tenerle al fresco.'],
   alt:'Lattina dorata su pietra scura, coperchio nero e oro con logo TinCaviar e chiave di apertura dorata sulla destra',
   intro:'Dall’apertura delle Original Tin alla chiusura delle lattine per la vendita al dettaglio, scegli gli utensili e i macchinari per ogni fase del lavoro.',inquiry:'machines-accessories',
   // Keep related uses together without a full row of empty photo slots.
   items:[
     'caviar-tin-opener','caviar-spatula','plastic-repacking-spoon','mother-of-pearl-spoon',
     'ot-caviar-tin-opener','caviar-repacking-equipment','aluminium-sealing-lid','vacuum-sealer-for-caviar-tins',
     'digital-scale','caviar-traceability-labels','tin-tool-sterilizer','refrigerated-workstation',
     'insulated-cooler-box','cooling-packs','caviar-gift-boxes'
   ]},...groups
].map(p=>({...p,heading:p.name,description:p.intro,title:p.name+' | TinCaviar',
 image:p.items.every(slug=>withoutPhoto.has(slug))?undefined:p.image||'/images/campaign/'+p.slug+'.webp',
 inquiry:p.inquiry||'caviar-packaging-accessories'}))
export const equipmentLinks=directories.map((d,i)=>({
  name:i?d.name:'Tutti',href:'/'+d.slug+'/',src:d.image,slug:d.slug,items:i?d.items:[]
}))
