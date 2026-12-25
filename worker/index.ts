import {identity,report} from './service.js'
import {paths,render} from './site.js'
const files=import.meta.glob('../pages-html/*.html',{query:'?raw',import:'default',eager:true})
export default {
 async fetch(req:Request,env:any){
  const url=new URL(req.url),path=url.pathname,origin=url.origin
  if(path==='/api/report')return report(req,env.DB,await identity(req))
  if(!['GET','HEAD'].includes(req.method))return new Response('Not found',{status:404})
  const send=(body:string,type='text/plain',status=200)=>new Response(req.method==='HEAD'?null:body,{status,headers:{
   'Content-Type':type+'; charset=utf-8','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','Permissions-Policy':'camera=(), microphone=(), geolocation=()',
   'Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'self' https://chatgpt.com"
  }})
  if(path==='/robots.txt')return send('User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: '+origin+'/sitemap.xml\n')
  if(path==='/sitemap.xml')return send('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(k=>'<url><loc>'+origin+'/'+k+'</loc></url>').join('')+'</urlset>','application/xml')
  if(path==='/ads.txt'&&/^ca-pub-\d{16}$/.test(env.ADSENSE_CLIENT))return send('google.com, '+env.ADSENSE_CLIENT.slice(3)+', DIRECT, f08c47fec0942fa0\n')
  if(['/checkout','/checkout/','/refunds','/refunds/','/home'].includes(path))return Response.redirect(origin+'/',301)
  const key=path.slice(1).replace(/\/$/,'')
  const html=render(files,key,origin,await identity(req),env)
  if(!html)return send('<!doctype html><title>Page not found | TagRook</title><h1>Page not found</h1><a href="/">Return to TagRook</a>','text/html',404)
  if(path!=='/'+key)return Response.redirect(origin+'/'+key+url.search,301)
  return send(html,'text/html')
 }
}
