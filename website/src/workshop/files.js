import {zipSync} from 'fflate'
import {renderQuote} from './pdf-layout.js'
import brand from '../../public/images/tincaviar-pdf26.png'
import {emailDraft,quoteFiles} from './mail.js'
export {emailDraft}

export const archive=files=>new Blob([zipSync(files,{level:0})],{type:'application/zip'})

// Scale each proof to its actual inset. Box and multi-view proofs need extra
// space to keep the smaller details legible.
async function previewPng(blob,width,height){
  if(!blob)return null
  const url=URL.createObjectURL(blob)
  try{
    const source=new Image()
    source.src=url
    await source.decode()
    const scale=Math.min(1,4*width/source.naturalWidth,4*height/source.naturalHeight)
    const canvas=document.createElement('canvas')
    canvas.width=Math.max(1,Math.round(source.naturalWidth*scale))
    canvas.height=Math.max(1,Math.round(source.naturalHeight*scale))
    const ctx=canvas.getContext('2d')
    ctx.imageSmoothingQuality='high'
    ctx.drawImage(source,0,0,canvas.width,canvas.height)
    return canvas.toDataURL()
  }finally{URL.revokeObjectURL(url)}
}

export async function pdf(info){
  const context=document.createElement('canvas').getContext('2d')
  context.font='10px sans-serif'
  const measureUnicode=line=>context.measureText(line).width
  function unicodePng(line){
    const canvas=document.createElement('canvas')
    canvas.width=Math.ceil(measureUnicode(line)*4)+8
    canvas.height=60
    const ctx=canvas.getContext('2d')
    ctx.font='40px sans-serif'
    ctx.fillStyle='#333'
    ctx.fillText(line,1,44,canvas.width-2)
    return canvas.toDataURL()
  }
  const bytes=await renderQuote(info,{brand,email:window.tcCatalog?.email||undefined,previewPng,measureUnicode,unicodePng})
  return new Blob([bytes],{type:'application/pdf'})
}

// Prepare files before the final tap. Safari needs navigator.share() to run
// inside the gesture, not after loading a script and rendering a PDF.
export async function prepareQuote(recipient,text,attachments,info){
  const pdfBlob=await pdf(info)
  const files=quoteFiles(attachments,pdfBlob)
  const data={title:'TinCaviar · Richiesta di preventivo',text,files}
  return function mount(summary,primary,status,urls){
    let share=false
    try{share=!!primary && !!navigator.share && navigator.canShare({files})}catch{}
    function download(file,name,label){
      const a=element('a',label)
      a.href=URL.createObjectURL(file)
      urls.push(a.href)
      a.download=name
      return a
    }
    const address=element('strong',recipient)
    const copy=element('button','Copia indirizzo')
    copy.type='button'
    copy.onclick=async()=>{
      try{
        await navigator.clipboard.writeText(recipient)
        status.textContent='Indirizzo copiato.'
      }catch{
        window.getSelection()?.selectAllChildren(address)
        status.textContent='Copia l’indirizzo selezionato.'
      }
    }
    const target=element('div')
    target.className='tc-recipient'
    target.append(address,copy)
    const details=element('details')
    const previews=attachments.filter(a=>a.key==='preview'||a.key==='boxPreview').length
    const logos=attachments.length-previews
    const labels=['PDF']
    if(previews)labels.push(previews===1?'1 anteprima':previews+' anteprime')
    if(logos)labels.push(logos===1?'1 logo':logos+' loghi')
    details.append(element('summary','Allegati · '+labels.join(' · ')))
    for(const file of files)details.append(download(file,file.name,file.name))
    const instructions=element('p',share
      ? 'Scegli l’app di posta, inserisci l’indirizzo qui sopra e conferma l’invio.'
      : 'Apri la bozza .eml con Mail o Outlook e conferma l’invio. Puoi anche scaricare i singoli allegati.')
    const mail=element('a','Apri e-mail senza allegati')
    mail.href='mailto:'+recipient+'?subject='+encodeURIComponent(data.title)+'&body='+encodeURIComponent(text)
    const options=element('div')
    options.className='tc-alternatives'
    summary.replaceChildren(target)
    if(primary)summary.append(instructions)
    summary.append(details,options)
    if(primary)options.append(mail)
    if(share){
      const button=element('button','Condividi richiesta')
      button.type='button'
      button.onclick=async()=>{
        button.disabled=true
        status.textContent=''
        try{
          await navigator.share(data)
          status.textContent='Verifica l’invio nell’app scelta.'
        }catch(error){
          status.textContent=error.name==='AbortError'?'Condivisione annullata. Puoi riprovare.':
            'Condivisione non disponibile. Scarica la bozza o i singoli allegati.'
        }finally{button.disabled=false}
      }
      primary.replaceChildren(button)
    }
    // A desktop draft is a separate fallback. Its MIME encoding must not
    // delay or break native sharing or the individual download links.
    const main=primary && !share
    if(main)primary.textContent='Preparazione della bozza…'
    emailDraft(recipient,text,attachments,pdfBlob).then(draft=>{
      if(!target.isConnected)return
      const eml=download(draft,'TinCaviar-Richiesta.eml',main?'Scarica e-mail con allegati (.eml)':'Scarica bozza (.eml)')
      if(main)primary.replaceChildren(eml)
      else options.prepend(eml)
    }).catch(()=>{
      if(!target.isConnected)return
      if(main)primary.replaceChildren()
      instructions.textContent='Bozza non disponibile. Scarica gli allegati e aggiungili alla tua e-mail.'
    })
  }
}
function element(tag,text=''){
  const node=document.createElement(tag)
  node.textContent=text
  return node
}
