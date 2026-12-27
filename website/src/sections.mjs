// Navigation and scroll scenes use the same anchors.
function group(id,title,rows){
  return {id,title,items:rows.map(([name,slug,heading,body,image,alt,action,contain=image.startsWith('campaign/')],i)=>({
    id:i?slug:id,name,heading,body,slug,src:image.startsWith('/')?image:'/images/'+image,alt,action,contain
  }))}
}
export const products=group('products','I nostri prodotti',[
  ['Lattine per caviale','caviar-tins','Lattine e cofanetti','Confronta i formati, i materiali e i sistemi di chiusura. Scegli la lattina più adatta al tuo prodotto e personalizzala con il tuo marchio.','campaign/series.webp','Lattine neutre di vari formati e lattine personalizzate in nero e oro','Confronta i modelli'],
  ['Lattine vuote','empty-caviar-tins','Lattine vuote per caviale','Otto formati standard, da 10 g a 1 kg. Controlla quante lattine contiene ogni cartone e calcola il fabbisogno per il prossimo lotto.','campaign/shell.webp','Lattina dorata vuota con coperchio a fianco','Formati e quantità per cartone'],
  ['Lattine sottovuoto','vacuum-caviar-tins','Lattine sottovuoto','Prima di scegliere il formato, verifica che le dimensioni della lattina e del coperchio siano compatibili con la tua macchina per il sottovuoto.','campaign/seal.webp','Lattina dorata e guarnizione interna del coperchio','Verifica la compatibilità'],
  ['Original Tin (OT)','original-caviar-tins','Original Tin (OT)','Dal peso netto dell’Original Tin e dal formato di vendita puoi ricavare il numero di lattine necessarie. Per scegliere la chiave di apertura, inviaci una foto del coperchio.','original-tin.jpg','Original Tin aperta nel laboratorio di riconfezionamento','Scopri il riconfezionamento'],
  ['Cofanetti','caviar-gift-boxes','Cofanetti regalo per caviale','Una lattina con il tuo marchio e una chiave di apertura. Indicaci il formato e il numero di cofanetti che desideri per trovare l’abbinamento giusto.','campaign/coffret.webp','Cofanetto regalo con lattina personalizzata e chiave di apertura su una base nera','Scopri i cofanetti',true],
  ['Macchinari e accessori','machines-accessories','Macchinari e accessori','Per le chiavi di apertura delle Original Tin, le attrezzature di riconfezionamento e le macchine sottovuoto, indica modello e quantità per lotto. Verificheremo compatibilità e disponibilità.','campaign/process.webp','Rendering 3D di una lattina vuota, una spatola e un cucchiaino in madreperla','Scopri macchinari e accessori']
])
export const trade=group('wholesale','Forniture all’ingrosso',[
  ['Acquisti in Cina','caviar-tins-china','Acquisti ed esportazioni dalla Cina','Il team di LuxurEat China Ltd a Shanghai segue gli ordini, coordina i fornitori e gestisce le esportazioni. Per un preventivo, indica il modello di lattina, la quantità e la destinazione.','campaign/origin.webp','Lattine dorate e argentate su pietra chiara','I servizi del team di Shanghai'],
  ['Ordini all’ingrosso','wholesale-caviar-tins','Quanti cartoni ti servono?','L’ordine minimo è di un cartone per formato standard. Inserisci il numero di lattine per calcolare i cartoni e la spesa indicativa. Puoi chiedere un unico preventivo per più formati.','carton.jpg','Lattine dorate vuote disposte in file all’interno di un cartone','Calcola il numero di cartoni'],
  ['OEM e private label','oem-caviar-tins','Lattine con il tuo marchio','Carica il logo per vederlo sul coperchio. Prova le finiture oro, argento e nero in anteprima. Ti confermeremo i colori disponibili e l’ordine minimo per ogni versione.','campaign/atelier.webp','Lattina dorata personalizzata accanto a un rotolo di etichette','Scopri le soluzioni OEM'],
  ['Magazzini e spedizioni','distribution','Magazzini e spedizioni','Indicaci quantità, destinazione e data di consegna. Verificheremo le scorte di Roma e New York o le condizioni per un ordine all’ingrosso dalla Cina.','campaign/dispatch.webp','Lattine dorate e cartoni pronti per la spedizione','Spedizioni e distribuzione']
])
