// The same identifiers drive the catalogue, quotes, related links and search.
// A study has no price, Shopify variant or stock status.
export const studio = (key,view='') => '/images/studio/'+key+view+'.webp'
// These entries have documented uses, but no approved product photography or stock.
const equipmentRequests = [
  {
    key:'ot-key',slug:'ot-caviar-tin-opener',name:'Chiave di apertura per Original Tin',en:'Original Tin Opening Key',
    subtitle:'Da scegliere in base al bordo del coperchio',
    intro:'La chiave serve ad aprire le Original Tin prima del riconfezionamento. Per scegliere la punta adatta, controlla il profilo del bordo del coperchio e la giunzione.',
    topic:'Original Tin e lattine per la vendita al dettaglio',
    detail:'Anche a parità di peso, per esempio 1 kg, i due tipi di lattina possono avere coperchi diversi. Vuoi usare la chiave del cofanetto? Allega una foto ravvicinata del bordo per verificarne la compatibilità.',
    checks:[['Original Tin','Formato e modello'],['Bordo','Foto di profilo del bordo e della giunzione'],['Quantità','Numero di chiavi']],
    note:'Vorrei verificare che la chiave sia adatta al bordo delle mie Original Tin e conoscere disponibilità e prezzo.',
    related:['original-caviar-tins','caviar-tin-opener','blog/how-to-open-a-caviar-tin']
  },
  {
    key:'sealer',slug:'vacuum-sealer-for-caviar-tins',name:'Macchina sottovuoto per lattine di caviale',en:'Vacuum Sealer for Caviar Tins',
    subtitle:'In base al diametro e al tipo di coperchio',
    intro:'Per la chiusura sottovuoto delle lattine di caviale, indicaci le misure del corpo e del coperchio. Verificheremo quale modello di macchina è adatto e se è disponibile.',
    topic:'Quale macchina è adatta alle tue lattine?',
    detail:'A parità di peso netto, il diametro dell’imboccatura e il profilo del coperchio possono variare. Per ogni formato, indica il diametro, l’altezza della lattina chiusa e il tipo di coperchio. Specifica se ti serve una prova di chiusura.',
    checks:[['Lattina','Diametro esterno del bordo e altezza a coperchio chiuso'],['Coperchio','Profilo del bordo o foto laterale'],['Produzione','Numero di lattine per formato e per lotto']],
    note:'Vorrei un preventivo per una macchina sottovuoto compatibile con le mie lattine e i relativi coperchi. Potete indicarmi le condizioni per una prova di chiusura e i tempi di consegna?',
    related:['vacuum-caviar-tins','aluminium-sealing-lid','caviar-repacking-equipment']
  },
  {
    key:'station',slug:'caviar-repacking-equipment',name:'Attrezzature per il riconfezionamento del caviale',en:'Caviar Repacking Equipment',
    subtitle:'Dalle Original Tin ai formati per la vendita',
    intro:'Per scegliere le attrezzature con cui suddividere il caviale delle Original Tin in porzioni più piccole, indica il peso di ogni lotto e il numero di lattine da riempire.',
    topic:'Quanti formati prepari per ogni lotto?',
    detail:'Se da un unico lotto ricavi confezioni da 30 g, 50 g e 100 g, indica quante lattine riempi per ciascun formato. Se hai già una bilancia o una macchina per la chiusura, indica per quali fasi ti servono altre attrezzature.',
    checks:[['Lotto','Numero e formato delle Original Tin'],['Porzioni','Peso netto e quantità per formato'],['Postazione','Attrezzature già presenti e da aggiungere']],
    note:'Vorrei conoscere le attrezzature disponibili per i formati e i volumi indicati, i componenti inclusi, i prezzi e i tempi di consegna.',
    related:['ot-caviar-tin-opener','digital-scale','blog/repacking-training']
  },
  {
    key:'scale',slug:'digital-scale',name:'Bilancia digitale',en:'Digital Portion Scale',
    subtitle:'Per controllare il peso netto di ogni lattina',
    intro:'Il manuale di riconfezionamento prevede l’uso della bilancia digitale per controllare il peso netto del caviale. Indicaci i formati che confezioni di solito.',
    topic:'Portata e precisione',
    detail:'Specifica il peso della porzione più piccola e di quella più grande. Se pesi il caviale nella lattina, indica anche il peso della lattina vuota e la precisione richiesta.',
    checks:[['Formati','Pesi netti più frequenti'],['Pesatura','Portata e precisione richieste'],['Postazioni','Numero di bilance per postazione']],
    related:['caviar-repacking-equipment','empty-caviar-tins','blog/repacking-training']
  },
  {
    key:'sterilizer',slug:'tin-tool-sterilizer',name:'Sterilizzatore per lattine e utensili',en:'Empty Tin and Utensil Sterilizer',
    subtitle:'Per la sterilizzazione prima del riconfezionamento',
    intro:'Tra le attrezzature elencate nel manuale di riconfezionamento figura lo sterilizzatore per lattine vuote e utensili. Per la richiesta, indica i formati, i materiali e le quantità da trattare per lotto.',
    topic:'Materiali delle lattine e degli utensili',
    detail:'Indica il materiale e il rivestimento delle lattine vuote, oltre al materiale e alle dimensioni degli utensili. Se acquisti lattine già sterilizzate, puoi richiedere la documentazione relativa al modello.',
    checks:[['Lattine','Dimensioni, materiale e rivestimento interno'],['Utensili','Tipo, materiale e dimensioni'],['Lotto','Numero di lattine vuote e utensili']],
    related:['pre-sterilized-caviar-tins','caviar-spatula','blog/repacking-training']
  },
  {
    key:'cold-table',slug:'refrigerated-workstation',name:'Postazione refrigerata',en:'Refrigerated Workstation',
    subtitle:'Per tenere al fresco il caviale durante il lavoro',
    intro:'Il manuale propone una postazione refrigerata o un contenitore isotermico per mantenere il caviale al fresco. Per scegliere, considera lo spazio disponibile e il numero di lattine per lotto.',
    topic:'Quanto spazio serve?',
    detail:'Indica lunghezza, larghezza e altezza dello spazio disponibile. Specifica quante Original Tin e quante lattine piccole devono trovarsi contemporaneamente sul piano di lavoro. Le condizioni di refrigerazione vanno valutate in base alle esigenze della postazione.',
    checks:[['Spazio','Dimensioni disponibili'],['Capacità','Formati e quantità di lattine presenti insieme'],['Refrigerazione','Requisiti della postazione']],
    related:['insulated-cooler-box','caviar-repacking-equipment','blog/repacking-training']
  },
  {
    key:'ice-packs',slug:'cooling-packs',name:'Accumulatori di freddo',en:'Cooling Packs',
    subtitle:'Per il trasporto in contenitori isotermici',
    intro:'Per il trasporto, il manuale di riconfezionamento indica l’uso di accumulatori di freddo nei contenitori isotermici. Indicaci lo spazio interno disponibile e la durata prevista del viaggio.',
    topic:'Come disporre gli accumulatori',
    detail:'Indica quante lattine contiene ogni scatola, come le disponi e quanto spazio rimane libero. Le dimensioni e il numero di accumulatori dipendono dalle condizioni di trasporto.',
    checks:[['Contenitore','Dimensioni interne'],['Carico','Formato e numero di lattine, spazio libero'],['Trasporto','Durata prevista ed esigenze di refrigerazione']],
    related:['insulated-cooler-box','refrigerated-workstation','blog/repacking-training']
  }
]
const additions = [
  ...equipmentRequests.map(p=>({...p,category:'accessory'})),
  {
    key:'pearl-spoon',slug:'mother-of-pearl-spoon',name:'Cucchiaino in madreperla',en:'Mother-of-Pearl Spoon',category:'accessory',
    subtitle:'Per la degustazione o il porzionamento',
    intro:'Il cucchiaino in madreperla si usa per degustare o porzionare il caviale. Se lo vuoi inserire in un cofanetto, indica il numero di cucchiaini per confezione e lo spazio disponibile.',
    topic:'Lunghezza e larghezza del cucchiaino',detail:'Specifica le misure che ti servono per la degustazione individuale o per il porzionamento. Per un cofanetto con lattina, indica anche le misure interne della scatola e il diametro della lattina.',
    checks:[['Uso','Degustazione, regalo o porzionamento'],['Misure','Lunghezza del cucchiaino e larghezza della coppa'],['Quantità','Numero di pezzi singoli o per cofanetto']],
    related:['caviar-gift-boxes','caviar-tin-opener','plastic-repacking-spoon']
  },
  {
    key:'spoon',slug:'plastic-repacking-spoon',name:'Cucchiaio in plastica per il porzionamento',en:'Plastic Repacking Spoon',category:'accessory',
    subtitle:'Per prelevare il caviale dalle Original Tin',
    intro:'Il cucchiaio in plastica serve a trasferire il caviale dalle Original Tin alle lattine più piccole. Il manuale di riconfezionamento richiede utensili sterili non metallici. Prima dell’acquisto, verifica se il cucchiaio viene fornito sterile.',
    topic:'Dimensioni della coppa e del manico',detail:'Indica il diametro interno della lattina più piccola e la profondità delle Original Tin, così da verificare che il cucchiaio passi dall’imboccatura e si possa impugnare comodamente.',
    checks:[['Coppa','Quantità da prelevare e diametro interno della lattina'],['Manico','Profondità delle Original Tin'],['Materiale','Uso previsto e documentazione richiesta']],
    related:['caviar-spatula','mother-of-pearl-spoon','original-caviar-tins']
  },
  {
    key:'spatula',slug:'caviar-spatula',name:'Spatola per caviale',en:'Caviar Spatula',category:'accessory',
    subtitle:'Per livellare il caviale nella lattina',
    intro:'La spatola permette di livellare delicatamente la superficie del caviale dopo il riempimento. Il manuale richiede utensili sterili non metallici. Verifica il materiale della lama e se la spatola viene fornita sterile.',
    topic:'Forma della lama',detail:'Se usi più formati, indica le misure dell’imboccatura di ciascuna lattina. Puoi allegare una foto della spatola che utilizzi, specificando la larghezza della lama e il profilo del bordo desiderati.',
    checks:[['Lattina','Diametro interno minimo e profondità'],['Lama','Larghezza e profilo del bordo'],['Fornitura','Materiale richiesto e quantità']],
    related:['plastic-repacking-spoon','empty-caviar-tins','insulated-cooler-box']
  },
  {
    key:'aluminium-lid',slug:'aluminium-sealing-lid',name:'Coperchio ermetico in alluminio',en:'Aluminium Sealing Lid',category:'accessory',
    subtitle:'Da abbinare al diametro della lattina',
    intro:'Per abbinare un coperchio ermetico in alluminio alla tua lattina, inviaci una foto del bordo e una dell’interno del coperchio. La possibilità di ordinare i soli coperchi dipende dal modello.',
    topic:'Misure del bordo e del coperchio',detail:'Indica il diametro e la profondità del coperchio e le dimensioni dell’imboccatura. Verifica ogni modello, anche a parità di peso netto. Per accertare la tenuta ermetica occorre una prova con la lattina e il coperchio scelti.',
    checks:[['Misure','Diametro e profondità del coperchio, diametro esterno del bordo'],['Materiali','Metallo della lattina e rivestimento interno del coperchio'],['Prova','Modello di lattina e sistema di chiusura in uso']],
    related:['aluminium-caviar-tins','vacuum-caviar-tins','tinplate-caviar-tins']
  },
  {
    key:'labels',slug:'caviar-traceability-labels',name:'Etichette per la tracciabilità dei lotti',en:'Traceability Labels',category:'accessory',
    subtitle:'Con spazio per il lotto e la data di riconfezionamento',
    intro:'Definisci la posizione del logo, del lotto e della data di riconfezionamento. Puoi chiedere un preventivo per l’impaginazione e la produzione delle etichette in base al formato.',
    topic:'Quali dati cambiano per ogni lotto?',detail:'Indica dove applicherai l’etichetta e quanto spazio hai a disposizione. Distingui la grafica fissa del marchio dai dati da aggiornare a ogni lotto. Se è prevista una dicitura CITES, specifica il testo e l’area da riservarle.',
    checks:[['Layout','Posizione e dimensioni disponibili'],['Grafica','Logo e campi variabili del lotto'],['Quantità','Pezzi per grafica e modalità di applicazione']],
    related:['blog/caviar-labelling','printed-caviar-tins','custom-caviar-tins']
  },
  {
    key:'cooler',slug:'insulated-cooler-box',name:'Contenitore isotermico',en:'Insulated Cooler Box',category:'accessory',
    subtitle:'Per la postazione di lavoro e il trasporto',
    intro:'Il contenitore isotermico permette di tenere al fresco per breve tempo il caviale accanto alla postazione di lavoro. Per il trasporto si può abbinare agli accumulatori di freddo. Per il preventivo, indica quante lattine vuoi sistemare, le loro dimensioni e l’uso previsto.',
    topic:'Quanto spazio occupa un lotto?',detail:'Indica il numero, il diametro e l’altezza delle lattine di uno stesso lotto e lo spazio disponibile accanto alla postazione. La capacità di mantenere la temperatura va verificata nelle condizioni di lavoro effettive.',
    checks:[['Lotto','Numero, diametro e altezza delle lattine'],['Spazio','Lunghezza, larghezza e altezza disponibili'],['Uso','Esigenze di refrigerazione durante il lavoro']],
    related:['cooling-packs','refrigerated-workstation','blog/repacking-training']
  },
  {
    key:'easy-open',slug:'easy-open-caviar-tins',name:'Lattine per caviale ad apertura facilitata',en:'Easy Open Caviar Tin',
    intro:'Un modello pensato per la vendita al dettaglio e il servizio a tavola. La linguetta è indicativa. Il tipo di coperchio e il sistema di apertura vanno confermati per ogni formato.',
    topic:'Dove si apre la lattina?',detail:'Indica se vuoi aprire la lattina a mano e dove intendi applicare l’etichetta del marchio. Verifica che l’etichetta non copra il punto di apertura.',
    checks:[['Formato','Peso netto e diametro della lattina'],['Coperchio','Sistema di apertura desiderato'],['Etichetta','Dimensioni e posizione']],
    related:['vacuum-caviar-tins','caviar-tin-opener','blog/how-to-open-a-caviar-tin']
  },
  {
    key:'sterile',slug:'pre-sterilized-caviar-tins',name:'Lattine presterilizzate',en:'Pre-sterilized Tins',
    intro:'La documentazione TinCaviar sul confezionamento cita le Original Tin presterilizzate. Indica il peso netto, la quantità e l’uso previsto per verificare il modello e il lotto di riferimento.',
    topic:'Quali modelli sono presterilizzati?',detail:'Chiedi se il modello che ti interessa è previsto in versione presterilizzata e quali documenti lo accompagnano. Formati, lotti e modalità di consegna sono da confermare.',
    checks:[['Prodotto','Modello e peso netto'],['Ordine','Numero di lattine e destinazione'],['Documenti','Scheda del modello richiesto']],
    related:['original-caviar-tins','blog/packaging-documents','tin-tool-sterilizer']
  },
  {
    key:'stapled',slug:'stapled-caviar-tins',name:'Original Tin aggraffate',en:'Stapled Original Tin',
    intro:'Per le Original Tin aggraffate prepariamo un preventivo su richiesta. Inviaci le foto della giunzione e del bordo del coperchio per verificare la disponibilità del tipo di aggraffatura che cerchi.',
    topic:'Posizione dell’aggraffatura',detail:'Segna la posizione dell’aggraffatura su una foto o un disegno e indica il diametro esterno della lattina chiusa e il peso netto. Se hai un campione, allega anche una foto ravvicinata del bordo del coperchio.',
    checks:[['Giunzione','Posizione e foto dell’aggraffatura'],['Formato','Peso netto e diametro esterno a coperchio chiuso'],['Apertura','Sistema di apertura in uso']],
    related:['original-caviar-tins','traditional-caviar-tins','blog/how-to-open-a-caviar-tin']
  },
  {
    key:'roe',slug:'fish-roe-tins',name:'Lattine per altre uova di pesce',en:'Fish Roe Packaging',
    subtitle:'In base alla specie e al peso netto',
    intro:'Indicaci il tipo di uova di pesce, il peso della porzione destinata alla vendita e le esigenze di conservazione per valutare la lattina e il coperchio adatti.',
    topic:'Una confezione adatta al prodotto',detail:'Specifica il tipo di uova, le condizioni di confezionamento e il mercato di vendita per verificare la documentazione dei materiali e lo spazio per le etichette. L’idoneità della lattina va valutata per ciascun prodotto.',
    checks:[['Prodotto','Tipo di uova e condizioni di confezionamento'],['Formato','Peso netto e diametro della lattina'],['Uso','Vendita al dettaglio, ristorazione o confezioni regalo']],
    related:['tinplate-caviar-tins','aluminium-caviar-tins','caviar-traceability-labels']
  },
  ...[['125g','125 g','87,7 × 26,0',300],['200g','200 g','102,4 × 37,2',140]].map(([key,size,measure,count])=>({
    key,slug:'caviar-tin-'+key,name:'Lattina vuota da '+size,en:'Prestige Line',
    intro:'Formato speciale della linea Prestige. Il catalogo riporta le dimensioni indicative di '+measure+' mm (diametro × altezza), con '+count+' pezzi per cartone. Ti confermeremo la quantità per cartone nel preventivo.',
    topic:'Verifica delle dimensioni',detail:'Per il formato da '+size+', indicaci le misure delle etichette e dei cofanetti che utilizzi. '+(key==='200g'?'Il catalogo riporta le stesse dimensioni per i formati da 200 g e 250 g. Verifica prima il disegno tecnico.':'Per riutilizzare la confezione attuale, indica anche il diametro esterno del bordo e l’altezza della lattina chiusa.'),
    checks:[['Misure indicative',measure+' mm'],['Dati del catalogo',count+' pezzi per cartone, da confermare'],['Ordine','Su preventivo']],
    related:['empty-caviar-tins',key==='125g'?'caviar-tin-200g':'caviar-tin-125g','custom-caviar-tins']
  })),
  ...[['ot-1000','1 kg'],['ot-1700','1,7 kg']].map(([key,size])=>({
    key,slug:'original-tin-'+key.slice(3)+'g',name:'Original Tin da '+size,en:'Original Tin',
    intro:'Se usi le Original Tin da '+size+' per il caviale da riconfezionare, indicaci il tipo di coperchio. Verificheremo se è compatibile con il corpo della lattina.',
    topic:'Quante porzioni puoi ricavare?',detail:(key==='ot-1000'?'Da un’Original Tin da 1 kg puoi ricavare 20 porzioni da 50 g':'Da un’Original Tin da 1,7 kg puoi ricavare 17 porzioni da 100 g')+', senza considerare eventuali perdite. Verifica separatamente le chiusure delle Original Tin e delle lattine per la vendita al dettaglio, anche a parità di peso.',
    checks:[['Formato','Original Tin da '+size],['Chiusura','Profilo del bordo della lattina e del coperchio'],['Riconfezionamento','Peso netto per porzione']],
    related:['original-caviar-tins','ot-caviar-tin-opener','caviar-repacking-equipment']
  }))
]
export const newBriefs=additions.map(p=>({
  ...p,title:p.name+' | '+p.topic,description:p.intro,
  note:p.note||'Vorrei un preventivo per «'+p.name+'» con disponibilità, specifiche, ordine minimo e tempi di consegna.'
}))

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
export const families=[
  {name:'Lattine e cofanetti',slug:'caviar-tins',items:['empty-caviar-tins','tinplate-caviar-tins','aluminium-caviar-tins','custom-caviar-tins','caviar-gift-boxes','vacuum-caviar-tins','easy-open-caviar-tins','traditional-caviar-tins','original-caviar-tins','original-tin-1000g','original-tin-1700g','stapled-caviar-tins','printed-caviar-tins','pre-sterilized-caviar-tins','fish-roe-tins','caviar-tin-125g','caviar-tin-200g']},
  ...groups
]
export const galleryKeys={
  'empty-caviar-tins':'empty','custom-caviar-tins':'custom','caviar-gift-boxes':'gift',
  'original-caviar-tins':'ot','traditional-caviar-tins':'traditional','tinplate-caviar-tins':'tinplate',
  'aluminium-caviar-tins':'aluminium','vacuum-caviar-tins':'vacuum','printed-caviar-tins':'printed',
  'caviar-tin-opener':'opener',
  ...Object.fromEntries(additions.map(p=>[p.slug,p.key]))
}
// Keep these requests image-free across the catalogue, search and SEO.
export const withoutPhoto=new Set(['fish-roe-tins','insulated-cooler-box',...equipmentRequests.map(p=>p.slug)])
export const studioKeys=new Set(Object.entries(galleryKeys).filter(([slug])=>!withoutPhoto.has(slug)).map(([,key])=>key))
export function galleryTile(slug){
  const key=galleryKeys[slug]
  return studioKeys.has(key)?studio(key,'-tile'):undefined
}
export function productPhotos(slug){
  const key=galleryKeys[slug]
  return studioKeys.has(key)?[studio(key),studio(key,'-detail')]:[]
}
export function briefGallery(p){
  const images=productPhotos(p.slug)
  if(!images.length)return {images}
  return {images,image:images[0],alt:p.name+' · Rendering 3D',caption:'Rendering 3D',concept:true}
}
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
