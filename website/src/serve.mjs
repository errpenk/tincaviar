import http from 'node:http'
import {readFile} from 'node:fs/promises'
import path from 'node:path'
import {gzipSync} from 'node:zlib'

const live=process.argv.includes('--mail-only')
const port=Number(process.env.PORT)||(live?4178:4177)
const quote=live ? (await import('./inquiries.mjs')).quotationService({port,live}) : null
const root=path.resolve('dist')
const mime={
  '.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8',
  '.xml':'application/xml; charset=utf-8','.txt':'text/plain; charset=utf-8','.csv':'text/csv; charset=utf-8',
  '.woff2':'font/woff2','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp'
}
const aliases=new Map([
  ['/zh/','/'],
  ['/vacuum-caviar-tin/','/vacuum-caviar-tins/'],
  ['/original-caviar-tin/','/original-caviar-tins/'],
  ['/custom-caviar-tin-with-logo/','/custom-caviar-tins/'],
  ['/tincaviar/','/caviar-tins-china/'],
  ['/original-tin-opening-key/','/ot-caviar-tin-opener/'],
  ['/digital-portion-scale/','/digital-scale/'],
  ['/tin-utensil-sterilizer/','/tin-tool-sterilizer/'],
  ['/how-to-open-a-caviar-tin/','/blog/how-to-open-a-caviar-tin/']
])
const server=http.createServer(async (req,res)=>{
  res.setHeader('X-Robots-Tag','noindex')
  res.setHeader('X-Content-Type-Options','nosniff')
  if(req.url==='/api/quote'){
    if(quote)return quote(req,res)
    return res.writeHead(req.method==='GET'?200:405,{'Content-Type':'application/json','Allow':'GET','Cache-Control':'no-store'}).end('{"mode":"review"}')
  }
  if(live)return res.writeHead(404).end()
  if(!['GET','HEAD'].includes(req.method)) return res.writeHead(405,{Allow:'GET, HEAD'}).end()
  try {
    const url=new URL(req.url,'http://127.0.0.1')
    const pathname=decodeURIComponent(url.pathname)
    if(!/^\/[A-Za-z0-9._/-]*$/.test(pathname)||pathname.includes('//')||pathname.includes('..')) throw Error()
    let route=pathname.replace(/\/index\.html$/,'/')
    if(!path.extname(route)&&!route.endsWith('/')) route+='/'
    route=aliases.get(route) || route
    if(route!==pathname) return res.writeHead(308,{Location:route+url.search}).end()
    const file=path.resolve(root,'.'+route+(route.endsWith('/')?'index.html':''))
    if(!file.startsWith(root+path.sep)) throw Error()
    const type=mime[path.extname(file)] || 'application/octet-stream'
    let data=await readFile(file)
    const headers={'Content-Type':type, 'Cache-Control':'no-cache',Vary:'Accept-Encoding'}
    if(type.startsWith('text/csv'))headers['Content-Disposition']='attachment; filename="tincaviar-formats.csv"'
    if(/^(text\/|application\/xml|image\/svg)/.test(type)&&/\bgzip\b/.test(req.headers['accept-encoding']||'')){
      headers['Content-Encoding']='gzip'
      data=gzipSync(data)
    }
    res.writeHead(200,{...headers,'Content-Length':data.length})
    res.end(req.method==='HEAD'?undefined:data)
  } catch {
    res.writeHead(404,{'Content-Type':'text/plain'}).end('Page not found.')
  }
})
server.requestTimeout=90000
server.listen(port,'127.0.0.1',()=>console.log(live?'Mail service on port '+port:'Local preview: http://127.0.0.1:'+port+'/ (no outbound email)'))
