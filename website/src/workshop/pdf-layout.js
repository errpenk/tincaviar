import {PDFDocument,StandardFonts,rgb,PageSizes} from 'pdf-lib'

// Share the A4 layout, fonts, page breaks and approval notes across the
// browser download and the server-generated email attachment.
export async function renderQuote({buyer={},contacts={},items,total},
  {brand,email='info@tincaviar.com',previewPng,measureUnicode,unicodePng}){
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
  // Embed one bitmap at a time so long lists do not retain all decoded
  // pixels in memory until the final document is saved.
  async function embed(png){
    const image=await pdf.embedPng(png)
    await image.embed()
    return image
  }
  async function previewImage(blob,w,h){
    if(!blob)return null
    try{
      const png=await previewPng(blob,w,h)
      return png?await embed(png):null
    }catch{
      // A damaged saved proof should not prevent exporting the other items.
      return null
    }
  }
  // Keep WinAnsi text selectable. Only unsupported lines need system fonts.
  const bitmaps=new Map()
  function encodable(value){
    try{normal.encodeText(value);return true}catch{return false}
  }
  async function unicode(line,x,limit){
    if(!bitmaps.has(line)){
      const png=await unicodePng(line)
      bitmaps.set(line,png?await embed(png):null)
    }
    const image=bitmaps.get(line)
    if(!image)return
    const scale=Math.min(.25,limit/image.width,15/image.height)
    const {width,height}=image.scale(scale)
    page.drawImage(image,{x,y:y+3.5-height/2,width,height})
  }
  async function label(value,x,limit,size){
    if(!encodable(value))return unicode(value,x,limit)
    text(value,x,y,Math.min(size,limit/bold.widthOfTextAtSize(value,1)),bold)
  }
  function lines(value,limit){
    const out=[]
    for(const paragraph of value.split(/\r?\n/)){
      const clean=paragraph.trim().replace(/\s+/gu,' ')
      if(!clean)continue
      const native=encodable(clean)
      const measure=native?s=>normal.widthOfTextAtSize(s,10):measureUnicode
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
  async function paragraph(rows,x,limit,continued,leading=15){
    for(const {line,native} of rows){
      if(y-leading<bottom){
        newPage()
        await continued()
      }
      if(native)text(line,x,y,10,normal,.24)
      else await unicode(line,x,limit)
      y-=leading
    }
  }
  newPage()
  const separate=items.some(item=>item.paired&&item.part==='tin') && items.some(item=>item.paired&&item.part==='box')
  const provided=Object.keys(contacts).filter(k=>buyer[k]?.trim())
  if(provided.length){
    for(const key of provided){
      space(24)
      await label(contacts[key],edge,132,9)
      await paragraph(lines(buyer[key],usable-140),edge+140,usable-140,
        ()=>label(contacts[key]+' (segue)',edge,132,9))
      y-=separate?3:5
    }
    rule(y+1)
    y-=24
  }
  let hasImages=false
  const closingHeight=()=> (total?29:0)+(separate?16:0)+(hasImages?28:14)
  for(const [i,item] of items.entries()){
    const part=item.part==='tin'||item.part==='box'
    const [imageWidth,imageHeight]=part?[195,180]:item.largePreview?[202,268]:[130,113]
    const image=await previewImage(item.preview,imageWidth,imageHeight)
    const fit=image?.scaleToFit(imageWidth,imageHeight)
    const x=edge+32,limit=right-x-(fit?fit.width+15:0)
    const details=item.preview&&!image?[...item.lines,'Anteprima 3D non disponibile.']:item.lines
    const rows=details.flatMap(s=>lines(s,limit))
    const leading=part?(rows.length>14 || item.paired && provided.length?12:13):15
    const block=Math.max(fit?fit.height+10:0,26+rows.length*leading)
    if(image)hasImages=true
    // Keep the last item with the price request. Very long notes can flow
    // below the buyer details and continue with the same item on a new page.
    const tail=i===items.length-1?23+closingHeight():0
    const whole=block+(i===0?38:0)+tail
    if(whole>top-bottom || (i===0 && whole>y-bottom)){
      space(Math.max(fit?fit.height+10:0,70)+(i===0?38:0))
    }else space(whole)
    if(i===0){
      text('Prodotti e servizi',edge,y,16,bold)
      const count=items.length+(items.length===1?' voce':' voci')
      text(count,right-normal.widthOfTextAtSize(count,10),y,10)
      y-=16
      rule(y)
      y-=22
    }
    const start=page,itemTop=y
    async function heading(suffix=''){
      const name=item.name+suffix
      text(String(i+1).padStart(2,'0'),edge,y,10,normal,.4)
      await label(name,x,limit,11)
      y-=21
    }
    if(image)page.drawImage(image,{x:right-fit.width,y:y+8-fit.height,...fit})
    await heading()
    await paragraph(rows,x,limit,()=>heading(' (segue)'),leading)
    if(page===start)y=Math.min(y,itemTop-block)
    rule(y)
    y-=23
  }
  space(closingHeight())
  if(total){
    await label(total,edge,usable,11)
    y-=29
  }
  if(separate){
    text('Indicate separatamente il prezzo delle lattine e quello dei cofanetti.',edge,y,10,bold)
    y-=16
  }
  text('Disponibilità, prezzi e tempi di consegna da confermare.',edge,y,9,normal,.35)
  if(hasImages)text('Le anteprime sono indicative. La stampa richiede l’approvazione del campione.',edge,y-14,9,normal,.35)
  const pages=pdf.getPages()
  for(const [i,current] of pages.entries()){
    page=current
    rule(48)
    text('TinCaviar     /     '+email,edge,30,9,normal,.36)
    const pagination=(i+1)+' / '+pages.length
    text(pagination,right-normal.widthOfTextAtSize(pagination,9),30,9,normal,.36)
  }
  return pdf.save()
}
