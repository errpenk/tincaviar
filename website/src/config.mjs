// Only public, build-time URLs. The storefront may move independently of checkout.
export function baseURL(name,value){
  const url=new URL(value)
  if(!['https:','http:'].includes(url.protocol)||url.username||url.password||/[?#]/.test(url.href)){
    throw Error(name+' must be an HTTP(S) URL without credentials, query or fragment.')
  }
  if(!url.pathname.endsWith('/'))url.pathname+='/'
  return url.href
}

export const siteURL=baseURL('SITE_URL',process.env.SITE_URL||'https://tincaviar.com/')
export const storeURL=baseURL('SHOPIFY_STORE_URL',process.env.SHOPIFY_STORE_URL||'https://tincaviar.com/')
if(new URL(storeURL).origin+'/'!==storeURL||!storeURL.startsWith('https://')){
  throw Error('SHOPIFY_STORE_URL must be the HTTPS root of the existing shop.')
}
