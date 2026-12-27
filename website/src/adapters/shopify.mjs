// This store sells whole cartons. Keep its IDs out of the portable catalogue.
import {storeURL as store} from '../config.mjs'
export const shop=store+'products/tincaviar-lattine-per-caviale'
export const cartBase=new URL('/cart/',store).href
export const cartSeparator=':'
export const cartQuery='?storefront=true'
const footer='sections--34331226669388__footer'
export const newsletter=store+'#shopify-section-'+footer
export const newsletterAction=store+'contact#newsletter-form-'+footer
export const policies={privacy:store+'policies/privacy-policy',terms:store+'policies/terms-of-service',shipping:store+'policies/shipping-policy'}
export const regionalStore=lang=>store+(lang==='it'?'':lang)

export const variantIds={
  "10g": "57289455206732",
  "20g": "57636524261708",
  "30g": "57473741979980",
  "50g": "57473742012748",
  "100g": "57636562534732",
  "250g": "57636575347020",
  "500g": "57636584063308",
  "1000g": "57636592288076"
}
