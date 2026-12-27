import {writeFile} from 'node:fs/promises'

// The public origin is configured at build time, never inferred from the preview server.
const base = new URL(process.env.SITE_URL || 'https://tincaviar.com/')
if (!['https:', 'http:'].includes(base.protocol) || base.username || base.password || base.search || base.hash) {
  throw new Error('SITE_URL must be an HTTP(S) site URL with no credentials, query or fragment.')
}
if (!base.pathname.endsWith('/')) base.pathname += '/'
const verification = process.env.GOOGLE_SITE_VERIFICATION?.trim()
const measurementId = process.env.GA_MEASUREMENT_ID?.trim()
if (measurementId && !/^G-[A-Z0-9]+$/.test(measurementId)) throw new Error('Expected GA_MEASUREMENT_ID in G-… format.')

const escape = text => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"','&quot;').replaceAll("'",'&apos;')
const absolute = path => new URL(path.replace(/^\/+/, ''),base).href
const url = p => absolute(p.slug ? p.slug+'/' : '')
const name = p => p.name || p.title.split('|')[0].trim()
const language = p => p.lang || 'it'
const reference = id => ({'@id':id})
const organization = {
  '@type':'Organization', '@id':base.href+'#organization', name:'TinCaviar', url:base.href,
  email:'info@tincaviar.com', telephone:'+39335304243',
  address:{'@type':'PostalAddress', streetAddress:'Via Tuscania 9', postalCode:'01028', addressLocality:'Orte', addressCountry:'IT'}
}
const publisher = reference(organization['@id'])
const website = {'@type':'WebSite','@id':base.href+'#website',url:base.href,name:'TinCaviar',publisher}

function breadcrumbs(item,pages) {

  const find = slug => pages.find(p=>p.slug===slug && language(p)===language(item))
  const home = find('')
  if (!home || home.slug===item.slug) return
  const trail = [home]
  const parent = find(item.parent) ||
    find(item.slug.split('/').slice(0,-1).join('/')) ||
    (item.type==='article' && find('blog'))
  const group = pages.find(p=>p.type==='collection' && language(p)===language(item) && p.items?.includes(item.slug))
  const middle = parent && parent!==home ? parent : group || (item.product && find('caviar-tins'))
  if (middle && middle!==home && middle.slug!==item.slug) trail.push(middle)
  trail.push(item)
  return {
    '@type':'BreadcrumbList','@id':url(item)+'#breadcrumbs',
    itemListElement:trail.map((p,i)=>({
      '@type':'ListItem',position:i+1,name:i===0?'Home':name(p),item:url(p)
    }))
  }
}

function structuredData(item,pages) {
  const canonical = url(item)
  const pageType = {about:'AboutPage',contact:'ContactPage',collection:'CollectionPage'}[item.type] || 'WebPage'
  const webpage = {
    '@type':pageType, '@id':canonical+'#webpage', url:canonical, name:item.title,
    description:item.description, inLanguage:language(item), isPartOf:reference(website['@id']),
    ...(item.image && {image:absolute(item.image)})
  }
  const graph = [organization,website,webpage]
  const trail = breadcrumbs(item,pages)
  if (trail) {
    graph.push(trail)
    webpage.breadcrumb = reference(trail['@id'])
  }
  let entity
  if (item.product) {
    // Inquiry-only catalogues do not establish price, inventory, ratings or a manufacturer.
    const p = item.product
    const photos = p.images?.length ? p.images : item.image?[item.image]:[]

    entity = {
      '@type':'Product','@id':canonical+'#product',url:canonical,
      name:p.name || name(item),
      description:p.summary || item.description,
      ...(photos.length && {image:photos.map(absolute)}),
      ...(p.sizes?.length && {size:p.sizes})
    }
  } else if (item.type==='article') {
    entity = {
      '@type':'BlogPosting','@id':canonical+'#article',url:canonical,
      headline:name(item),description:item.description,inLanguage:language(item),
      ...(item.image && {image:absolute(item.image)}), author:publisher,publisher
    }
  } else if (item.items?.length) {
    const links = [...new Set(item.items)].map(slug=>pages.find(p=>p.slug===slug)).filter(Boolean)
    if (links.length) entity = {
      '@type':'ItemList','@id':canonical+'#items',name:name(item),numberOfItems:links.length,
      itemListElement:links.map((p,i)=>({'@type':'ListItem',position:i+1,name:name(p),url:url(p)}))
    }
  }
  if (entity) {
    entity.mainEntityOfPage = reference(webpage['@id'])
    webpage.mainEntity = reference(entity['@id'])
    graph.push(entity)
  }
  // JSON-LD belongs in a raw text element. Never let a literal closing script tag through.
  return JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')
}

export function seoHead(item,pages) {
  const canonical = url(item)
  const image = item.image || item.product?.images?.[0]
  const meta = {
    'og:type':item.type==='article'?'article':'website',
    'og:site_name':'TinCaviar','og:url':canonical,'og:title':item.title,
    'og:description':item.description,'og:locale':'it_IT',
    'twitter:card':image?'summary_large_image':'summary','twitter:title':item.title,
    'twitter:description':item.description,
    ...(image && {'og:image':absolute(image),'twitter:image':absolute(image)})
  }
  return [
    `<link rel="canonical" href="${escape(canonical)}">`,
    ...Object.entries(meta).map(([field,text])=>`<meta ${field.startsWith('og:')?'property':'name'}="${field}" content="${escape(text)}">`),
    !item.slug && verification && `<meta name="google-site-verification" content="${escape(verification)}">`,
    `<script type="application/ld+json">${structuredData(item,pages)}</script>`,
    measurementId && '<link rel="stylesheet" href="/analytics.css">',
    `<script defer src="/analytics.js"${measurementId?' data-ga="'+measurementId+'"':''}></script>`
  ].filter(Boolean).join('\n')
}

export async function writeSEO(pages) {
  const locations = pages.map(url)
  if (new Set(locations).size!==pages.length) throw new Error('Duplicate canonical URL in sitemap.')
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...locations.map(loc=>`  <url><loc>${escape(loc)}</loc></url>`),
    '</urlset>',''
  ].join('\n')
  await Promise.all([
    writeFile('dist/sitemap.xml',xml),
    writeFile('dist/robots.txt',`User-agent: *\nAllow: /\n\nSitemap: ${absolute('sitemap.xml')}\n`)
  ])
}
