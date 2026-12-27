import {mkdir,writeFile} from 'node:fs/promises'
import {cmsSnapshot} from './adapters/cms.mjs'

export const snapshot=cmsSnapshot()
await mkdir('exports',{recursive:true})
await writeFile('exports/tincaviar.json',JSON.stringify(snapshot,null,2)+'\n')
console.log('Exported %d products and %d routes to exports/tincaviar.json',snapshot.products.length,snapshot.routes.length)
