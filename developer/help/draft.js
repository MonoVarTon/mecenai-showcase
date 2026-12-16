'use strict'
const el=id=>document.getElementById(id)
const refPattern=/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i
const [ref,stage]=location.hash.slice(1).split('/')
if(refPattern.test(ref))el('ref').value=ref
if(/^[0-6]$/.test(stage))el('stage').selectedIndex=Number(stage)
const canvas=el('preview'), file=el('file'), draft=el('draft')
const tell=text=>{el('notice').textContent=text}
function clearImage(){
 canvas.hidden=el('remove').hidden=true
 canvas.width=canvas.height=0
 file.value=''
 draft.disabled=false
 tell('')
}
el('remove').onclick=clearImage
file.onchange=async()=>{
 const image=file.files[0]
 if(!image)return clearImage()
 draft.disabled=file.disabled=true
 el('remove').hidden=canvas.hidden=true
 tell('')
 try{
  if(!['image/jpeg','image/png','image/webp'].includes(image.type)||image.size>5000000)throw Error()
  const bitmap=await createImageBitmap(image)
  try{
   if(bitmap.width*bitmap.height>20000000)throw Error()
   const scale=Math.min(1,1800/Math.max(bitmap.width,bitmap.height))
   canvas.width=Math.max(1,Math.round(bitmap.width*scale))
   canvas.height=Math.max(1,Math.round(bitmap.height*scale))
   const ctx=canvas.getContext('2d')
   ctx.fillStyle='white'
   ctx.fillRect(0,0,canvas.width,canvas.height)
   ctx.drawImage(bitmap,0,0,canvas.width,canvas.height)
   canvas.hidden=el('remove').hidden=false
  }finally{bitmap.close()}
 }catch{
  clearImage()
  tell('Screenshot not attached. Try a smaller PNG, JPEG or WebP.')
 }finally{draft.disabled=file.disabled=false}
}
function details(){
 const id=el('ref').value.trim(), why=el('reason').value.trim()
 if(id&&!refPattern.test(id)){tell('Check the Mecenai reference or leave it blank.');return}
 if(!why){tell('Please describe what happened.');return}
 return ['Mecenai Developer · USD 160',el('stage').value,id||'No reference','',why].join('\n').replace(/\r?\n/g,'\r\n')
}
el('copy').onclick=async()=>{
 const body=details()
 if(!body)return
 try{await navigator.clipboard.writeText(body);tell('Details copied. Attach the screenshot separately.')}
 catch{tell('Copy the fields manually into your email.')}
}
const fold=s=>s.match(/.{1,76}/g).join('\r\n')
draft.onclick=()=>{
 const body=details()
 if(!body)return
 const boundary='mecenai_'+crypto.randomUUID()
 const lines=['X-Unsent: 1','To: hello@mecenai.app','Subject: Mecenai Developer payment help','MIME-Version: 1.0',
 'Content-Type: multipart/mixed; boundary="'+boundary+'"','','--'+boundary,
 'Content-Type: text/plain; charset=UTF-8','Content-Transfer-Encoding: base64','',
 fold(btoa(String.fromCharCode(...new TextEncoder().encode(body))))]
 if(!canvas.hidden)lines.push('--'+boundary,'Content-Type: image/jpeg',
 'Content-Disposition: attachment; filename="checkout.jpg"','Content-Transfer-Encoding: base64','',
 fold(canvas.toDataURL('image/jpeg',.9).split(',')[1]))
 lines.push('--'+boundary+'--','')
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'message/rfc822'}))
 link.download='Mecenai-help.eml'
 link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),60000)
 tell('Open the draft and check it before sending. If it opens read-only, use the webmail instructions below.')
}
