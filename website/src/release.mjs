import {execFileSync} from 'node:child_process'
import {mkdirSync,mkdtempSync,rmSync,symlinkSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join,resolve} from 'node:path'
import {zipSync} from 'fflate'
import {siteFiles} from './site-files.mjs'
import {wordpressFiles} from './adapters/wordpress/package.mjs'

// Always build into a fresh dist. Never publish files left in a developer's preview.
function build(){
  const cwd=mkdtempSync(join(tmpdir(),'tincaviar-build-'))
  try{
    for(const dir of ['src','public','node_modules']){
      symlinkSync(resolve(dir),join(cwd,dir),'junction')
    }
    for(const script of ['src/build.mjs','src/check.mjs']){
      execFileSync(process.execPath,[script],{cwd,stdio:'inherit'})
    }
    return siteFiles(join(cwd,'dist'))
  }finally{
    rmSync(cwd,{recursive:true,force:true})
  }
}

function archive(name,files){
  const path='exports/tincaviar-'+name+'.zip'
  writeFileSync(path,zipSync(files,{level:6}))
  console.log(path)
}

const preview=process.argv.includes('--preview')
if(preview){
  if(!process.env.SITE_URL)throw Error('Provide the public preview address in SITE_URL.')
  delete process.env.GA_MEASUREMENT_ID
  delete process.env.GOOGLE_SITE_VERIFICATION
}
const files=build()
mkdirSync('exports',{recursive:true})
if(preview){
  for(const name of Object.keys(files)){
    if(name.endsWith('.html'))files[name]=Buffer.from(files[name].toString().replace('<head>','<head>\n<meta name="robots" content="noindex, nofollow">'))
  }
  files['.nojekyll']=Buffer.alloc(0)
  archive('preview',files)
}else{
  const {snapshot}=await import('./export.mjs')
  archive('wordpress',wordpressFiles(files,snapshot))
  archive('storefront',files)
}
