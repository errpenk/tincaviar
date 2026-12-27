import {pages,get} from '../content/site.mjs'
import {aliases} from '../content/redirects.mjs'
import {tinGroups,tins} from '../content/collections.mjs'
import slides from '../content/campaign.json' with {type:'json'}
import {products,trade,faqItems,stories} from '../content/sections.mjs'
import {guides} from '../content/guides.mjs'
import {tradePages} from '../content/trade.mjs'
import {requests} from '../content/requests.mjs'

// A portable snapshot for a future importer. Paths are relative to the site root,
// never a deployment prefix. Use slugs to resolve relations after creating records.
const collections=pages.filter(page=>page.type==='collection' && page.slug!=='blog')
function productRecord(page){
  const {slug,name,product:p,parent,tile}=page
  const variants=p.variants||[]
  return {
    slug,name,subtitle:p.subtitle,summary:p.summary||p.intro,description:p.description,
    primaryCollection:parent,
    collections:collections.filter(c=>c.items.includes(slug)).map(c=>c.slug),
    series:p.series,format:p.format,
    orderMode:variants.length?'carton':'inquiry',
    ...(variants.length && {currency:'EUR',minimumCartons:1}),
    variants,
    specifications:p.specs?.map(([label,value])=>({label,value})),
    support:p.support,
    inquiry:{
      note:p.note||p.support?.note,topic:p.topic,detail:p.detail,choices:p.choices,choiceLabel:p.choiceLabel,
      checks:p.checks?.map(([label,value])=>({label,value}))
    },
    thumbnail:tile,sourcePhoto:p.sourcePhoto,
    gallery:p.gallery.map(({src,alt,title,caption})=>({src,alt,title,caption})),
    related:p.related||p.support.links.map(link=>link.slug)
  }
}

export function cmsSnapshot(){
  return {
    schemaVersion:1,
    language:get('').lang,
    routes:pages.map(({slug,type,name,title,description,image,parent,inquiry})=>({
      slug,path:slug?'/'+slug+'/':'/',type,name,parent,inquiry,seo:{title,description,image}
    })),
    redirects:Object.fromEntries(aliases),
    home:{slides,sections:[products,trade],stories,faq:faqItems.map(([question,answer])=>({question,answer}))},
    collections:collections.map(({slug,name,parent,items,intro,image,alt})=>({
      slug,name,parent,items,intro,image,alt,
      ...(slug===tins.slug && {filters:tinGroups.map(({id,name,items})=>({id,name,items}))})
    })),
    products:pages.filter(page=>page.type==='product').map(productRecord),
    inquiries:requests.map(({slug,name,category})=>({slug,name,category})),
    services:tradePages,
    articles:guides
  }
}
