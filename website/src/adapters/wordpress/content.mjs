import {fieldIds,anchorFor} from './fields.mjs'
import {parse} from '@vue/compiler-dom'
import {pages} from '../../content/site.mjs'
import {groups,tinGroups} from '../../content/collections.mjs'
import {requests} from '../../content/requests.mjs'
import {storeVariants} from '../../storefront.mjs'
import {quoteDialog,inquiryLabels} from '../../quote.mjs'
import {salesEmail,salesWhatsApp,phone,whatsapp} from '../../layout.mjs'

const phoneText=phone.match(/>([^<]+)</)[1]
const whatsappText=whatsapp.match(/>([^<]+)</)[1]
const phoneURL=phone.match(/href="([^"]+)"/)[1]
const asset=src=>src?'@@ASSETS@@'+src:''
const linkedNames=new Map(pages.filter(i=>i.slug).map(i=>[i.name,i.slug]))
const productKey=slug=>slug||'@home'
const field=(kind,group,label,value,options={})=>({kind,group,label,value,...options})
const labels={
  h1:'主标题',h2:'标题',h3:'小标题',h4:'小标题',p:'段落',dt:'规格名称',dd:'规格内容',
  a:'链接文字',button:'按钮',summary:'折叠标题',strong:'强调文字',small:'说明',figcaption:'图片说明',
  th:'表头',td:'表格',label:'标签',legend:'选项组',li:'列表',option:'选项'
}
const sections={
  campaign:'首页轮播',comparison:'工艺对比',assembly:'装箱演示',designer:'定制器',network:'配送网络',suppliers:'批发供应',
  dining:'原站文章轮播',faq:'常见问题',questions:'常见问题',brief:'产品信息',lookbook:'产品详情',
  'brief-story':'产品说明与规格',live:'360° 预览',pairings:'相关推荐',banner:'页面首屏',
  'render-note':'图片与咨询提示',assortment:'产品分类',planner:'批发计算器','trade-body':'采购服务',
  journal:'文章列表',guide:'采购指南',choice:'包装选择',feature:'图文介绍','supply-spread':'图片与介绍',
  showcase:'首页产品卡片',choices:'产品切换', 'size-table':'规格表',specs:'规格',chapter:'产品系列',story:'产品系列',chapterlist:'产品系列',
  'origin-cta':'定制入口','product-info':'产品信息','menu-grid':'主菜单','foot-top':'页脚','foot-base':'版权与政策'
}
function seed(item){
  const {slug,name,title,description,product:p}=item
  const type=p?'product':item.type==='article'?'article':'page'
  const record={slug:productKey(slug),type,name,title,description,cover:asset(item.tile||item.image),fields:{}}
  if(type==='article')Object.assign(record,{body:item.body.trim(),summary:item.intro,sort:0})
  if(p){
    const group=tinGroups.find(g=>g.items.includes(slug))?.id||groups.find(g=>g.items.includes(slug)).slug
    Object.assign(record,{
      category:requests.find(r=>r.slug===slug).category,group,model:p.key,sort:0,
      related:p.related.filter(s=>pages.some(i=>i.slug===s&&i.product)),
      gallery:p.gallery.map(({src,alt,caption,title})=>({src:asset(src),alt,caption:caption||'',title:title||''}))
    })
    if(p.subtitle)record.subtitle=p.subtitle
    if(p.intro)record.summary=p.intro
    if(p.summary)record.fields.product_summary=field('textarea','搜索引擎','产品结构化摘要',p.summary)
    if(p.variants?.length){
      for(const v of storeVariants){
        const section='标准箱价与数量'
        record.fields['price_'+v.id]=field('number',section,v.size+' · 每箱参考价（欧分）',v.estimateCents,{min:1,max:999999999})
        record.fields['pack_'+v.id]=field('number',section,v.size+' · 每箱罐数',v.unitsPerCarton,{min:1,max:999999})
      }
    }
  }
  return record
}

function assetValue(attr,value){
  if(attr.startsWith('data-')&&value.startsWith('/'))return asset(value)
  return value
}
function hrefValue(value){
  if(value.startsWith('#'))return '/'+value
  return value.replace(/^(?:\.\.?\/)+/,'/')
}

// Use the Vue parser only at build time. Save byte ranges, not re-serialized DOM.
// The PHP renderer changes just the edited values and cannot alter the template.
function bindings(html,record,shared,records,ids){
  const spans=[]
  let last=0,bytes=0
  function bind(node,owner,key,format='text',trim=false){
    const raw=node.loc.source
    const skip=trim?raw.length-raw.trimStart().length:1
    const value=trim?raw.trim():raw.slice(1,-1)
    const start=node.loc.start.offset+skip
    if(start<last)throw Error('Overlapping fields: '+record.slug+' '+key)
    bytes+=Buffer.byteLength(html.slice(last,start))
    const length=Buffer.byteLength(value)
    spans.push([bytes,length,owner.slug,key,format])
    last=start+value.length
    bytes+=length
  }
  const seen=new Set()
  function editable(node,owner,definition,anchor,format='text',trim=false){
    const key=ids.resolve(owner,definition,anchor)
    if(seen.has(key))throw Error('Two controls target the same WordPress field: '+key)
    seen.add(key)
    owner.fields[key]??=definition
    bind(node,owner,key,format,trim)
  }
  function visit(node,state){
    if(node.type===2){
      const value=node.content.trim()
      if(!value||!/[\p{L}\p{N}]/u.test(value)||/^\d+(\s*\/\s*\d+)?$/.test(value))return
      const {owner,section,tag}=state
      // The short carton summary and the specification table share one editable value.
      if(state.parent==='special-pack'){
        const key=ids.resolve(owner,field('text','规格','规格内容',value),state.anchor)
        return bind(node,owner,key,'text',true)
      }
      if(value===salesEmail)return bind(node,shared,'email_sales','text',true)
      if(value===phoneText)return bind(node,shared,'phone_sales','text',true)
      if(value===whatsappText)return bind(node,shared,'whatsapp_sales','text',true)
      for(const k of ['name','summary','subtitle']){
        if(value===owner[k])return bind(node,owner,k,'text',true)
      }
      const reference=tag==='h1'&&owner.type==='product'?owner.slug:linkedNames.get(value)
      const definition=field(value.length>75?'textarea':'text',section,labels[tag]||'文字',value,
        reference?{reference}:{})
      editable(node,owner,definition,state.anchor,'text',true)
      return
    }
    if(node.type!==1)return
    const tag=node.tag
    const props=Object.fromEntries(node.props.filter(p=>p.value).map(p=>[p.name,p.value]))
    const classes=props.class?.content.split(' ')||[]
    const anchor=anchorFor(state.anchor,props,classes)
    const has=name=>classes.includes(name)
    // A card can appear in several directories. Edit its caption and default
    // request once, on the linked product, alongside its cover and subtitle.
    if(has('tile-grid')){
      for(const card of node.children.filter(n=>n.tag==='article')){
        const button=card.children.find(n=>n.tag==='button')
        const prop=name=>button?.props.find(p=>p.name===name)?.value
        const target=records[prop('data-quote')?.content]
        if(!target)continue
        const paired=record.type==='product'
        const link=card.children.find(n=>n.tag==='a')
        const info=link?.children.find(n=>n.props?.some(p=>p.value?.content==='tile-name'))
        const caption=info?.children.find(n=>n.tag==='span')?.children[0]
        if(caption?.type===2){
          const key=paired?'card_related':record.slug==='caviar-tins'?'card_tins':'card_equipment'
          const label=paired?'推荐卡片说明':record.slug==='caviar-tins'?'罐型目录说明':'设备与配件目录说明'
          target.fields[key]??=field('text','目录卡片',label,caption.content.trim())
          bind(caption,target,key,'text',true)
        }
        const note=prop('data-notes')
        if(!paired&&note){
          target.fields.card_note??=field('textarea','目录卡片','目录询价备注',note.content)
          bind(note,target,'card_note','attr')
        }
      }
      return
    }
    if(['svg','style','script','head','canvas','noscript'].includes(tag)||
      has('frames')||has('film')||has('photo-track')||has('angles')||has('density')||
      has('prose')||has('trade-index')||
      tag==='span'&&(state.parent==='range-bar'||node.props.some(p=>p.name==='data-project-summary'))||
      state.articleList&&tag==='a'||tag==='option'&&props['data-variant'])return
    // The homepage subscription copy now appears next to the shared footer form.
    const homeCopy=record.slug==='@home'&&props.id?.content==='newsletter'
    const owner=tag==='main'||homeCopy?record:state.owner
    let section=tag==='main'?'正文':state.section
    const named=classes.find(c=>Object.hasOwn(sections,c))
    if(named)section=sections[named]
    if(tag==='footer'&&owner===shared)section='页脚'
    if(has('campaign-photos')||has('campaign-titles')||has('campaign-intros')){
      let n=0
      for(const child of node.children){
        if(child.type===1)visit(child,{...state,owner,section:'首页轮播 · '+(++n)})
      }
      return
    }
    for(const [attr,p] of Object.entries(props)){
      const raw=p.content
      if(!raw)continue
      let value=raw,kind='text',label,format='attr'
      if(['src','srcset','data-preview','data-default-preview','data-cover'].includes(attr)){
        value=assetValue(attr,raw)
        if(!value.startsWith('@@ASSETS@@/'))continue
        if(value===owner.cover&&record.slug!=='@home'){
          bind(p,owner,'cover')
          continue
        }
        kind='image'
        label=attr==='srcset'?(props.media?'手机竖图':'桌面横图'):tag==='img'&&section.startsWith('首页轮播')?'后备图':'图片'
        if(attr.includes('preview')){label='菜单预览图';format='preview'}
      }else if(attr==='href'||attr==='data-href'){
        if(raw===('mailto:'+salesEmail)){bind(p,shared,'email_sales','email');continue}
        if(raw===phoneURL){bind(p,shared,'phone_sales','tel');continue}
        if(raw===salesWhatsApp||raw.startsWith(salesWhatsApp+'?')){
          bind(p,shared,'whatsapp_sales','whatsapp')
          continue
        }
        if(raw==='#top'||raw==='#main'||raw.startsWith('mailto:')||raw.includes('wa.me/')&&raw.includes('?')||props.download||props['data-shop']||props['data-filter']||raw.startsWith('#')&&owner!==shared)continue
        // One header shortcut targets the current page on the homepage and
        // the designer page from elsewhere. Keep a single editable setting.
        value=owner===shared&&props['aria-label']?.content==='Personalizza'?'/#designer':hrefValue(raw)
        kind='url';label='链接地址';format='url'
      }else if(attr==='alt')label='图片替代文字'
      else if(attr==='data-short')label='窄屏短标题'
      else if(attr==='data-notes'){label='询价备注';kind='textarea'}
      else if(attr==='data-intro'){label='城市说明';kind='textarea'}
      else if(attr==='data-credit')label='图片来源'
      else if(attr==='placeholder')label='输入提示'
      else if(attr==='title')label='悬停提示'
      else continue
      editable(p,owner,field(kind,section,label,value),anchor,format)
    }
    for(const child of node.children)visit(child,{owner,section,tag,anchor,parent:classes[0],articleList:has('journal')})
  }
  const dom=parse(html,{comments:false})
  for(const node of dom.children)visit(node,{owner:shared,section:'导航栏'})
  return spans
}

export function editorData(views){
  const ids=fieldIds()
  const global={slug:'@global',type:'global',name:'全站设置',fields:{
    email_sales:field('email','联系方式','业务邮箱',salesEmail),
    phone_sales:field('phone','联系方式','电话（含国际区号）',phoneText),
    whatsapp_sales:field('phone','联系方式','WhatsApp（含国际区号）',whatsappText)
  }}
  // Lazy dialogs are not in the page markup. Include their editorial text too.
  function dialog(node,group){
    if(node.tag==='svg'||node.tag==='option')return
    const text=node.type===2?node.content.trim():node.props?.find(p=>p.name==='placeholder')?.value?.content
    if(text&&/\p{L}/u.test(text)){
      const definition=field(text.length>75?'textarea':'text',group,'文字',text,{dialog:true})
      global.fields[ids.resolve(global,definition)]=definition
    }
    for(const child of node.children||[])dialog(child,group)
  }
  dialog(parse(quoteDialog(requests)),'询价表单')
  for(const content of Object.values(inquiryLabels))dialog({type:2,content},'询价表单')
  dialog(parse('<div>Cerca su TinCaviar<input placeholder="Cerca prodotti, formati o servizi"><span>Formati più richiesti</span><span>Prodotti e servizi</span><span>Prova con «30 g», «sottovuoto» o «spedizioni».</span></div>'),'站内搜索')
  const records={'@global':global},bindingsBySlug={}
  for(const item of pages)records[productKey(item.slug)]=seed(item)
  for(const record of Object.values(records)){
    if(record===global)continue
    const html=views[record.slug]
    const coverLabel=html.match(/<small class="cover-label">([^<]+)<\/small>/)
    if(coverLabel&&record.gallery?.length)record.gallery[0].title=coverLabel[1]
    bindingsBySlug[record.slug]=bindings(html,record,global,records,ids)
  }
  ids.verify()
  const data={
    records,schema:1,
    requests:requests.map(({slug,name,category,tailored})=>({slug,name,category,tailored:!!tailored})),
    groups:Object.fromEntries([...tinGroups,...groups].map(g=>[g.id||g.slug,g.name])),
    models:Object.fromEntries(pages.filter(i=>i.product).map(p=>[p.product.key,p.name])),
    collections:Object.fromEntries(pages.filter(i=>i.type==='collection').map(i=>[i.slug,i.items])),
    variants:storeVariants.map(({id,size,storeId})=>({id,size,storeId}))
  }
  return {data,bindingsBySlug}
}
