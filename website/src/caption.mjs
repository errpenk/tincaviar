import sharp from 'sharp'

// The guide crops are square. Check the strip behind each caption at build
// time, including the slight zoom on hover. No client-side image sampling.
export async function captionTone(src){
  const side=300
  const pixels=await sharp('public'+src).resize(side,side,{fit:'cover'}).greyscale().raw().toBuffer()
  for(const right of [false,true]){
    const strip=[]
    for(let y=side-30;y<side-5;y++){
      for(let x=6;x<side*.50;x++)strip.push(pixels[y*side+(right?side-x-1:x)])
    }
    strip.sort((a,b)=>a-b)
    const position=right?'at-end':''
    if(strip[Math.floor(strip.length*.05)]>=130)return position
    if(strip[Math.floor(strip.length*.95)]<=116)return ('light-ink '+position).trim()
  }
  // With both bright and dark details across the text, use the margin.
  return 'below'
}
