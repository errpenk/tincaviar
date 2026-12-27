import {newBriefs,galleryKeys,briefGallery} from './selection.mjs'
import catalog from './catalog.json' with {type:'json'}

// Enquiry briefs are deliberately separate from orderable stock and Shopify variants.
const existing = [
  {
    slug:'vacuum-caviar-tins',model:'gold',name:'Lattine sottovuoto',
    title:'Lattine sottovuoto per caviale | Chiusura e finiture',
    description:'Scegli le lattine sottovuoto in base al peso netto e al sistema di chiusura. La disponibilità delle finiture oro, argento e nero va confermata per formato.',
    intro:'Verifica che il bordo della lattina e il coperchio siano compatibili con la tua macchina sottovuoto. Le finiture oro, argento e nero sono indicative. Ti confermeremo colori e formati nel preventivo.',
    topic:'Il coperchio è compatibile con la tua macchina?',
    detail:'Due lattine dello stesso formato possono avere bordi diversi. Indicaci il modello della macchina e l’altezza della lattina chiusa. Allega una foto di profilo del bordo e specifica se ti servono campioni per una prova di chiusura.',
    checks:[['Lattina','Peso netto e dimensioni dell’imboccatura'],['Macchina','Modello in uso'],['Finitura','Colori desiderati per lattina e coperchio']],
    choices:['Gold','Silver','Black'],choiceLabel:'Finitura desiderata (indicativa)',
    note:'Vorrei verificare la compatibilità con la mia macchina sottovuoto e la disponibilità della finitura scelta e di campioni per una prova di chiusura.',
    related:['vacuum-sealer-for-caviar-tins','aluminium-sealing-lid','caviar-tin-opener']
  },
  {
    slug:'original-caviar-tins',name:'Original Tin (OT)',
    title:'Original Tin (OT) per caviale | Grandi formati e riconfezionamento',
    description:'Richiedi un preventivo per le Original Tin da caviale. Verifica formato, sistema di chiusura e modalità di apertura in base alla quantità da riconfezionare.',
    intro:'Le Original Tin (OT) contengono il caviale prima del riconfezionamento. Per il preventivo, indica il peso netto di ogni Original Tin e i formati delle lattine più piccole che intendi riempire.',
    topic:'Dalle Original Tin ai formati per la vendita',
    detail:'Calcola quante lattine servono per lotto in base al peso netto di ciascuna porzione. Per scegliere la chiave di apertura, allega una foto del bordo del coperchio e della giunzione. Le Original Tin aggraffate richiedono un preventivo a parte.',
    checks:[['Formato OT','Peso netto per Original Tin'],['Chiusura','Foto del coperchio o modello in uso'],['Riconfezionamento','Formati e quantità di lattine per lotto']],
    note:'Vorrei conferma dei formati disponibili per le Original Tin, del sistema di chiusura e del tipo di coperchio.',
    related:['ot-caviar-tin-opener','caviar-repacking-equipment','stapled-caviar-tins']
  },
  {
    slug:'traditional-caviar-tins',name:'Lattine tradizionali per caviale',
    title:'Lattine tradizionali per caviale | Preventivo sul tuo modello',
    description:'Le lattine tradizionali sono quotate su richiesta. Inviaci foto e misure della confezione in uso per verificare la disponibilità dello stesso modello.',
    intro:'Per le lattine tradizionali prepariamo un preventivo su richiesta. Inviaci le foto della confezione che usi e specifica quali caratteristiche del modello e della finitura vuoi mantenere.',
    topic:'Come identificare il modello in uso',
    detail:'Misura l’altezza totale e il diametro esterno della lattina chiusa e fotografa il bordo di profilo. Se vuoi riutilizzare etichette o cofanetti, indica il diametro dell’etichetta e lo spazio disponibile all’interno del cofanetto.',
    checks:[['Modello','Foto dall’alto e di profilo'],['Misure','Altezza a coperchio chiuso e diametro esterno'],['Ordine','Quantità e destinazione']],
    note:'Vorrei sapere se potete fornire lattine tradizionali con le stesse caratteristiche della confezione che utilizzo.',
    related:['original-caviar-tins','tinplate-caviar-tins','custom-caviar-tins']
  },
  {
    slug:'tinplate-caviar-tins',byFormat:true,name:'Lattine in banda stagnata',preview:'?material=tinplate',
    title:'Lattine per caviale in banda stagnata | Materiali e rivestimenti',
    description:'TinCaviar propone lattine per caviale in banda stagnata e alluminio. Verifica le dimensioni, il rivestimento e la disponibilità di ogni modello in banda stagnata.',
    intro:'La banda stagnata è uno dei materiali utilizzati per le lattine TinCaviar. Indicaci il peso netto e il diametro per verificare quali modelli e rivestimenti sono disponibili.',
    topic:'Una finitura dorata identifica il materiale?',
    detail:'Tra i campioni esaminati nei rapporti di prova figura la banda stagnata con rivestimento dorato. Lattine dall’aspetto simile possono avere metalli e rivestimenti diversi. Verifica la documentazione del corpo e del coperchio per il modello scelto.',
    checks:[['Formato','Peso netto e misure della lattina'],['Materiali','Requisiti per corpo, coperchio e rivestimento interno'],['Finitura','Colore e grafica del marchio']],
    note:'Vorrei conferma della disponibilità del formato in banda stagnata e dettagli sui materiali, i rivestimenti e la documentazione del corpo e del coperchio.',
    related:['aluminium-caviar-tins','printed-caviar-tins','blog/packaging-documents']
  },
  {
    slug:'aluminium-caviar-tins',byFormat:true,name:'Lattine in alluminio',preview:'?material=aluminium',
    title:'Lattine per caviale in alluminio | Formati e chiusure',
    description:'Per conoscere modelli, formati e disponibilità delle lattine in alluminio, indica il peso netto desiderato e i requisiti del corpo e del coperchio.',
    intro:'TinCaviar propone anche lattine per caviale in alluminio. Specifica separatamente i materiali richiesti per il corpo e il coperchio. Verificheremo la disponibilità di ogni modello e formato.',
    topic:'Dalla banda stagnata all’alluminio',
    detail:'Per verificare la compatibilità con i macchinari in uso, indica le misure dell’imboccatura, l’altezza della lattina chiusa e il sistema di chiusura attuale. Puoi chiedere un preventivo anche per il solo coperchio ermetico in alluminio.',
    checks:[['Componenti','Materiali richiesti per corpo e coperchio'],['Chiusura','Misure dell’imboccatura e macchina in uso'],['Finitura','Colore e logo desiderati']],
    note:'Vorrei conoscere i modelli disponibili in alluminio e le specifiche del corpo, del coperchio e del rivestimento.',
    related:['tinplate-caviar-tins','aluminium-sealing-lid','vacuum-caviar-tins']
  },
  {
    slug:'printed-caviar-tins',model:'custom',name:'Lattine con stampa personalizzata',
    title:'Lattine per caviale con il tuo logo | Stampa ed etichette',
    description:'Personalizza le lattine TinCaviar con il tuo logo. Chiedi quali tecniche di stampa, etichette e colori sono disponibili per il formato scelto.',
    intro:'Possiamo personalizzare la lattina con il tuo logo. Indicaci dove vuoi posizionarlo per verificare le tecniche di stampa o di etichettatura e i colori adatti al modello.',
    topic:'Come preparare la grafica',
    detail:'Specifica se il logo va sul coperchio, sul corpo o su entrambi. Allega il file del logo e i riferimenti colore. Se hai più grafiche, indica misure e quantità per ciascuna.',
    checks:[['Grafica','File del logo e riferimenti colore'],['Posizione','Misure del logo sul corpo o sul coperchio'],['Quantità','Numero di lattine per ogni grafica']],
    note:'Vorrei un preventivo per personalizzare la lattina con il mio logo. Quali tecniche di stampa o di etichettatura e quali colori sono disponibili? Qual è l’ordine minimo?',
    related:['custom-caviar-tins','caviar-traceability-labels','blog/private-label-caviar-packaging']
  },
  {
    slug:'caviar-tin-opener',model:'opener',name:'Chiave di apertura per lattine',category:'accessory',
    subtitle:'Per i formati al dettaglio e i cofanetti',
    title:'Chiave di apertura per lattine di caviale e cofanetti',
    description:'Scegli la chiave di apertura per le lattine destinate alla vendita al dettaglio o ai cofanetti. Verifica profilo della punta, dimensioni e quantità.',
    intro:'Per scegliere la chiave adatta, descrivi come si apre la lattina e allega una foto ravvicinata del bordo. Per le Original Tin occorre verificare a parte quale chiave utilizzare.',
    topic:'La chiave nel cofanetto',
    detail:'Indica quante lattine e quante chiavi vuoi inserire in ogni cofanetto. Prevedi spazio sufficiente per afferrare l’impugnatura ed estrarre la chiave. Se hai una lattina campione, verifica che la punta si adatti al bordo del coperchio.',
    checks:[['Punta','Foto del bordo del coperchio'],['Confezione','Chiavi singole o abbinate al cofanetto'],['Quantità','Numero di chiavi per lotto']],
    note:'Vorrei sapere se la chiave di apertura è compatibile con i miei coperchi, se è disponibile e qual è l’ordine minimo.',
    related:['ot-caviar-tin-opener','caviar-gift-boxes','blog/how-to-open-a-caviar-tin']
  }
]
export const briefs=[...existing,...newBriefs].map(p=>({...p,key:galleryKeys[p.slug],...briefGallery(p)}))
export const requests = [
  ...catalog,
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
export const standard = catalog[0]
export const sizes = standard.sizes.map(size=>[size,parseInt(Object.fromEntries(standard.specs)[size],10)])
