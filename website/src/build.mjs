import {registerHooks} from 'node:module'
import {readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {parse,compileScript} from 'vue/compiler-sfc'

// Compile the single-file components in memory for static rendering only.
registerHooks({
  load(url,context,next) {
    if (!url.endsWith('.vue')) return next(url,context)
    const filename=fileURLToPath(url)
    const {descriptor,errors}=parse(readFileSync(filename,'utf8'),{filename})
    if (errors.length) throw errors[0]
    const {content}=compileScript(descriptor,{
      id:filename.split('/').pop(),inlineTemplate:true,isProd:true,
      templateOptions:{ssr:true}
    })
    return {format:'module',source:content,shortCircuit:true}
  }
})
await import('./render.mjs')
