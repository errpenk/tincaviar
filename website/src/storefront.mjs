import * as store from './adapters/shopify.mjs'
import {standard} from './content/catalog.mjs'

// Only the current storefront needs external checkout IDs.
export const {shop,cartBase,newsletter,newsletterAction,regionalStore,policies}=store
export const storeVariants=standard.variants.map(variant=>{
  const storeId=store.variantIds[variant.id]
  if(!storeId)throw Error('Missing store variant for '+variant.id)
  return {...variant,storeId}
})

// The two client scripts receive the cart link format at build time.
export const cartDefines={
  STORE_HOST:JSON.stringify(new URL(shop).hostname),
  CART_BASE_URL:JSON.stringify(cartBase),
  CART_SEPARATOR:JSON.stringify(store.cartSeparator),
  CART_QUERY:JSON.stringify(store.cartQuery)
}
