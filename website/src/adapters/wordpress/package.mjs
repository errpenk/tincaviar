import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {siteURL} from '../../config.mjs'

// Only the head contains absolute *site* URLs. A shop link in the body can
// point at the same domain and must still go to Shopify when WordPress moves.
function template(html,assets){
  const end=html.indexOf('</head>')
  if(end<0)throw Error('Missing document head')
  const head=html.slice(0,end).replaceAll(siteURL,'@@HOME@@/')
    .replaceAll(/@@HOME@@\/(images|products)\//g,'@@ASSETS@@/$1/')
  return (head+html.slice(end)).replaceAll(
    /((?:href|src|srcset|data-src|data-hover-src|data-cover)=")(?:\.\.?\/)+([^"]+)"/g,
    (match,attr,path)=>assets.has(path.split(/[?#]/)[0])?attr+'@@ASSETS@@/'+path+'"':match
  )
}

// The host serves these files directly, including deferred scripts, fonts and
// WebGL textures. A new asset directory prevents mixed versions after updates.
export function wordpressFiles(files,{routes,redirects}){
  const assets=new Map(Object.entries(files).filter(([name])=>!name.endsWith('.html')&&!['robots.txt','sitemap.xml'].includes(name)))
  const hash=createHash('sha256')
  for(const name of [...assets.keys()].sort())hash.update(name).update(assets.get(name))
  const folder='assets-'+hash.digest('hex').slice(0,12)+'/'
  const pages={}
  const plugin={'tincaviar.php':readFileSync(new URL('tincaviar.php',import.meta.url))}
  for(const [name,data] of assets)plugin[folder+name]=data
  function add(path,document){
    const file='views/'+Object.keys(pages).length+'.json'
    pages[path]=file
    plugin[file]=Buffer.from(JSON.stringify(document))
  }
  for(const {path} of routes){
    const html=files[path.slice(1)+'index.html'].toString()
    add(path,template(html,assets))
  }
  add('/sitemap.xml',files['sitemap.xml'].toString().replaceAll(siteURL,'@@HOME@@/'))
  plugin['routes.json']=Buffer.from(JSON.stringify({assets:folder,pages,redirects}))
  return Object.fromEntries(Object.entries(plugin).map(([name,data])=>['tincaviar/'+name,data]))
}
