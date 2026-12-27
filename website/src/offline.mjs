import {cpSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync, copyFileSync} from 'node:fs'
import {join,resolve} from 'node:path'
import {tmpdir} from 'node:os'
import {execFileSync} from 'node:child_process'

// Browsers may block a font request between two file:// URLs. Inline the
// fonts only in the offline copy, keeping the licences and web build intact.
const target=resolve('../TinCaviar-Studio-Preview.zip')
const stage=mkdtempSync(join(tmpdir(),'tincaviar-export-'))
const root=join(stage,'site')
const archive=join(stage,'preview.zip')
try {
  cpSync('dist',root,{recursive:true})
  const css=join(root,'styles.css')
  const styles=readFileSync(css,'utf8').replace(/url\(["']?(fonts\/[\w-]+\.woff2)["']?\)/g,(_,name)=>{
    const data=readFileSync(join(root,name)).toString('base64')
    return 'url(data:font/woff2;base64,'+data+')'
  })
  writeFileSync(css,styles)
  // Keep the gallery lighting textures readable on file:// as well.
  for(const name of readdirSync(join(root,'models'))){
    const path=join(root,'models',name)
    const texture=readFileSync(join(root,'images/studio',name.replace('.js','.webp'))).toString('base64')
    writeFileSync(path,readFileSync(path,'utf8')+'document.currentScript.viewer.catalogue.source="data:image/webp;base64,'+texture+'";')
  }
  // Both the 3D texture loader and the 2D foil sampler need readable pixels on file://.
  for(const script of ['packing.js','artwork.js']){
    const scene=join(root,script)
    let code=readFileSync(scene,'utf8')
    for(const [path,type] of [['images/tincaviar-pdf26.png','png'],['products/tc-cofanetto.jpg','jpeg']]){
      const texture=readFileSync(join(root,path)).toString('base64')
      code=code.replaceAll(path,'data:image/'+type+';base64,'+texture)
    }
    writeFileSync(scene,code)
  }
  for(const name of readdirSync(root,{recursive:true})){
    if(!name.endsWith('index.html'))continue
    const path=join(root,name)
    const html=readFileSync(path,'utf8').replace(/<link rel="preload"[^>]* as="font"[^>]*>\s*/g,'')
    writeFileSync(path,html)
  }
  execFileSync('zip',['-qr',archive,'.','-x','*.DS_Store','*.woff2'],{cwd:root})
  copyFileSync(archive,target)
  console.log(target)
} finally {
  rmSync(stage,{recursive:true,force:true})
}
