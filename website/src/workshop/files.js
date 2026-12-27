import {zipSync} from 'fflate'
import {PDFDocument,StandardFonts,rgb,PageSizes} from 'pdf-lib'
import brand from '../../public/images/tincaviar-pdf26.png'

export const archive=files=>new Blob([zipSync(files,{level:0})],{type:'application/zip'})

// Keep the full proof for downloads. A 130 × 113 pt PDF inset only needs a
// fraction of the source pixels, especially for quotes with many designs.
async function previewImage(pdf,blob){
  if(!blob)return null
  const url=URL.createObjectURL(blob)
  try{
    const source=new Image()
    source.src=url
    await source.decode()
    const scale=Math.min(1,520/source.naturalWidth,452/source.naturalHeight)
    const canvas=document.createElement('canvas')
    canvas.width=Math.max(1,Math.round(source.naturalWidth*scale))
    canvas.height=Math.max(1,Math.round(source.naturalHeight*scale))
    const ctx=canvas.getContext('2d')
    ctx.imageSmoothingQuality='high'
    ctx.drawImage(source,0,0,canvas.width,canvas.height)
    return await pdf.embedPng(canvas.toDataURL())
  }catch{
    // A damaged saved proof should not prevent exporting the remaining items.
    return null
  }finally{URL.revokeObjectURL(url)}
}

export async function pdf({buyer,contacts,items,total}){
  const pdf=await PDFDocument.create()
  pdf.setTitle('TinCaviar · Richiesta di preventivo')
  pdf.setAuthor('TinCaviar')
  const normal=await pdf.embedFont(StandardFonts.Helvetica)
  const bold=await pdf.embedFont(StandardFonts.HelveticaBold)
  const logo=await pdf.embedPng(brand)
  const [width,height]=PageSizes.A4
  const edge=44,right=width-edge,usable=right-edge
  const gray=v=>rgb(v,v,v)
  const date=new Date().toLocaleDateString('it-IT',{year:'numeric',month:'long',day:'numeric'})
  const top=height-124,bottom=65
  let page,y
  function rule(at,weight=.5,tone=.78){
    page.drawLine({start:{x:edge,y:at},end:{x:right,y:at},thickness:weight,color:gray(tone)})
  }
  function text(str,x,at,size=10,font=normal,tone=.08){
    page.drawText(str,{x,y:at,size,font,color:gray(tone)})
  }
  function newPage(){
    page=pdf.addPage(PageSizes.A4)
    page.drawImage(logo,{x:edge,y:height-78,width:106,height:106*logo.height/logo.width})
    const title='RICHIESTA DI PREVENTIVO'
    text(title,right-bold.widthOfTextAtSize(title,11),height-54,11,bold)
    text(date,right-normal.widthOfTextAtSize(date,10),height-72,10,normal,.32)
    rule(height-98,1,.1)
    y=top
  }
  function space(n){if(y-n<bottom)newPage()}
  // Keep the Italian contents selectable. For characters outside WinAnsi,
  // use the browser's own system fonts instead of replacing a buyer's name.
  const context=document.createElement('canvas').getContext('2d')
  context.font='10px sans-serif'
  function lines(value,limit){
    const out=[]
    for(const paragraph of value.split(/\r?\n/)){
      const clean=paragraph.trim().replace(/\s+/gu,' ')
      if(!clean)continue
      let native=true
      try{normal.encodeText(clean)}catch{native=false}
      const measure=s=>native?normal.widthOfTextAtSize(s,10):context.measureText(s).width
      let line=''
      for(const token of clean.split(' ')){
        if(measure(line+' '+token)>limit&&line){out.push({line,native});line=''}
        if(measure(token)>limit){
          for(const ch of token){
            if(measure(line+ch)>limit){out.push({line,native});line=''}
            line+=ch
          }
        }else line+=(line?' ':'')+token
      }
      if(line)out.push({line,native})
    }
    return out
  }
  async function paragraph(rows,x,continued){
    for(const {line,native} of rows){
      if(y-15<bottom){
        newPage()
        continued()
      }
      if(native)text(line,x,y,10,normal,.24)
      else{
        const canvas=document.createElement('canvas')
        canvas.width=Math.ceil(context.measureText(line).width*4)+8
        canvas.height=60
        const ctx=canvas.getContext('2d')
        ctx.font='40px sans-serif'
        ctx.fillStyle='#333'
        ctx.fillText(line,1,44,canvas.width-2)
        const image=await pdf.embedPng(canvas.toDataURL())
        page.drawImage(image,{x,y:y-4,width:canvas.width/4,height:15})
      }
      y-=15
    }
  }
  newPage()
  const provided=Object.keys(contacts).filter(k=>buyer[k]?.trim())
  if(provided.length){
    for(const key of provided){
      space(24)
      text(contacts[key],edge,y,9,bold)
      await paragraph(lines(buyer[key],usable-140),edge+140,
        ()=>text(contacts[key]+' (segue)',edge,y,9,bold))
      y-=5
    }
    rule(y+1)
    y-=24
  }
  let hasImages=false
  for(const [i,item] of items.entries()){
    const image=await previewImage(pdf,item.preview)
    const x=edge+32,limit=right-x-(image?145:0)
    const details=item.preview&&!image?[...item.lines,'Anteprima 3D non disponibile.']:item.lines
    const rows=details.flatMap(s=>lines(s,limit))
    const block=Math.max(image?123:0,26+rows.length*15)
    // Reserve the first item with the section heading. Oversized notes can flow
    // onto another sheet and repeat the item number and title there.
    space(Math.min(top-bottom,block+(i===0?38:0)))
    if(i===0){
      text('Prodotti e servizi',edge,y,16,bold)
      const count=items.length+(items.length===1?' voce':' voci')
      text(count,right-normal.widthOfTextAtSize(count,10),y,10)
      y-=16
      rule(y)
      y-=22
    }
    const start=page,itemTop=y
    function heading(suffix=''){
      const name=item.name+suffix
      text(String(i+1).padStart(2,'0'),edge,y,10,normal,.4)
      text(name,x,y,Math.min(11,limit/bold.widthOfTextAtSize(name,1)),bold)
      y-=21
    }
    if(image){
      hasImages=true
      const fit=image.scaleToFit(130,113)
      page.drawImage(image,{x:right-fit.width,y:y+8-fit.height,...fit})
    }
    heading()
    await paragraph(rows,x,()=>heading(' (segue)'))
    if(page===start)y=Math.min(y,itemTop-block)
    rule(y)
    y-=23
  }
  space((total?29:0)+(hasImages?28:14))
  if(total){
    text(total,edge,y,11,bold)
    y-=29
  }
  text('Disponibilità, prezzi e tempi di consegna da confermare.',edge,y,9,normal,.35)
  if(hasImages)text('Le anteprime sono indicative. La stampa richiede l’approvazione del campione.',edge,y-14,9,normal,.35)
  const pages=pdf.getPages()
  for(const [i,current] of pages.entries()){
    page=current
    rule(48)
    text('TinCaviar     /     '+(window.tcCatalog?.email||'info@tincaviar.com'),edge,30,9,normal,.36)
    const pagination=(i+1)+' / '+pages.length
    text(pagination,right-normal.widthOfTextAtSize(pagination,9),30,9,normal,.36)
  }
  return new Blob([await pdf.save()],{type:'application/pdf'})
}
