import {execFileSync} from 'node:child_process'
import {mkdirSync,mkdtempSync,readFileSync,rmSync,symlinkSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join,resolve} from 'node:path'
import {unzipSync,zipSync} from 'fflate'
import {cmsSnapshot} from './adapters/cms.mjs'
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

const archivePath=name=>'exports/tincaviar-'+name+'.zip'

// Compare the packaged payload, independently of ZIP timestamps. Never
// regenerate the artifact under test when running the pre-deployment check.
function verify(path,expected){
  const actual=unzipSync(readFileSync(path))
  const changed=Object.keys(expected).filter(key=>!actual[key]||!Buffer.from(expected[key]).equals(actual[key]))
  const extra=Object.keys(actual).filter(key=>!Object.hasOwn(expected,key))
  if(changed.length||extra.length)throw Error(path+' differs from the current source. Rebuild with npm run package. First differences: '+[...changed,...extra].slice(0,6).join(', '))
  console.log('Verified '+Object.keys(expected).length+' files in '+path)
}

function archive(name,files){
  mkdirSync('exports',{recursive:true})
  const path=archivePath(name)
  writeFileSync(path,zipSync(files,{level:6}))
  if(name==='wordpress')verify(path,files)
  console.log(path)
}

const preview=process.argv.includes('--preview')
if(preview){
  if(!process.env.SITE_URL)throw Error('Provide the public preview address in SITE_URL.')
  delete process.env.GA_MEASUREMENT_ID
  delete process.env.GOOGLE_SITE_VERIFICATION
}
const files=build()
if(process.argv.includes('--verify')){
  verify(archivePath('wordpress'),wordpressFiles(files,cmsSnapshot()))
}else if(preview){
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
