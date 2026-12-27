import {news} from './resources.mjs'

// Navigation and scroll scenes use the same anchors.
function group(id,title,rows){
  return {id,title,items:rows.map(([name,slug,heading,body,image,alt,action,contain=image.startsWith('campaign/')],i)=>({
    id:i?slug:id,name,heading,body,slug,src:image.startsWith('/')?image:'/images/'+image,alt,action,contain
  }))}
}
export const products=group('products','I nostri prodotti',[
  ['Lattine per caviale','caviar-tins','Lattine e cofanetti','Dal coperchio al cofanetto, il tuo marchio accompagna ogni confezione. Scegliamo insieme formato, materiale e chiusura in base a come lavori il caviale.','campaign/series.webp','Lattine neutre di vari formati e lattine personalizzate in nero e oro','Confronta i modelli'],
  ['Lattine vuote','empty-caviar-tins','Lattine vuote per caviale','Otto formati standard, da 10 g a 1 kg. Dicci quali porzioni prepari e ti aiutiamo a calcolare i cartoni per ciascun formato.','campaign/shell.webp','Lattina dorata vuota con coperchio a fianco','Formati e quantità per cartone'],
  ['Lattine sottovuoto','vacuum-caviar-tins','Lattine sottovuoto','Indicaci il modello della tua macchina e il peso di ogni porzione. Verifichiamo insieme quali lattine e coperchi sono compatibili.','campaign/seal.webp','Lattina dorata e guarnizione interna del coperchio','Verifica la compatibilità'],
  ['Original Tin (OT)','original-caviar-tins','Original Tin (OT)','Da un’Original Tin puoi ricavare più formati per la vendita. Ti aiutiamo a calcolare il numero di lattine e a scegliere la chiave di apertura.','original-tin.jpg','Original Tin aperta nel laboratorio di riconfezionamento','Scopri il riconfezionamento'],
  ['Cofanetti','caviar-gift-boxes','Cofanetti regalo per caviale','Il cofanetto prende forma intorno alla tua lattina. Scegli il formato e indica gli accessori da abbinare per definire le misure dell’inserto.','campaign/coffret.webp','Cofanetto regalo con lattina personalizzata e chiave di apertura su una base nera','Scopri i cofanetti',true],
  ['Macchinari e accessori','machines-accessories','Macchinari e accessori','Dalla chiave per Original Tin alla macchina sottovuoto, ti aiutiamo a scegliere gli strumenti in base ai formati e alle quantità che lavori.','campaign/process.webp','Illustrazione di una lattina vuota, una spatola e un cucchiaino in madreperla','Scopri macchinari e accessori']
])
export const trade=group('wholesale','Forniture all’ingrosso',[
  ['Acquisti in Cina','caviar-tins-china','Acquisti ed esportazioni dalla Cina','Il team di LuxurEat China Ltd a Shanghai verifica con i fornitori le specifiche, le quantità e le condizioni di esportazione per la tua destinazione.','campaign/origin.webp','Lattine dorate e argentate su pietra chiara','I servizi del team di Shanghai'],
  ['Ordini all’ingrosso','wholesale-caviar-tins','Quanti cartoni ti servono?','Per le lattine vuote standard puoi partire da un cartone per formato. Per forniture periodiche, valutiamo con te quantità, frequenza e condizioni dedicate.','carton.jpg','Lattine dorate vuote disposte in file all’interno di un cartone','Calcola il numero di cartoni'],
  ['OEM e private label','oem-caviar-tins','Lattine con il tuo marchio','Un logo, più formati. Valutiamo con te la resa della grafica su ciascun coperchio, dalla scelta della finitura alla stampa.','campaign/atelier.webp','Lattina dorata personalizzata accanto a un rotolo di etichette','Scopri le soluzioni OEM'],
  ['Magazzini e spedizioni','distribution','Magazzini e spedizioni','Verifichiamo le scorte di Roma e New York per la tua consegna. Per grandi volumi, valutiamo anche la fornitura dalla Cina con il team di Shanghai.','campaign/dispatch.webp','Lattine dorate e cartoni pronti per la spedizione','Spedizioni e distribuzione']
])

export const faqItems = [
  ['Qual è l’ordine minimo?', 'Per le lattine vuote standard puoi ordinare anche un solo cartone per formato. Per i formati da 10 g, 20 g, 30 g e 50 g ogni cartone contiene 500 lattine. Per il formato da 1 kg ne contiene 36. <a class="text-link" href="/empty-caviar-tins/#dimensions">Vedi le quantità per cartone</a>'],
  ['Quali materiali e modelli posso scegliere?', 'Le lattine vuote sono in <a href="/tinplate-caviar-tins/">banda stagnata</a> o in <a href="/aluminium-caviar-tins/">alluminio</a>. Puoi richiedere informazioni anche sulle lattine sottovuoto, sulle Original Tin (OT) e sui modelli tradizionali o ad apertura facilitata. Verifichiamo per ogni formato quali materiali e coperchi sono disponibili.'],
  ['Posso scegliere il colore della lattina?', 'Puoi confrontare in anteprima le finiture oro, argento e nero. Indica nella richiesta il modello e la finitura che preferisci. Se hai un codice colore specifico, comunicacelo per verificarne la fattibilità.'],
  ['Posso usare il mio logo?', 'Sì. Carica il logo, scegli dove posizionarlo sul coperchio e regolane le dimensioni. Per ogni formato valutiamo con te la stampa o l’etichetta e ti confermiamo l’ordine minimo per ciascuna grafica. <a class="text-link" href="/custom-caviar-tins/">Personalizza la lattina</a>'],
  ['Posso usare le lattine per riconfezionare il caviale delle Original Tin?', 'Sì. Per stimare quante lattine ti servono, dividi il peso netto del caviale per il peso di ogni porzione e tieni conto delle perdite durante il travaso. <a class="text-link" href="/blog/repacking-training/">Come organizzare la postazione di lavoro</a>'],
  ['La stessa chiave apre sia le Original Tin sia le lattine più piccole?', 'Dipende dal bordo del coperchio. Inviaci una foto del bordo di entrambe le lattine per verificare se occorre una <a href="/ot-caviar-tin-opener/">chiave per Original Tin</a> o una <a href="/caviar-tin-opener/">chiave per i formati al dettaglio</a>. Puoi chiedere un preventivo separato per chiavi e cofanetti. La disponibilità è da confermare.'],
  ['Vendete anche ai privati?', 'Sì, puoi richiedere lattine vuote, chiavi di apertura e cofanetti anche come privato. Per le lattine standard l’ordine minimo resta di un cartone per formato. Puoi lasciare vuoto il campo «Azienda».'],
  ['Da dove spedite?', 'Verifichiamo le scorte a Roma e a New York per il formato scelto. Per la merce disponibile a magazzino, la consegna espressa richiede in genere da 24 a 72 ore, secondo la destinazione. Per le forniture dalla Cina, chiedi una stima al team di Shanghai.'],
  ['Come posso diventare distributore?', 'Indicaci in quali mercati operi, chi sono i tuoi clienti e quali formati vorresti tenere a magazzino. <a class="text-link" href="/distribution/#partners">Scopri come collaborare con noi</a>'],
  ['Per quali macchinari e accessori posso richiedere un preventivo?', 'Puoi richiedere informazioni su <a href="/vacuum-sealer-for-caviar-tins/">macchine sottovuoto</a>, <a href="/caviar-repacking-equipment/">attrezzature per il riconfezionamento</a>, chiavi, coperchi, etichette e prodotti per il trasporto refrigerato. Indica il modello di lattina e l’uso previsto. Ti confermeremo disponibilità e compatibilità nel preventivo. <a class="text-link" href="/machines-accessories/">Macchinari e accessori</a>'],
  ['Come verifico se la confezione è riciclabile?', 'Controlla i materiali della lattina, del rivestimento, dell’etichetta e dell’inserto. Consulta poi le indicazioni per la raccolta differenziata nel Paese di vendita. <a class="text-link" href="/about/#documentation">Consulta la documentazione sui materiali</a>'],
  ['Come richiedo un preventivo?', 'Scegli i prodotti e indica formato e quantità. Per una linea a tuo marchio, aggiungi la finitura e il numero di pezzi per ogni grafica. Inserisci i recapiti e il Paese di destinazione, poi controlla i dati e gli allegati prima di inviare la richiesta. <button class="bare text-link" data-quote>Richiedi un preventivo</button>']
]

// TinCaviar's seven Italian articles and corresponding covers, from https://tincaviar.com/blogs/news.
export const stories=[
  ['Come scegliere e gustare il caviale','Il colore e la grana delle uova, il servizio sul ghiaccio e la scelta del cucchiaino.','tasting','Dettaglio delle uova di caviale nero','come-scegliere-e-gustare-il-caviale-una-guida-per-i-connaisseur','brochure-spoon.webp'],
  ['Gli abbinamenti del caviale','Dai classici blini con panna acida al risotto guarnito con un cucchiaino di caviale.','pairings','Caviale e accompagnamenti a tavola','il-caviale-e-i-suoi-abbinamenti-perfetti-guida-al-matrimonio-di-sapori','brochure-blini.webp'],
  ['Il caviale nelle grandi occasioni','Come portare il caviale in tavola, dalle tartine per il brindisi al piatto principale.','ceremonies','Un cucchiaino di caviale prelevato da una ciotola dorata','caviale-un-simbolo-di-eleganza-nelle-cerimonie-e-nelle-occasioni-speciali'],
  ['Dal Mar Caspio alle tavole europee','La storia del caviale, dalla pesca dello storione agli allevamenti di oggi.','history','Uova ripiene guarnite con caviale nero','il-caviale-dal-mar-caspio-al-piatto-un-viaggio-attraverso-i-secoli'],
  ['Il caviale nella cucina contemporanea','Sushi, ghiaccio e gelatine nelle ricette degli chef che giocano con le consistenze.','cuisine','Gamberi con caviale nero','il-caviale-e-le-tendenze-culinarie-del-futuro-innovazione-e-tradizione'],
  ['Il valore nutrizionale del caviale','Uno sguardo alle proteine, agli acidi grassi e ai sali minerali delle uova di storione.','nutrition','Cofanetto con caviale e cucchiaino in madreperla','caviale-e-benessere-i-benefici-nutrizionali-di-un-lusso-culinario'],
  ['Beluga, Oscietra e Sevruga','Come riconoscere tre varietà di caviale dal profumo e dalla consistenza delle uova.','flavours','Pasta con caviale e aneto','il-caviale-un-tesoro-gastronomico-e-la-sua-arte']
].map(([title,summary,cover,alt,slug,fallback])=>({
  title,summary,alt,href:news+'/'+slug,src:'/images/dining-'+cover+'.webp',fallback:fallback&&'/images/'+fallback
}))
