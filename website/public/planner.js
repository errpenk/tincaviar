const form = document.getElementById('planner')
const {format,units}=form.elements
const submit = form.querySelector('[data-quote]')
const cart = form.querySelector('[data-cart]')
const error = form.querySelector('#planner-error')
const currency = digits => new Intl.NumberFormat('it-IT',{
  style:'currency',currency:'EUR',minimumFractionDigits:digits,maximumFractionDigits:digits
})
const euros=currency(2)
const unitEuros=currency(4)
const count = n=>n.toLocaleString('it-IT')
function recalculate() {
  const {pack,cents,variant}=format.selectedOptions[0].dataset
  const valid=units.validity.valid
  submit.disabled=!valid
  error.hidden=valid
  units.setAttribute('aria-invalid',String(!valid))
  form.querySelector('[data-carton-price]').textContent=euros.format(cents/100)+' per '+pack+' lattine'
  form.querySelector('[data-unit-price]').textContent=unitEuros.format(cents/(100*pack))

  // Always multiply whole cartons by the stored price in cents. Some unit
  // prices (notably 250 g and 1 kg) are recurring decimals.
  const cartons=Math.ceil(units.valueAsNumber/pack)
  form.querySelector('[data-quantity]').textContent=valid ? count(cartons)+(cartons===1?' cartone':' cartoni')+' · '+count(cartons*pack)+' lattine' : '—'
  form.querySelector('[data-total]').textContent=valid ? euros.format(cartons*cents/100) : '—'
  if (!valid) {
    delete submit.dataset.cartons
    cart.removeAttribute('href')
    return
  }
  submit.dataset.size=format.value
  submit.dataset.cartons=cartons
  // Build a permalink only. The visitor chooses whether to open the store.
  cart.href=form.dataset.cartBase+variant+CART_SEPARATOR+cartons+CART_QUERY
}
form.addEventListener('input',recalculate)
form.addEventListener('change',recalculate)
form.addEventListener('submit',e=>{ e.preventDefault(); submit.click() })
window.addEventListener('pageshow',recalculate)
recalculate()
