import {dimensions} from './dimensions.js'

// IDs refer to net weight, independently of display labels and external store IDs.
// Indicative EUR cents per carton. Special formats have no price or checkout variant.
export const defaultStockSize='30 g'
const stock=[
  {id:'10g',size:'10 g',unitsPerCarton:500,estimateCents:38000},
  {id:'20g',size:'20 g',unitsPerCarton:500,estimateCents:39800},
  {id:'30g',size:'30 g',unitsPerCarton:500,estimateCents:40700},
  {id:'50g',size:'50 g',unitsPerCarton:500,estimateCents:49300},
  {id:'100g',size:'100 g',unitsPerCarton:300,estimateCents:60180},
  {id:'250g',size:'250 g',unitsPerCarton:120,estimateCents:36310},
  {id:'500g',size:'500 g',unitsPerCarton:100,estimateCents:38270},
  {id:'1000g',size:'1 kg',unitsPerCarton:36,estimateCents:17160},
]
const measures=new Map(dimensions.map(([size,d,h])=>[size,{diameterMm:Number(d),heightMm:Number(h)}]))
function withDimensions(item){
  if(!measures.has(item.size))throw Error('Missing reference dimensions for '+item.size)
  return {...item,...measures.get(item.size)}
}
export const specialFormats=[
  {id:'125g',size:'125 g',referenceUnitsPerCarton:300},
  {id:'200g',size:'200 g',referenceUnitsPerCarton:140}
].map(withDimensions)
export const variants=stock.map(withDimensions)
export const sizes=variants.map(({size,unitsPerCarton})=>[size,unitsPerCarton])
