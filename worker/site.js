import {tools,articles} from './content.js'
export const paths=['',...Object.keys(tools),...Object.keys(articles)]
const entries=Object.entries(tools)
const links=entries.map(([slug,t])=>'<a href="/'+slug+'">'+t.name+'</a>').join('')
const footer='<div class="policyLinks"><a href="/about">About</a><a href="/help">Help &amp; feedback</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a></div>'
export function render(files,key,origin,owner,env){
 const account=key==='account'
 const profile=[owner?'My account':'Sign in or create an account','Manage your TagRook session.',[
 [owner?'Signed in with ChatGPT':'Continue with email or Google',owner?'Your account is active. You can reopen your projects and send a problem report.':'Choose email or Continue with Google on the ChatGPT account screen. New here? Use the sign-up option there. When you return, use the same account. TagRook never asks for your password.'],
 ['Where your work stays','Designs are saved in this browser under the current profile. Guest work stays separate. Return on the same device and browser to find your designs. Download important artwork before clearing site data or changing devices.']
 ]]
 const tool=Object.hasOwn(tools,key)?tools[key]:null,article=account?profile:Object.hasOwn(articles,key)?articles[key]:null
 const personal=account||['kit','saved'].includes(key)
 const home=!key
 if(!tool&&!article&&!personal&&!home)return null
 const source=files['../pages-html/'+(home||article?'home':key)+'.html']
 const title=(home?'Free Gaming Tools for Streamers and Clans':tool?.title||article?.[0]||(key==='kit'?'My brand kit':'Saved projects'))+' | TagRook'
 const desc=home?'Find a gamertag or clan name and design a matching mascot logo, gaming banner and Twitch panels. Free browser tools with PNG and ZIP downloads.':tool?.desc||article?.[1]||'Manage your TagRook designs on this device.'
 const url=origin+'/'+key
 const publisher=/^ca-pub-\d{16}$/.test(env.ADSENSE_CLIENT)?env.ADSENSE_CLIENT:''
 const schema=tool?{'@type':'WebApplication',name:tool.name,applicationCategory:'DesignApplication',operatingSystem:'Web',offers:{'@type':'Offer',price:'0',priceCurrency:'USD'}}:{'@type':home?'WebSite':key==='about'?'AboutPage':'WebPage',name:home?'TagRook':title}
 let head='<title>'+title.replaceAll('&','&amp;')+'</title><meta name="description" content="'+desc+'"><link rel="canonical" href="'+url+'"><meta name="robots" content="'+(personal?'noindex,follow':'index,follow,max-image-preview:large')+'">'
 head+='<meta property="og:type" content="website"><meta property="og:site_name" content="TagRook"><meta property="og:title" content="'+title+'"><meta property="og:description" content="'+desc+'"><meta property="og:url" content="'+url+'"><meta property="og:image" content="'+origin+'/hero.webp"><meta name="twitter:card" content="summary_large_image">'
 if(!personal)head+='<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org',...schema,url,description:desc})+'</script>'
 if(publisher&&!personal)head+='<meta name="google-adsense-account" content="'+publisher+'">'
 if(home&&/^[\w-]{10,120}$/.test(env.SEARCH_CONSOLE_TOKEN))head+='<meta name="google-site-verification" content="'+env.SEARCH_CONSOLE_TOKEN+'">'
 if(home)head+='<link rel="preload" as="image" href="/hero.webp">'
 let html=source.replace('<html lang="en">','<html lang="en" data-space="'+(owner||'guest')+'">').replace('</head>',head+'<link rel="stylesheet" href="/guide.css"></head>').replace('<div id="links"></div>','<div id="links">'+links+'</div>').replace('<!--policies-->',footer)
 if(home)html=html.replace('<div id="cards"></div>','<div id="cards">'+entries.map(([s,t])=>'<a class="card" href="/'+s+'"><div class="info"><h3>'+t.name+'</h3><p>'+t.desc+'</p></div></a>').join('')+'</div>')
 if(tool){
 const guide='<article class="wrap guide"><div><span class="eyebrow">FIELD GUIDE</span><h2>'+tool.heading+'</h2><p class="example">'+tool.example+'</p><a href="/'+tool.next+'">Next up · '+tools[tool.next].name+' →</a></div><div>'+tool.steps.map(([h,p],i)=>'<section><h3><span>0'+(i+1)+'</span>'+h+'</h3><p>'+p+'</p></section>').join('')+'<details><summary>'+tool.faq[0]+'</summary><p>'+tool.faq[1]+'</p></details></div></article>'
 html=html.replace('</main>','</main>'+guide).replace('<noscript>','<p>'+desc+'</p><noscript>')
 }
 if(article){
 const form=account?(owner?'<a class="primary" href="/saved">View saved projects</a> <a class="btn" href="/signout-with-chatgpt?return_to=/" target="_top">Sign out</a>':'<a class="primary" href="/signin-with-chatgpt?return_to=/account" target="_top">Sign in or sign up with ChatGPT</a><p>You can also use all five tools as a guest.</p>'):key!=='help'?'':owner?'<form id="report"><label>Report a problem<textarea required minlength="5" maxlength="800" rows="4"></textarea></label><p>Only your latest report is kept. It goes to the site owner without your email. This form cannot send a reply.</p><button type="submit" class="primary">Send report</button><output role="status"></output></form><script defer src="/feedback.js"></script>':'<a class="btn" href="/signin-with-chatgpt?return_to=/help" target="_top">Sign in to send a report</a><p>Sign-in helps prevent spam. All tools work without it.</p>'
 const body='<main class="wrap reading"><a href="/">← All tools</a><h1>'+article[0]+'</h1>'+article[2].map(([h,p])=>'<h2>'+h+'</h2><p>'+p+'</p>').join('')+form+(key==='privacy'?'<p>If you send a problem report, the site stores the most recent message, time and a site-specific account reference for troubleshooting. A new report replaces the previous one.</p>':'')+'<div class="toolLinks">'+links+'</div></main>'
 html=html.replace(/<script defer[^>]*><\/script>/g,'').replace(/<main class="wrap">[\s\S]*?<\/main>/,body).replace(/<button id="wallet".*?<\/button>/,'').replace(/<button id="privacy".*?<\/button>/,'').replace('<b id="num">0</b>','')
 }
 const login='<a class="loginTab" href="/account">'+(owner?'Account':'Sign in')+'</a>'
 return html.replace('</nav>',login+'</nav>').replace('</footer>',login+'</footer>')
}
