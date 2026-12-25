import assert from 'node:assert/strict'
import {readdirSync,readFileSync,existsSync} from 'node:fs'
import {DatabaseSync} from 'node:sqlite'
import {render,paths} from '../worker/site.js'
import {report} from '../worker/service.js'
const files=Object.fromEntries(readdirSync('pages-html').map(f=>['../pages-html/'+f,readFileSync('pages-html/'+f,'utf8')]))
const origin='https://example.org',titles=new Set(),descs=new Set()
const page=(k,u=null,e={})=>render(files,k,origin,u,e)
let apps=0
for(const k of [...paths,'saved','kit']){
 const h=page(k)
 assert.equal(h.match(/<h1\b/g)?.length,1,k)
 assert.doesNotMatch(h,/checkout|upgrade|daily credit|paddle/i)
 assert.ok(h.includes('rel="canonical" href="'+origin+'/'+k+'"'))
 for(const [,asset] of h.matchAll(/(?:src|href)="(\/[^"?]+\.(?:css|js|webp|png|svg))"/g))assert.ok(existsSync('public'+asset),asset)
 if(!paths.includes(k)){assert.match(h,/noindex/);continue}
 titles.add(h.match(/<title>(.*?)<\/title>/)[1])
 descs.add(h.match(/name="description" content="([^"]+)"/)[1])
 const data=JSON.parse(h.match(/ld\+json">(.*?)<\/script>/)[1])
 if(data['@type']==='WebApplication'){apps++;assert.equal(data.offers.price,'0')}
}
assert.equal(apps,5)
assert.equal(titles.size,10)
assert.equal(descs.size,10)
assert.equal(page('unknown'),null)
assert.doesNotMatch(page('help'),/<form/)
assert.match(page('help','abc'),/<form/)
assert.match(page('',null,{ADSENSE_CLIENT:'ca-pub-1234567890123456'}),/google-adsense-account/)
const sqlite=new DatabaseSync(':memory:')
sqlite.exec(readFileSync('drizzle/0002_reports.sql','utf8'))
const db={prepare:q=>({bind:(...args)=>({run:()=>({meta:sqlite.prepare(q).run(...args)})})})}
const send=async(owner,body,site=origin)=>(await report(new Request(origin+'/api/report',{method:'POST',body,headers:{origin:site,'content-type':'text/plain','x-tagrook':'abc'}}),db,owner)).status
assert.equal(await send(null,'Hello'),403)
assert.equal(await send('abc','Hello','https://other.example'),403)
assert.equal(await send('abc','a'.repeat(801)),400)
assert.equal(await send('abc','Hello'),204)
assert.equal(await send('abc','Hello'),429)
console.log('Free tools, metadata and feedback tests passed')
assert.match(page('account'),/signin-with-chatgpt\?return_to=\/account/)
assert.match(page('account','abc'),/signout-with-chatgpt/)
assert.match(page('account'),/noindex/)
assert.ok(!paths.includes('account'))
