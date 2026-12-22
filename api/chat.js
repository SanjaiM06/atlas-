const models = new Map([
  ['small','mistral-small-latest'],
  ['large','mistral-large-latest'],
  ['code','codestral-latest']
])
let windowStart=0, calls=0
module.exports=async function handler(req,res){
  res.setHeader('Cache-Control','no-store')
  const fail=(status,error)=>res.status(status).json({error})
  if(req.method!=='POST')return fail(405,'Use POST.')
  const {mstrl_5AwKanpuOEzRUwLNGZUGvaI29q45igvu_30Tsm7:key,ATLAS_ACCESS_CODE:sanjusamson}=process.env
  if(!key||!code||code.length<20)return fail(503,'Cloud setup pending. Configure MISTRAL_API_KEY and ATLAS_ACCESS_CODE in Vercel and redeploy.')
  if(req.headers.authorization!=='Bearer '+code)return fail(401,'Enter your private ATLAS access code.')
  const {route,prompt,history=[]}=req.body||{}
  if(!models.has(route)||typeof prompt!=='string'||!prompt.trim()||prompt.length>4000||
    !Array.isArray(history)||history.length>6||history.some(x=>!['user','assistant'].includes(x?.role)||typeof x.content!=='string'||x.content.length>4000))
    return fail(400,'Invalid model or message.')
  if(Date.now()-windowStart>60000){calls=0;windowStart=Date.now()}
  if(++calls>15)return fail(429,'Too many requests. Try again in a minute.')
  try{
    const result=await fetch('https://api.mistral.ai/v1/chat/completions',{
      method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},
      body:JSON.stringify({model:models.get(route),max_tokens:1000,messages:[
        {role:'system',content:'You are ATLAS, a voice assistant. Be concise. Give working code when requested. You cannot control the device.'},
        ...history.map(({role,content})=>({role,content})),{role:'user',content:prompt}]}),
      signal:AbortSignal.timeout(45000)})
    if(!result.ok)return fail(502,'Mistral returned '+result.status+' for '+models.get(route)+'. Check model availability, credentials and quota.')
    const answer=(await result.json()).choices?.[0]?.message?.content
    if(typeof answer!=='string'||!answer.trim())return fail(502,'No text returned.')
    res.status(200).json({answer})
  }catch{return fail(502,'Mistral could not be reached.')}
}
