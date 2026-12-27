import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {unzipSync} from 'fflate'
import {baseURL} from '../../config.mjs'

if(!process.argv[2])throw Error('Usage: npm run verify:wordpress -- https://your-staging-site.example/')
const home=baseURL('WordPress URL',process.argv[2])
const zip=unzipSync(readFileSync('exports/tincaviar-wordpress.zip'))
const read=name=>Buffer.from(zip['tincaviar/'+name])
const {pages,assets,redirects}=JSON.parse(read('routes.json'))

// Verify the installed archive without sending form data or following external links.
async function get(url,status=200){
  const res=await fetch(url,{redirect:'manual',signal:AbortSignal.timeout(20000)})
  assert.equal(res.status,status,url)
  return res
}
const index=await (await get(home)).text()
const script=index.match(/<script defer src="([^"]+\/site\.js)"/)?.[1]
assert(script,'Expected the TinCaviar site.js in the WordPress homepage')
const root=new URL('.',script)
assert.equal(root.origin,new URL(home).origin,'Keep WebGL textures and scripts on the storefront origin')
assert(root.pathname.endsWith('/'+assets),'Installed assets differ from the local release')

for(const [path,file] of Object.entries(pages)){
  const url=home+path.slice(1)
  const html=path==='/'?index:await (await get(url)).text()
  let expected=JSON.parse(read(file)).replaceAll('@@HOME@@/',home).replaceAll('@@ASSETS@@/',root.href)
  if(path!=='/sitemap.xml'){
    // Login plugins can change the public sign-in URL. The anonymous
    // response must contain only that URL and never an account or a nonce.
    const login=html.match(/<meta name="tc-login" content="([^"]+)">(?=<\/head>)/)
    assert(login && /^https?:$/.test(new URL(login[1],home).protocol),'Missing login link: '+url)
    expected=expected.replace('</head>',()=>login[0]+'</head>')
  }
  assert(html===expected,'Page differs from the packaged version: '+url)
}
for(const [from,to] of Object.entries(redirects)){
  const query='?gift=1&progetto=example'
  const res=await get(home+from.slice(1)+query,308)
  assert.equal(res.headers.get('location'),home+to.slice(1)+query,from)
}
let count=0
for(const key of Object.keys(zip)){
  if(!key.startsWith('tincaviar/'+assets))continue
  const url=new URL(key.slice(('tincaviar/'+assets).length),root)
  const data=await (await get(url)).arrayBuffer()
  assert(Buffer.from(data).equals(zip[key]),'Asset differs from the packaged version: '+url)
  count++
}
console.log('Verified %d pages, sitemap, %d redirects and %d assets.',Object.keys(pages).length-1,Object.keys(redirects).length,count)
