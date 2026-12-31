// Each source has one URL. That keeps the original pixel dimensions available
// to the canvas which applies visitors' artwork, including the roll of labels.
export const covers=[672,960,1344]
export const showcase=['empty','custom','gift','station']
export const banners=['brand-hero','export-hero','wholesale-hero']
export const supplies=['caviar-gift-accessories','caviar-packaging-accessories','machines-accessories']

export function renditions(src,widths,span=1){
  return widths.map(width=>({
    width,
    url:'/responsive/'+width+src,
    media:[4,3,2,1.5,1].map(dpr=>{
      const limit=Math.min(810,Math.floor(width/(span*dpr)))
      return '(max-width:'+limit+'px) and (max-resolution:'+dpr+'dppx)'
    }).join(',')
  }))
}

// The phone crop is 1.06:1 (1.45:1 above 500px) from a full 13:7 frame.
// Match the scaled height as well as the visible width, without moving labels.
export function tradeSources(src){
  if(!banners.some(k=>src==='/images/campaign/'+k+'.webp'))return []
  const narrow=renditions(src,[1560,2340],13/7/1.06)
  const wide=renditions(src,[1560,2340],13/7/1.45)
  return narrow.map((r,i)=>({...r,media:r.media+','+wide[i].media.split(',').map(q=>'(min-width:501px) and '+q).join(',')}))
}

export function supplySources(src){
  return supplies.some(k=>src==='/images/campaign/'+k+'.webp')?renditions(src,[960,1344]):[]
}
