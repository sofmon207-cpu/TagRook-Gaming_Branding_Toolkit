const enc=new TextEncoder()
export async function identity(req){
 const id=req.headers.get('oai-authenticated-user-id')
 if(!id||!req.headers.get('oai-authenticated-user-email'))return null
 return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode('TagRook:'+id))),v=>v.toString(16).padStart(2,'0')).join('')
}
export async function report(req,db,owner){
 const respond=status=>new Response(null,{status,headers:{'Cache-Control':'no-store'}})
 if(!owner||req.method!=='POST'||req.headers.get('origin')!==new URL(req.url).origin||req.headers.get('x-tagrook')!==owner)return respond(403)
 if(!req.body||req.headers.get('content-type')!=='text/plain')return respond(400)
 try{
 const reader=req.body.getReader(),decoder=new TextDecoder()
 let count=0,msg=''
 while(true){const {value,done}=await reader.read();if(done)break
 count+=value.length;if(count>3200){reader.cancel();return respond(413)}
 msg+=decoder.decode(value,{stream:true})}
 msg=(msg+decoder.decode()).trim()
 if(msg.length<5||msg.length>800||msg.includes('\0'))return respond(400)
 const now=Date.now()
 const result=await db.prepare('INSERT INTO feedback(owner,message,submitted) VALUES(?,?,?) ON CONFLICT(owner) DO UPDATE SET message=excluded.message,submitted=excluded.submitted WHERE submitted<?').bind(owner,msg,now,now-60000).run()
 return respond(result.meta.changes?204:429)
 }catch{return respond(503)}
}
