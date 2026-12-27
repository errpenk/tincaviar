import {specialFormats} from './formats.mjs'

// These products are quoted individually. They never inherit stock prices or store IDs.
const detailedBriefs = [
  {
    slug:'vacuum-caviar-tins',key:'vacuum',model:'gold',name:'Lattine sottovuoto',
    viewerIntro:'Queste lattine servono a confezionare il caviale sottovuoto.',
    title:'Lattine sottovuoto per caviale | Chiusura e finiture',
    description:'Scegli le lattine sottovuoto in base al peso netto e al sistema di chiusura. La disponibilità delle finiture oro, argento e nero va confermata per formato.',
    intro:'Verifica che il bordo della lattina e il coperchio siano compatibili con la tua macchina sottovuoto. Le finiture oro, argento e nero sono indicative. Ti confermeremo colori e formati nel preventivo.',
    topic:'Il coperchio è compatibile con la tua macchina?',
    detail:'Due lattine dello stesso formato possono avere bordi diversi. Indicaci il modello della macchina e l’altezza della lattina chiusa. Allega una foto di profilo del bordo e specifica se ti servono campioni per una prova di chiusura.',
    checks:[['Lattina','Peso netto e dimensioni dell’imboccatura'],['Macchina','Modello in uso'],['Finitura','Colori desiderati per lattina e coperchio']],
    choices:['Gold','Silver','Black'],choiceLabel:'Finitura desiderata (indicativa)',
    note:'Vorrei verificare la compatibilità con la mia macchina sottovuoto e la disponibilità della finitura scelta e di campioni per una prova di chiusura.',
    related:['vacuum-sealer-for-caviar-tins','aluminium-sealing-lid','caviar-tin-opener','custom-caviar-tins','caviar-traceability-labels']
  },
  {
    slug:'original-caviar-tins',key:'ot',name:'Original Tin (OT)',
    viewerIntro:'Le Original Tin contengono il caviale da suddividere in porzioni più piccole.',
    title:'Original Tin (OT) per caviale | Grandi formati e riconfezionamento',
    description:'Richiedi un preventivo per le Original Tin da caviale. Verifica formato, sistema di chiusura e modalità di apertura in base alla quantità da riconfezionare.',
    intro:'Le Original Tin (OT) sono le confezioni di partenza per il riconfezionamento del caviale. Per il preventivo, indica peso netto, tipo di chiusura e quantità per formato.',
    topic:'Dalle Original Tin ai formati per la vendita',
    detail:'Calcola quante lattine servono per lotto in base al peso netto di ciascuna porzione. Per scegliere la chiave di apertura, allega una foto del bordo del coperchio e della giunzione. Per le Original Tin aggraffate specifica anche il tipo di giunzione.',
    checks:[['Formato OT','Peso netto per Original Tin'],['Chiusura','Foto del coperchio o modello in uso'],['Riconfezionamento','Formati e quantità di lattine per lotto']],
    note:'Vorrei conferma dei formati disponibili per le Original Tin, del sistema di chiusura e del tipo di coperchio.',
    related:['ot-caviar-tin-opener','original-tin-1000g','original-tin-1700g','caviar-repacking-equipment','stapled-caviar-tins']
  },
  {
    slug:'traditional-caviar-tins',key:'traditional',name:'Lattine tradizionali per caviale',
    viewerIntro:'Le lattine tradizionali presentano il caviale nella sua confezione classica.',
    title:'Lattine tradizionali per caviale | Preventivo sul tuo modello',
    description:'Le lattine tradizionali sono quotate su richiesta. Inviaci foto e misure della confezione in uso per verificare la disponibilità dello stesso modello.',
    intro:'Per le lattine tradizionali prepariamo un preventivo su richiesta. Inviaci le foto della confezione che usi e specifica quali caratteristiche del modello e della finitura vuoi mantenere.',
    topic:'Come identificare il modello in uso',
    detail:'Misura l’altezza totale e il diametro esterno della lattina chiusa e fotografa il bordo di profilo. Se vuoi riutilizzare etichette o cofanetti, indica il diametro dell’etichetta e lo spazio disponibile all’interno del cofanetto.',
    checks:[['Modello','Foto dall’alto e di profilo'],['Misure','Altezza a coperchio chiuso e diametro esterno'],['Ordine','Quantità e destinazione']],
    note:'Vorrei sapere se potete fornire lattine tradizionali con le stesse caratteristiche della confezione che utilizzo.',
    related:['original-caviar-tins','tinplate-caviar-tins','custom-caviar-tins','caviar-tin-opener','caviar-gift-boxes']
  },
  {
    slug:'tinplate-caviar-tins',key:'tinplate',byFormat:true,name:'Lattine in banda stagnata',preview:'?material=tinplate',
    viewerIntro:'Le lattine in banda stagnata servono a confezionare il caviale in diversi formati.',
    title:'Lattine per caviale in banda stagnata | Materiali e rivestimenti',
    description:'TinCaviar propone lattine per caviale in banda stagnata e alluminio. Verifica le dimensioni, il rivestimento e la disponibilità di ogni modello in banda stagnata.',
    intro:'La banda stagnata è uno dei materiali utilizzati per le lattine TinCaviar. Indicaci il peso netto e il diametro per verificare quali modelli e rivestimenti sono disponibili.',
    topic:'Una finitura dorata identifica il materiale?',
    detail:'Tra i campioni esaminati nei rapporti di prova figura la banda stagnata con rivestimento dorato. Lattine dall’aspetto simile possono avere metalli e rivestimenti diversi. Verifica la documentazione del corpo e del coperchio per il modello scelto.',
    checks:[['Formato','Peso netto e misure della lattina'],['Materiali','Requisiti per corpo, coperchio e rivestimento interno'],['Finitura','Colore e grafica del marchio']],
    note:'Vorrei conferma della disponibilità del formato in banda stagnata e dettagli sui materiali, i rivestimenti e la documentazione del corpo e del coperchio.',
    related:['aluminium-caviar-tins','printed-caviar-tins','custom-caviar-tins','caviar-tin-opener','caviar-traceability-labels','blog/packaging-documents']
  },
  {
    slug:'aluminium-caviar-tins',key:'aluminium',byFormat:true,name:'Lattine in alluminio',preview:'?material=aluminium',
    viewerIntro:'Le lattine in alluminio contengono le singole porzioni di caviale per la vendita.',
    title:'Lattine per caviale in alluminio | Formati e chiusure',
    description:'Per conoscere modelli, formati e disponibilità delle lattine in alluminio, indica il peso netto desiderato e i requisiti del corpo e del coperchio.',
    intro:'TinCaviar propone anche lattine per caviale in alluminio. Specifica separatamente i materiali richiesti per il corpo e il coperchio. Verificheremo la disponibilità di ogni modello e formato.',
    topic:'Corpo e coperchio in alluminio',
    detail:'Per verificare la compatibilità con i macchinari in uso, indica le misure dell’imboccatura, l’altezza della lattina chiusa e il sistema di chiusura attuale. Puoi chiedere un preventivo anche per il solo coperchio ermetico in alluminio.',
    checks:[['Componenti','Materiali richiesti per corpo e coperchio'],['Chiusura','Misure dell’imboccatura e macchina in uso'],['Finitura','Colore e logo desiderati']],
    note:'Vorrei conoscere i modelli disponibili in alluminio e le specifiche del corpo, del coperchio e del rivestimento.',
    related:['tinplate-caviar-tins','aluminium-sealing-lid','vacuum-caviar-tins','custom-caviar-tins','caviar-traceability-labels']
  },
  {
    slug:'printed-caviar-tins',key:'printed',model:'custom',name:'Lattine con stampa personalizzata',
    viewerIntro:'La stampa personalizzata riproduce il tuo logo sul coperchio o sul corpo della lattina.',
    title:'Lattine per caviale con il tuo logo | Stampa ed etichette',
    description:'Personalizza le lattine TinCaviar con il tuo logo. Chiedi quali tecniche di stampa, etichette e colori sono disponibili per il formato scelto.',
    intro:'Scegli dove posizionare il marchio. Per ogni formato verifichiamo l’area di stampa sul coperchio o sul corpo della lattina e le finiture disponibili.',
    topic:'Come preparare la grafica',
    detail:'Specifica se il logo va sul coperchio, sul corpo o su entrambi. Allega il file del logo e i riferimenti colore. Se hai più grafiche, indica misure e quantità per ciascuna.',
    checks:[['Grafica','File del logo e riferimenti colore'],['Posizione','Misure del logo sul corpo o sul coperchio'],['Quantità','Numero di lattine per ogni grafica']],
    note:'Vorrei un preventivo per personalizzare la lattina con il mio logo. Quali tecniche di stampa o di etichettatura e quali colori sono disponibili? Qual è l’ordine minimo?',
    related:['custom-caviar-tins','caviar-traceability-labels','caviar-gift-boxes','empty-caviar-tins','caviar-tin-opener','blog/private-label-caviar-packaging']
  },
  {
    slug:'caviar-tin-opener',key:'opener',name:'Chiave di apertura per lattine',category:'accessory',
    viewerIntro:'La chiave fa leva sul bordo per sollevare il coperchio della lattina.',
    subtitle:'Per i formati al dettaglio e i cofanetti',
    title:'Chiave di apertura per lattine di caviale e cofanetti',
    description:'Scegli la chiave di apertura per le lattine destinate alla vendita al dettaglio o ai cofanetti. Verifica profilo della punta, dimensioni e quantità.',
    intro:'Per scegliere la chiave adatta, descrivi come si apre la lattina e allega una foto ravvicinata del bordo. Per le Original Tin occorre verificare a parte quale chiave utilizzare.',
    topic:'La chiave nel cofanetto',
    detail:'Indica quante lattine e quante chiavi vuoi inserire in ogni cofanetto. Prevedi spazio sufficiente per afferrare l’impugnatura ed estrarre la chiave. Se hai una lattina campione, verifica che la punta si adatti al bordo del coperchio.',
    checks:[['Punta','Foto del bordo del coperchio'],['Confezione','Chiavi singole o abbinate al cofanetto'],['Quantità','Numero di chiavi per lotto']],
    note:'Vorrei sapere se la chiave di apertura è compatibile con i miei coperchi, se è disponibile e qual è l’ordine minimo.',
    related:['caviar-gift-boxes','empty-caviar-tins','mother-of-pearl-spoon','ot-caviar-tin-opener','custom-caviar-tins','blog/how-to-open-a-caviar-tin']
  }
]

// These entries have documented uses, but no approved product photography or stock.
const equipmentRequests = [
  {
    key:'ot-key',slug:'ot-caviar-tin-opener',name:'Chiave di apertura per Original Tin',en:'Original Tin Opening Key',
    viewerIntro:'Questa chiave serve ad aprire le Original Tin prima del porzionamento.',
    subtitle:'Da scegliere in base al bordo del coperchio',
    intro:'La chiave illustrata è un esempio per le Original Tin. Per verificare quale punta si adatta al tuo modello, inviaci una foto del bordo del coperchio e della giunzione.',
    topic:'Original Tin e lattine per la vendita al dettaglio',
    detail:'Un’Original Tin da 1 kg e una lattina da 1 kg per la vendita al dettaglio possono avere chiusure diverse. Verifica su un campione se la chiave del cofanetto è adatta anche alla tua Original Tin.',
    checks:[['Original Tin','Formato e modello'],['Bordo','Foto di profilo del bordo e della giunzione'],['Quantità','Numero di chiavi']],
    note:'Vorrei verificare che la chiave sia adatta al bordo delle mie Original Tin e conoscere disponibilità e prezzo.',
    related:['original-caviar-tins','original-tin-1000g','original-tin-1700g','stapled-caviar-tins','caviar-tin-opener','blog/how-to-open-a-caviar-tin']
  },
  {
    key:'sealer',slug:'vacuum-sealer-for-caviar-tins',name:'Macchina sottovuoto per lattine di caviale',en:'Vacuum Sealer for Caviar Tins',
    tailored:true,subtitle:'Per i tuoi formati di lattina e coperchio',
    viewerIntro:'Questa macchina sigilla sottovuoto le lattine di caviale.',
    intro:'Indicaci il diametro e l’altezza delle lattine chiuse, il tipo di coperchio e i pezzi per lotto. Ti proponiamo una macchina sottovuoto adatta ai tuoi formati e volumi.',
    topic:'Quale macchina è adatta alle tue lattine?',
    detail:'A parità di peso netto, il diametro dell’imboccatura e il profilo del bordo possono variare. Allega il disegno di corpo e coperchio e chiedi se è possibile effettuare una prova di chiusura sul tuo campione.',
    checks:[['Lattina','Diametro esterno del bordo e altezza a coperchio chiuso'],['Coperchio','Profilo del bordo o foto laterale'],['Produzione','Numero di lattine per formato e per lotto']],
    note:'Vorrei una soluzione su misura per la chiusura sottovuoto delle mie lattine. Potete indicarmi il modello più adatto, le condizioni per una prova di chiusura e i tempi di consegna?',
    related:['vacuum-caviar-tins','aluminium-sealing-lid','aluminium-caviar-tins','caviar-repacking-equipment','caviar-traceability-labels']
  },
  {
    key:'station',slug:'caviar-repacking-equipment',name:'Attrezzature per il riconfezionamento del caviale',en:'Caviar Repacking Equipment',
    tailored:true,subtitle:'Postazione su misura per i tuoi lotti',
    viewerIntro:'La postazione riunisce gli strumenti per pesare e porzionare il caviale.',
    intro:'Quali formati riempi e quanto pesa ogni lotto? Dicci anche quali strumenti usi già. Ti proponiamo una postazione su misura per il tuo laboratorio.',
    topic:'Quanti formati prepari per ogni lotto?',
    detail:'Se da un unico lotto ricavi confezioni da 30 g, 50 g e 100 g, indica quante lattine riempi per ciascun formato. Se hai già una bilancia o una macchina per la chiusura, indica per quali fasi ti servono altre attrezzature.',
    checks:[['Lotto','Numero e formato delle Original Tin'],['Porzioni','Peso netto e quantità per formato'],['Postazione','Attrezzature già presenti e da aggiungere']],
    note:'Vorrei una soluzione su misura per il riconfezionamento, in base ai miei formati e volumi. Potete indicarmi le attrezzature incluse, i prezzi e i tempi di consegna?',
    related:['digital-scale','plastic-repacking-spoon','caviar-spatula','ot-caviar-tin-opener','original-caviar-tins','blog/repacking-training']
  },
  {
    key:'scale',slug:'digital-scale',name:'Bilancia digitale',en:'Digital Portion Scale',
    tailored:true,subtitle:'Portata e precisione in base alle tue porzioni',
    viewerIntro:'La bilancia misura il peso di ogni porzione di caviale.',
    intro:'Indicaci la porzione più piccola, il peso massimo della lattina piena e la precisione richiesta. Ti proponiamo la bilancia più adatta alle tue pesate.',
    topic:'Portata e precisione',
    detail:'Per valutare la portata, considera il peso del caviale e della lattina vuota. Indica anche la precisione richiesta e lo spazio disponibile sul piano di lavoro.',
    checks:[['Formati','Pesi netti più frequenti'],['Pesatura','Portata e precisione richieste'],['Postazioni','Numero di bilance per postazione']],
    note:'Vorrei una soluzione su misura per la pesatura delle porzioni. Quale bilancia mi consigliate in base alla portata e alla precisione richieste?',
    related:['caviar-repacking-equipment','plastic-repacking-spoon','caviar-spatula','empty-caviar-tins','original-caviar-tins','blog/repacking-training']
  },
  {
    key:'sterilizer',slug:'tin-tool-sterilizer',name:'Sterilizzatore per lattine e utensili',en:'Empty Tin and Utensil Sterilizer',
    tailored:true,subtitle:'Capacità in base ai tuoi lotti',
    viewerIntro:'Questo apparecchio sterilizza le lattine vuote e gli utensili prima dell’uso.',
    intro:'Quante lattine vuote e quanti utensili tratti per lotto? Indicaci materiali e dimensioni. Ti proponiamo uno sterilizzatore con la capacità adatta al tuo laboratorio.',
    topic:'Materiali delle lattine e degli utensili',
    detail:'Indica il materiale e il rivestimento delle lattine vuote, oltre al materiale e alle dimensioni degli utensili. Se acquisti lattine già sterilizzate, puoi richiedere la documentazione relativa al modello.',
    checks:[['Lattine','Dimensioni, materiale e rivestimento interno'],['Utensili','Tipo, materiale e dimensioni'],['Lotto','Numero di lattine vuote e utensili']],
    note:'Vorrei una soluzione su misura per sterilizzare lattine vuote e utensili. Quale modello mi consigliate in base ai materiali e alle quantità per lotto?',
    related:['pre-sterilized-caviar-tins','caviar-spatula','plastic-repacking-spoon','caviar-repacking-equipment','original-caviar-tins','blog/repacking-training']
  },
  {
    key:'cold-table',slug:'refrigerated-workstation',name:'Postazione refrigerata',en:'Refrigerated Workstation',
    tailored:true,subtitle:'Banco su misura per il tuo laboratorio',
    viewerIntro:'Il banco refrigerato tiene al fresco il caviale durante il porzionamento.',
    intro:'Indicaci lo spazio disponibile, quante lattine tieni sul piano di lavoro e le tue esigenze di refrigerazione. Ti proponiamo un banco su misura per il tuo laboratorio.',
    topic:'Quanto spazio serve?',
    detail:'Indica lunghezza, larghezza e altezza dello spazio disponibile. Specifica quante Original Tin e quante lattine piccole devono trovarsi contemporaneamente sul piano di lavoro. Le condizioni di refrigerazione vanno valutate in base alle esigenze della postazione.',
    checks:[['Spazio','Dimensioni disponibili'],['Capacità','Formati e quantità di lattine presenti insieme'],['Refrigerazione','Requisiti della postazione']],
    note:'Vorrei una soluzione su misura per la mia postazione refrigerata. Quale banco mi consigliate in base allo spazio disponibile e al numero di lattine per lotto?',
    related:['insulated-cooler-box','original-caviar-tins','caviar-repacking-equipment','digital-scale','cooling-packs','blog/repacking-training']
  },
  {
    key:'ice-packs',slug:'cooling-packs',name:'Accumulatori di freddo',en:'Cooling Packs',
    viewerIntro:'Gli accumulatori aiutano a tenere al fresco il caviale durante il trasporto.',
    subtitle:'Per il trasporto in contenitori isotermici',
    intro:'Per abbinare gli accumulatori di freddo al contenitore isotermico, indicaci le misure interne, il numero di lattine e la durata prevista del trasporto.',
    topic:'Come disporre gli accumulatori',
    detail:'Indica quante lattine contiene ogni scatola, come le disponi e quanto spazio rimane libero. Le dimensioni e il numero di accumulatori dipendono dalle condizioni di trasporto.',
    checks:[['Contenitore','Dimensioni interne'],['Carico','Formato e numero di lattine, spazio libero'],['Trasporto','Durata prevista ed esigenze di refrigerazione']],
    related:['insulated-cooler-box','empty-caviar-tins','refrigerated-workstation','original-caviar-tins','caviar-traceability-labels','blog/repacking-training']
  }
]
const productBriefs = [
  ...equipmentRequests.map(p=>({...p,category:'accessory'})),
  {
    key:'pearl-spoon',slug:'mother-of-pearl-spoon',name:'Cucchiaino in madreperla',en:'Mother-of-Pearl Spoon',category:'accessory',
    viewerIntro:'Il cucchiaino in madreperla serve a degustare il caviale.',
    subtitle:'Per la degustazione o il porzionamento',
    intro:'Il cucchiaino in madreperla si usa per degustare o porzionare il caviale. Se lo vuoi inserire in un cofanetto, indica il numero di cucchiaini per confezione e lo spazio disponibile.',
    topic:'Lunghezza e larghezza del cucchiaino',detail:'Specifica le misure che ti servono per la degustazione individuale o per il porzionamento. Per un cofanetto con lattina, indica anche le misure interne della scatola e il diametro della lattina.',
    checks:[['Uso','Degustazione, regalo o porzionamento'],['Misure','Lunghezza del cucchiaino e larghezza della coppa'],['Quantità','Numero di pezzi singoli o per cofanetto']],
    related:['caviar-gift-boxes','caviar-tin-opener','custom-caviar-tins','plastic-repacking-spoon','empty-caviar-tins']
  },
  {
    key:'spoon',slug:'plastic-repacking-spoon',name:'Cucchiaio in plastica per il porzionamento',en:'Plastic Repacking Spoon',category:'accessory',
    viewerIntro:'Con il cucchiaio si trasferisce il caviale dalle Original Tin alle lattine più piccole.',
    subtitle:'Per prelevare il caviale dalle Original Tin',
    intro:'Il cucchiaio in plastica serve a trasferire il caviale dalle Original Tin alle lattine più piccole. Il manuale di riconfezionamento indica utensili sterili non metallici. Prima dell’acquisto, verifica se il cucchiaio viene fornito sterile.',
    topic:'Dimensioni della coppa e del manico',detail:'Indica il diametro interno della lattina più piccola e la profondità delle Original Tin, così da verificare che il cucchiaio passi dall’imboccatura e si possa impugnare comodamente.',
    checks:[['Coppa','Quantità da prelevare e diametro interno della lattina'],['Manico','Profondità delle Original Tin'],['Materiale','Uso previsto e documentazione richiesta']],
    related:['caviar-repacking-equipment','caviar-spatula','original-caviar-tins','digital-scale','mother-of-pearl-spoon']
  },
  {
    key:'spatula',slug:'caviar-spatula',name:'Spatola per caviale',en:'Caviar Spatula',category:'accessory',
    viewerIntro:'La spatola serve a livellare il caviale nella lattina.',
    subtitle:'Per livellare il caviale nella lattina',
    intro:'La spatola permette di livellare delicatamente la superficie del caviale dopo il riempimento. Il manuale di riconfezionamento indica utensili sterili non metallici. Verifica il materiale della lama e se la spatola viene fornita sterile.',
    topic:'Forma della lama',detail:'Se usi più formati, indica le misure dell’imboccatura di ciascuna lattina. Puoi allegare una foto della spatola che utilizzi, specificando la larghezza della lama e il profilo del bordo desiderati.',
    checks:[['Lattina','Diametro interno minimo e profondità'],['Lama','Larghezza e profilo del bordo'],['Fornitura','Materiale richiesto e quantità']],
    related:['caviar-repacking-equipment','plastic-repacking-spoon','empty-caviar-tins','digital-scale','tin-tool-sterilizer']
  },
  {
    key:'aluminium-lid',slug:'aluminium-sealing-lid',name:'Coperchio ermetico in alluminio',en:'Aluminium Sealing Lid',category:'accessory',
    viewerIntro:'Il coperchio in alluminio serve a chiudere la lattina dopo il riempimento.',
    subtitle:'Da abbinare al diametro della lattina',
    intro:'Per abbinare un coperchio ermetico in alluminio alla tua lattina, inviaci una foto del bordo e una dell’interno del coperchio. La possibilità di ordinare i soli coperchi dipende dal modello.',
    topic:'Misure del bordo e del coperchio',detail:'Indica il diametro e la profondità del coperchio e le dimensioni dell’imboccatura. Verifica ogni modello, anche a parità di peso netto. Per accertare la tenuta ermetica occorre una prova con la lattina e il coperchio scelti.',
    checks:[['Misure','Diametro e profondità del coperchio, diametro esterno del bordo'],['Materiali','Metallo della lattina e rivestimento interno del coperchio'],['Prova','Modello di lattina e sistema di chiusura in uso']],
    related:['aluminium-caviar-tins','vacuum-caviar-tins','vacuum-sealer-for-caviar-tins','tinplate-caviar-tins','caviar-traceability-labels']
  },
  {
    key:'labels',slug:'caviar-traceability-labels',name:'Etichette per la tracciabilità dei lotti',en:'Traceability Labels',category:'accessory',
    viewerIntro:'Le etichette identificano il lotto e la data di riconfezionamento.',
    subtitle:'Con spazio per il lotto e la data di riconfezionamento',
    intro:'Definisci la posizione del logo, del lotto e della data di riconfezionamento. Puoi chiedere un preventivo per l’impaginazione e la produzione delle etichette in base al formato.',
    topic:'Quali dati cambiano per ogni lotto?',detail:'Indica dove applicherai l’etichetta e quanto spazio hai a disposizione. Distingui la grafica fissa del marchio dai dati da aggiornare a ogni lotto. Se è prevista una dicitura CITES, specifica il testo e l’area da riservarle.',
    checks:[['Layout','Posizione e dimensioni disponibili'],['Grafica','Logo e campi variabili del lotto'],['Quantità','Pezzi per grafica e modalità di applicazione']],
    related:['printed-caviar-tins','custom-caviar-tins','empty-caviar-tins','caviar-gift-boxes','vacuum-caviar-tins','blog/caviar-labelling']
  },
  {
    key:'cooler',slug:'insulated-cooler-box',name:'Contenitore isotermico',en:'Insulated Cooler Box',category:'accessory',
    viewerIntro:'Il contenitore isotermico limita gli sbalzi di temperatura durante il trasporto.',
    subtitle:'Per la postazione di lavoro e il trasporto',
    intro:'Il contenitore isotermico può affiancare la postazione di lavoro o accogliere le lattine per il trasporto. Indica dimensioni e quantità delle lattine e lo spazio da riservare agli accumulatori di freddo.',
    topic:'Quanto spazio occupa un lotto?',detail:'Indica il numero, il diametro e l’altezza delle lattine di uno stesso lotto e lo spazio disponibile accanto alla postazione. La capacità di mantenere la temperatura va verificata nelle condizioni di lavoro effettive.',
    checks:[['Lotto','Numero, diametro e altezza delle lattine'],['Spazio','Lunghezza, larghezza e altezza disponibili'],['Uso','Esigenze di refrigerazione durante il lavoro']],
    related:['cooling-packs','original-caviar-tins','refrigerated-workstation','empty-caviar-tins','caviar-traceability-labels','blog/repacking-training']
  },
  {
    key:'easy-open',slug:'easy-open-caviar-tins',name:'Lattine per caviale ad apertura facilitata',en:'Easy Open Caviar Tin',
    viewerIntro:'La linguetta permette di aprire la lattina a mano, senza chiave.',
    intro:'Per la vendita al dettaglio e il servizio a tavola, valuta il tipo di apertura insieme al formato. La linguetta illustrata è un esempio da verificare sul campione.',
    topic:'Dove si apre la lattina?',detail:'Indica se vuoi aprire la lattina a mano e dove intendi applicare l’etichetta del marchio. Verifica che l’etichetta non copra il punto di apertura.',
    checks:[['Formato','Peso netto e diametro della lattina'],['Coperchio','Sistema di apertura desiderato'],['Etichetta','Dimensioni e posizione']],
    related:['vacuum-caviar-tins','caviar-tin-opener','custom-caviar-tins','caviar-traceability-labels','empty-caviar-tins','blog/how-to-open-a-caviar-tin']
  },
  {
    key:'sterile',slug:'pre-sterilized-caviar-tins',name:'Lattine presterilizzate',en:'Pre-sterilized Tins',
    viewerIntro:'Queste lattine si usano quando il confezionamento richiede contenitori presterilizzati.',
    intro:'La documentazione TinCaviar cita la presterilizzazione delle Original Tin. Per il modello che ti interessa, richiedi i documenti relativi al formato e al lotto.',
    topic:'Quali modelli sono presterilizzati?',detail:'Confronta i codici di corpo e coperchio con quelli riportati nei documenti. Verifica con il fornitore a quali componenti si riferisce il trattamento e come vengono consegnati.',
    checks:[['Prodotto','Modello e peso netto'],['Ordine','Numero di lattine e destinazione'],['Documenti','Scheda del modello richiesto']],
    related:['original-caviar-tins','tin-tool-sterilizer','empty-caviar-tins','tinplate-caviar-tins','caviar-traceability-labels','blog/packaging-documents']
  },
  {
    key:'stapled',slug:'stapled-caviar-tins',name:'Original Tin aggraffate',en:'Stapled Original Tin',
    viewerIntro:'Le Original Tin aggraffate contengono il caviale da riconfezionare.',
    intro:'Per le Original Tin aggraffate prepariamo un preventivo su richiesta. Inviaci le foto della giunzione e del bordo del coperchio per verificare la disponibilità del tipo di aggraffatura che cerchi.',
    topic:'Posizione dell’aggraffatura',detail:'Segna la posizione dell’aggraffatura su una foto o un disegno e indica il diametro esterno della lattina chiusa e il peso netto. Se hai un campione, allega anche una foto ravvicinata del bordo del coperchio.',
    checks:[['Giunzione','Posizione e foto dell’aggraffatura'],['Formato','Peso netto e diametro esterno a coperchio chiuso'],['Apertura','Sistema di apertura in uso']],
    related:['ot-caviar-tin-opener','original-caviar-tins','traditional-caviar-tins','original-tin-1000g','original-tin-1700g','blog/how-to-open-a-caviar-tin']
  },
  {
    key:'roe',slug:'fish-roe-tins',name:'Lattine per altre uova di pesce',en:'Fish Roe Packaging',
    viewerIntro:'Queste lattine servono a confezionare uova di pesce diverse da quelle di storione.',
    subtitle:'In base alla specie e al peso netto',
    intro:'Indicaci il tipo di uova di pesce, il peso della porzione destinata alla vendita e le esigenze di conservazione per valutare la lattina e il coperchio adatti.',
    topic:'Una confezione adatta al prodotto',detail:'Specifica il tipo di uova, le condizioni di confezionamento e il mercato di vendita per verificare la documentazione dei materiali e lo spazio per le etichette. L’idoneità della lattina va valutata per ciascun prodotto.',
    checks:[['Prodotto','Tipo di uova e condizioni di confezionamento'],['Formato','Peso netto e diametro della lattina'],['Uso','Vendita al dettaglio, ristorazione o confezioni regalo']],
    related:['tinplate-caviar-tins','aluminium-caviar-tins','caviar-traceability-labels','custom-caviar-tins','vacuum-caviar-tins']
  },
  ...specialFormats.map(({id:key,size,diameterMm,heightMm,referenceUnitsPerCarton:count})=>{
    const measure=(diameterMm.toFixed(1)+' × '+heightMm.toFixed(1)).replaceAll('.',',')
    return {
      key,slug:'caviar-tin-'+key,name:'Lattina vuota da '+size,en:'Prestige Line',
      viewerIntro:'Questa lattina serve a confezionare '+size+' di caviale.',
      format:{size,diameterMm,heightMm,referenceUnitsPerCarton:count},
      intro:'Formato speciale della linea Prestige, solo su preventivo. Il catalogo indica '+measure+' mm (diametro × altezza) e '+count+' pezzi per cartone, da confermare.',
      topic:'Verifica delle dimensioni',
      detail:key==='200g'
        ?'Il catalogo riporta le stesse misure per 200 g e 250 g. Chiedi il disegno tecnico del formato da 200 g prima di ordinare etichette, inserti o attrezzature di chiusura.'
        :'Per riutilizzare etichette o cofanetti, confronta il disegno tecnico della lattina da 125 g con il diametro esterno e l’altezza della confezione attuale.',
      note:'Vorrei il disegno tecnico della lattina da '+size+' e la conferma di disponibilità, quantità per cartone, ordine minimo e tempi di consegna.',
      checks:[['Misure indicative',measure+' mm'],['Dati del catalogo',count+' pezzi per cartone, da confermare'],['Ordine','Su preventivo']],
      related:['empty-caviar-tins','caviar-tin-opener','custom-caviar-tins','caviar-gift-boxes','caviar-traceability-labels','blog/caviar-tin-sizes']
    }
  }),
  ...[['ot-1000','1 kg'],['ot-1700','1,7 kg']].map(([key,size])=>({
    key,series:'original-caviar-tins',format:{size},slug:'original-tin-'+key.slice(3)+'g',name:'Original Tin da '+size,en:'Original Tin',
    viewerIntro:'L’Original Tin da '+size+' contiene il caviale da porzionare per la vendita.',
    intro:'Per le Original Tin da '+size+' indica il tipo di coperchio e allega una foto del bordo. Verifichiamo la disponibilità del formato e la compatibilità della chiave di apertura.',
    topic:'Quante porzioni puoi ricavare?',detail:(key==='ot-1000'?'Da un’Original Tin da 1 kg puoi ricavare 20 porzioni da 50 g':'Da un’Original Tin da 1,7 kg puoi ricavare 17 porzioni da 100 g')+', senza considerare eventuali perdite. Verifica separatamente le chiusure delle Original Tin e delle lattine per la vendita al dettaglio, anche a parità di peso.',
    checks:[['Formato','Original Tin da '+size],['Chiusura','Profilo del bordo della lattina e del coperchio'],['Riconfezionamento','Peso netto per porzione']],
    related:['ot-caviar-tin-opener','original-caviar-tins','caviar-repacking-equipment','plastic-repacking-spoon','caviar-spatula']
  }))
]
export const studies=[...detailedBriefs,...productBriefs.map(p=>({
  ...p,title:p.name+' | '+p.topic,description:p.intro,
  note:p.note||'Vorrei un preventivo per «'+p.name+'» con disponibilità, specifiche, ordine minimo e tempi di consegna.'
}))]

// Slugs awaiting gallery assets are excluded from search thumbnails and SEO images.
export const withoutPhoto=new Set()
