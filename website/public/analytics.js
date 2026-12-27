(() => {
  const id = document.currentScript.dataset.ga
  const canonical = new URL(document.querySelector('link[rel="canonical"]').href)
  const isLocal = /^(localhost|.*\.localhost|.*\.local|127\..*|0\.0\.0\.0|\[::1\])$/.test(location.hostname)
  const canLoad = id && !isLocal && location.protocol === 'https:' && location.origin === canonical.origin
  const actions = new Map([
    ['open','quote_open'],['review','quote_review'],['sent','generate_lead'],
    ['preview','quote_local_test'],['copy','quote_copy']
  ])
  let enabled = false
  let loaded = false

  // Keep the preview observable without storing events or contacting a third party.
  function track(event,fields={}) {
    const data = {page_path:canonical.pathname,...fields}
    document.dispatchEvent(new CustomEvent('tc:analytics',{detail:{event,...data}}))
    if (enabled) window.gtag('event',event,data)
  }
  document.addEventListener('tc:quote',({detail})=>{
    const action = actions.get(detail?.action)
    if (!action) return
    const product = detail.product
    const valid = Array.from(document.querySelectorAll('#tq-dialog select[name=product] option')).some(o=>o.value===product)
    track(action,valid?{product_id:product}:{})
  })
  document.addEventListener('click',e=>{
    const link = e.target.closest('a[href]')
    if (!link || link.closest('#tq-dialog')) return
    if (link.hostname==='tincaviar.com' && /^\/(en\/)?(products|collections)\//.test(link.pathname)) {
      track('shop_click')
    } else if (['mailto:','tel:'].includes(link.protocol) || link.hostname==='wa.me') {
      track('contact_click',{channel:link.protocol==='mailto:'?'email':link.protocol==='tel:'?'phone':'whatsapp'})
    }
  })
  track('page_view')
  if (ENABLE_GA && canLoad) {

  // Basic consent mode. The site does not load gtag.js while waiting for permission.
  const key = 'tc-analytics-choice'
  const denied = {ad_storage:'denied',ad_personalization:'denied',ad_user_data:'denied',analytics_storage:'denied'}
  function applyConsent(allowed) {
    if (allowed===enabled) return
    enabled = allowed
    window['ga-disable-'+id] = !allowed
    if (!allowed) {
      window.gtag('consent','update',denied)
      for (const part of document.cookie.split(';')) {
        const name = part.split('=')[0].trim()
        if (name.startsWith('tcga_')) document.cookie = name+'=; Max-Age=0; Path=/; Secure; SameSite=Lax'
      }
      return
    }
    if (loaded) {
      window.gtag('consent','update',{analytics_storage:'granted'})
      return
    }
    loaded = true
    window.dataLayer = window.dataLayer || []
    window.gtag = function(){ window.dataLayer.push(arguments) }
    window.gtag('consent','default',denied)
    window.gtag('consent','update',{analytics_storage:'granted'})
    window.gtag('js',new Date())
    // Never pass a request URL, referrer, contact details, quote notes or search strings.
    window.gtag('config',id,{
      page_location:canonical.href, page_referrer:'', send_page_view:false,
      cookie_prefix:'tcga',cookie_domain:'none',cookie_path:'/',
      allow_google_signals:false,allow_ad_personalization_signals:false
    })
    window.gtag('event','page_view',{page_path:canonical.pathname})
    const script = document.createElement('script')
    script.async = true
    script.referrerPolicy = 'no-referrer'
    script.src = 'https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id)
    document.head.append(script)
  }

  const toggle = document.createElement('button')
  toggle.type = 'button'
  toggle.className = 'bare tc-privacy-toggle'
  toggle.textContent = 'Preferenze sui cookie'
  toggle.setAttribute('aria-controls','tc-privacy')
  const prompt = document.createElement('section')
  prompt.id = 'tc-privacy'
  prompt.setAttribute('aria-label',toggle.textContent)
  prompt.innerHTML = `<p>Possiamo usare i cookie di Google Analytics per misurare le visite e l’uso del modulo di preventivo? Puoi modificare la tua scelta in fondo alla pagina.</p>
    <div><button type="button" class="btn outline">Rifiuta</button>
    <button type="button" class="btn outline" data-allow>Accetta i cookie di analisi</button></div>`
  function show(visible) {
    prompt.hidden = !visible
    toggle.setAttribute('aria-expanded',String(visible))
  }
  const footer = document.querySelector('.foot-base div') || document.querySelector('footer')
  if (!footer) return
  footer.append(toggle)
  document.body.append(prompt)
  toggle.addEventListener('click',()=>{
    show(prompt.hidden)
    if (!prompt.hidden) prompt.querySelector('button').focus()
  })
  prompt.addEventListener('click',e=>{
    const button = e.target.closest('button')
    if (!button) return
    const allowed = button.hasAttribute('data-allow')
    try { localStorage.setItem(key,allowed?'allow':'decline') } catch {}
    applyConsent(allowed)
    show(false)
    if (footer.getBoundingClientRect().top<innerHeight) toggle.focus({preventScroll:true})
  })
  function sync() {
    let choice
    try { choice=localStorage.getItem(key) } catch {}
    applyConsent(choice==='allow')
    show(!choice)
  }
  window.addEventListener('storage',e=>{ if (!e.key || e.key===key) sync() })
  window.addEventListener('pageshow',e=>{ if(e.persisted) sync() })
  sync()
  }
})()
