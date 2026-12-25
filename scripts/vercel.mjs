import {readdirSync,readFileSync,writeFileSync,cpSync,rmSync,existsSync} from 'node:fs'
import assert from 'node:assert/strict'
import {paths,render} from '../worker/site.js'

const host=process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL || 'localhost'
assert.match(host,/^[a-z0-9.-]+$/i)
const origin='https://'+host
const studio='https://tagrook.ahmed-rayyan-0480.chatgpt.site'
const files=Object.fromEntries(readdirSync('pages-html').map(f=>['../pages-html/'+f,readFileSync('pages-html/'+f,'utf8')]))
rmSync('out',{recursive:true,force:true})
cpSync('public','out',{recursive:true,filter:path=>!path.endsWith('/feedback.js')})
const put=(file,text)=>writeFileSync('out/'+file,text)
const routes=[...paths,'account','kit','saved']
for (const slug of routes){
 let html=render(files,slug,origin,null,{SEARCH_CONSOLE_TOKEN:process.env.SEARCH_CONSOLE_TOKEN})
 html=html.replaceAll('href="/signin-with-chatgpt?', 'href="'+studio+'/signin-with-chatgpt?')
 if(slug==='account')html=html.replace('Continue with email or Google','Continue to the account studio').replace('Choose email or Continue with Google','Signing in opens TagRook on ChatGPT Sites. Your Vercel projects stay on this device at this address and do not transfer. Choose email or Continue with Google')
 if(slug==='help')html=html.replace('Sign in to send a report','Open the account studio to report a problem')
 if(slug==='privacy')html=html.replace(/<h2>Hosting and accounts<\/h2><p>.*?<\/p>/,'<h2>Hosting and accounts</h2><p>Vercel serves these pages and may process technical request data such as your IP address. This studio runs in guest mode. Sign-in and feedback open a separate TagRook site hosted on ChatGPT Sites. Designs stay in the browser at the address where you made them.</p>')
 assert.doesNotMatch(html,/href="\/signin-with|<form id="report"|google-adsense-account/)
 for(const [,file] of html.matchAll(/(?:src|href)="\/([^"?]*)/g))assert(routes.includes(file)||existsSync('out/'+file),file)
 put((slug||'index')+'.html',html)
}
put('robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n')
put('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(k=>'<url><loc>'+origin+'/'+k+'</loc></url>').join('')+'</urlset>')
put('404.html','<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page not found | TagRook</title><link rel="stylesheet" href="/style.css"><main class="wrap"><h1>Page not found</h1><a href="/">Return to TagRook</a></main></html>')
console.log('Verified '+routes.length+' routes at '+origin)
