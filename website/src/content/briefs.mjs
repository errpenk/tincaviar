import {specialFormats} from './formats.mjs'

// These products are quoted individually. They never inherit stock prices or store IDs.
const detailedBriefs = [
  {
    slug:'vacuum-caviar-tins',key:'vacuum',model:'gold',name:'Lattine sottovuoto',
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
    slug:'original-caviar-tins',key:'ot',name:'Original Tin (OT)',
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
    slug:'traditional-caviar-tins',key:'traditional',name:'Lattine tradizionali per caviale',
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
    slug:'tinplate-caviar-tins',key:'tinplate',byFormat:true,name:'Lattine in banda stagnata',preview:'?material=tinplate',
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
    slug:'aluminium-caviar-tins',key:'aluminium',byFormat:true,name:'Lattine in alluminio',preview:'?material=aluminium',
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
    slug:'printed-caviar-tins',key:'printed',model:'custom',name:'Lattine con stampa personalizzata',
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
    slug:'caviar-tin-opener',key:'opener',model:'opener',name:'Chiave di apertura per lattine',category:'accessory',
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
const productBriefs = [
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
  ...specialFormats.map(({id:key,size,diameterMm,heightMm,referenceUnitsPerCarton:count})=>{
    const measure=(diameterMm.toFixed(1)+' × '+heightMm.toFixed(1)).replaceAll('.',',')
    return {
      key,slug:'caviar-tin-'+key,name:'Lattina vuota da '+size,en:'Prestige Line',
      format:{size,diameterMm,heightMm,referenceUnitsPerCarton:count},
      intro:'Formato speciale della linea Prestige. Il catalogo riporta le dimensioni indicative di '+measure+' mm (diametro × altezza), con '+count+' pezzi per cartone. Ti confermeremo la quantità per cartone nel preventivo.',
      topic:'Verifica delle dimensioni',detail:'Per il formato da '+size+', indicaci le misure delle etichette e dei cofanetti che utilizzi. '+(key==='200g'?'Il catalogo riporta le stesse dimensioni per i formati da 200 g e 250 g. Verifica prima il disegno tecnico.':'Per riutilizzare la confezione attuale, indica anche il diametro esterno del bordo e l’altezza della lattina chiusa.'),
      checks:[['Misure indicative',measure+' mm'],['Dati del catalogo',count+' pezzi per cartone, da confermare'],['Ordine','Su preventivo']],
      related:['empty-caviar-tins',key==='125g'?'caviar-tin-200g':'caviar-tin-125g','custom-caviar-tins']
    }
  }),
  ...[['ot-1000','1 kg'],['ot-1700','1,7 kg']].map(([key,size])=>({
    key,series:'original-caviar-tins',format:{size},slug:'original-tin-'+key.slice(3)+'g',name:'Original Tin da '+size,en:'Original Tin',
    intro:'Se usi le Original Tin da '+size+' per il caviale da riconfezionare, indicaci il tipo di coperchio. Verificheremo se è compatibile con il corpo della lattina.',
    topic:'Quante porzioni puoi ricavare?',detail:(key==='ot-1000'?'Da un’Original Tin da 1 kg puoi ricavare 20 porzioni da 50 g':'Da un’Original Tin da 1,7 kg puoi ricavare 17 porzioni da 100 g')+', senza considerare eventuali perdite. Verifica separatamente le chiusure delle Original Tin e delle lattine per la vendita al dettaglio, anche a parità di peso.',
    checks:[['Formato','Original Tin da '+size],['Chiusura','Profilo del bordo della lattina e del coperchio'],['Riconfezionamento','Peso netto per porzione']],
    related:['original-caviar-tins','ot-caviar-tin-opener','caviar-repacking-equipment']
  }))
]
export const studies=[...detailedBriefs,...productBriefs.map(p=>({
  ...p,title:p.name+' | '+p.topic,description:p.intro,
  note:p.note||'Vorrei un preventivo per «'+p.name+'» con disponibilità, specifiche, ordine minimo e tempi di consegna.'
}))]

// Keep these requests image-free across the catalogue, search and SEO.
export const withoutPhoto=new Set(['fish-roe-tins','insulated-cooler-box',...equipmentRequests.map(p=>p.slug)])
