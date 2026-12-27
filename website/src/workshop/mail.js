// A mailto URL cannot carry local files. Generate a complete, unsent MIME
// draft instead, without uploading artwork or relying on a third-party host.
const types=new Map([['image/png','png'],['image/jpeg','jpg'],['image/webp','webp']])
const names={preview:'anteprima-3D',boxPreview:'anteprima-cofanetto',logo:'logo-lattina',boxLogo:'logo-cofanetto'}
// Keep the message legible even in a source viewer. Fold only exceptionally
// long user input, respecting the MIME limit of 998 octets per text line.
function plainBody(text){
  const encoder=new TextEncoder()
  return text.replace(/\r\n?|\n/g,'\n').split('\n').map(line=>{
    if(line.length<333 || encoder.encode(line).length<=998)return line
    let result='',length=0
    for(const char of line){
      const size=encoder.encode(char).length
      if(length+size>998){result+='\r\n';length=0}
      result+=char
      length+=size
    }
    return result
  }).join('\r\n')
}
async function encode(blob){
  const bytes=new Uint8Array(await blob.arrayBuffer())
  const chunks=[]
  // 57 bytes give exactly 76 characters. Only the last chunk needs padding.
  const length=57*512
  for(let offset=0;offset<bytes.length;offset+=length){
    const part=String.fromCharCode(...bytes.subarray(offset,offset+length))
    chunks.push(btoa(part).match(/.{1,76}/g).join('\r\n'))
  }
  return chunks.join('\r\n')
}

// Share the actual PDF and images with mobile apps. The same names and
// ordering identify the matching products in the desktop mail draft.
export function quoteFiles(attachments,document){
  const files=[]
  if(document)files.push(new File([document],'TinCaviar-Richiesta.pdf',{type:'application/pdf'}))
  for(const {file,key,index,position=index,pair} of attachments){
    const ext=types.get(file.type)
    if(!ext || !Object.hasOwn(names,key))throw new Error('Invalid artwork')
    const number=String(position+1).padStart(2,'0')+(pair?'-'+String(position+2).padStart(2,'0'):'')
    files.push(new File([file],number+'-'+names[key]+'.'+ext,{type:file.type}))
  }
  return files
}

export async function emailDraft(recipient,text,attachments,document){
  if(!/^[^\s<>@,;]+@[^\s<>@,;]+$/.test(recipient))throw new Error('Invalid recipient')
  const boundary='TinCaviar_'+crypto.getRandomValues(new Uint32Array(4)).join('_')
  const lines=[
    'X-Unsent: 1','To: '+recipient,'Subject: TinCaviar - Richiesta di preventivo',
    'MIME-Version: 1.0','Content-Type: multipart/mixed; boundary="'+boundary+'"','',
    '--'+boundary,'Content-Type: text/plain; charset=utf-8','Content-Transfer-Encoding: 8bit','',
    plainBody(text)
  ]
  for(const file of quoteFiles(attachments,document)){
    const name=file.name
    lines.push('--'+boundary,'Content-Type: '+file.type+'; name="'+name+'"',
      'Content-Disposition: attachment; filename="'+name+'"','Content-Transfer-Encoding: base64','',await encode(file))
  }
  lines.push('--'+boundary+'--','')
  return new Blob([lines.join('\r\n')],{type:'message/rfc822'})
}
