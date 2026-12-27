import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {editorData} from './content.mjs'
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
  const plugin={},views={},bindings={}
  for(const name of ['tincaviar.php','bag.php','mail.php','migration.php','legacy.json','records.php','catalog.php','render.php','variants.php','metadata.php','admin.php','admin.js','admin.css','front.js']){
    plugin[name]=readFileSync(new URL(name,import.meta.url))
  }
  for(const [name,data] of assets)plugin[folder+name]=data
  function add(path,document){
    const file='views/'+Object.keys(pages).length+'.json'
    pages[path]=file
    plugin[file]=Buffer.from(JSON.stringify(document))
  }
  for(const {path} of routes){
    const html=files[path.slice(1)+'index.html'].toString()
    const key=path.slice(1,-1)||'@home'
    views[key]=template(html,assets)
    add(path,views[key])
  }
  add('/sitemap.xml',files['sitemap.xml'].toString().replaceAll(siteURL,'@@HOME@@/'))
  const {data,bindingsBySlug}=editorData(views)
  plugin['records.json']=Buffer.from(JSON.stringify(data))
  for(const [key,ranges] of Object.entries(bindingsBySlug)){
    const name='bindings/'+Object.keys(bindings).length+'.json'
    bindings[key]=name
    plugin[name]=Buffer.from(JSON.stringify(ranges))
  }
  plugin['routes.json']=Buffer.from(JSON.stringify({assets:folder,pages,redirects,bindings}))
  return Object.fromEntries(Object.entries(plugin).map(([name,data])=>['tincaviar/'+name,data]))
}
