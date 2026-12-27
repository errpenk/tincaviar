import {readFileSync,readdirSync} from 'node:fs'
import {join,relative} from 'node:path'

// Fail closed if a new file type or a private file slips into the generated tree.
export function siteFiles(root){
  const files={}
  for(const entry of readdirSync(root,{recursive:true,withFileTypes:true})){
    if(entry.isDirectory()||entry.name==='.DS_Store')continue
    const path=join(entry.parentPath,entry.name)
    const name=relative(root,path).replaceAll('\\','/')
    if(!entry.isFile()||!/^([\w-]+\/)*[\w-]+\.(html|css|js|csv|xml|txt|svg|jpg|webp|png|woff2)$/.test(name)){
      throw Error('Unexpected public file: '+name)
    }
    files[name]=readFileSync(path)
  }
  return files
}
