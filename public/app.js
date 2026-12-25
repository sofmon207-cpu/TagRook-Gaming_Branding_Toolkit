'use strict';
const $=s=>document.querySelector(s), main=$('main'), modal=$('dialog');
const tools=[
 ['gamertag-generator','Gamertag generator','Find a distinctive username for your play style.'],
 ['clan-name-generator','Clan name generator','Pair your squad name with a short clan tag.'],
 ['gaming-logo-maker','Logo maker','Design a mascot logo with your name and colors.'],
 ['gaming-banner-maker','Banner maker','Size your artwork for YouTube, Twitch or Discord.'],
 ['twitch-panel-maker','Twitch panel maker','Create a matching set of channel panels.']
];
const icons={heart:'M20 5a5.5 5.5 0 0 0-8 0 5.5 5.5 0 0 0-8 8l8 8 8-8a5.5 5.5 0 0 0 0-8Z',down:'m6 9 6 6 6-6',right:'M4 12h16m-6-6 6 6-6 6',up:'M6 18 18 6M7 6h11v11',copy:'M9 9h12v12H9zM5 15H3V3h12v2',back:'M20 12H4m6-6-6 6 6 6',download:'M12 3v12m-5-5 5 5 5-5M4 15v6h16v-6'};
const icon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>';
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const link=(i,t=tools[i][1],cls='btn')=>'<a class="'+cls+'" href="/'+tools[i][0]+'">'+t+'</a>';
const marks=['Ninja','Wolf','Falcon','Oni','Lion','Cobra','Dragon','Mecha'], hues=['#bbfa35','#af69ff','#32ddff','#ff5435','#ffbb18','#42ef51','#398fff','#ff389f'];
const defaults={name:'Rift',plate:'Slash',tint:'',color:hues[0],mark:0,tag:'',line:'Live on stream',panels:'About me, Schedule, Donate, Socials, Gear, Rules',font:'Orbitron',shape:'Clear',format:'Twitch',scale:100,pattern:'Ridgeline',removal:0};
const space=document.documentElement.dataset.space||'guest';
const prefix='tr.'+space+'.';
let legacy=false;
try{
 const oldKeys=['kit','likes','projects','edits','history'];
 if(space!=='guest'&&oldKeys.some(k=>localStorage.getItem('tr.'+k))&&!localStorage.getItem('tr.legacyOwner'))localStorage.setItem('tr.legacyOwner',space);
 legacy=localStorage.getItem('tr.legacyOwner')===space;
 if(legacy)for(let key of oldKeys){
 const old=localStorage.getItem('tr.'+key);
 if(old!==null){if(!localStorage.getItem(prefix+key))localStorage.setItem(prefix+key,old);localStorage.removeItem('tr.'+key)}
 }
}catch{}
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(prefix+k))??d}catch{return d}};
let timeout;function say(t){$('#toast').textContent=t;clearTimeout(timeout);timeout=setTimeout(()=>$('#toast').textContent='',3000)}
function save(k,d){try{localStorage.setItem(prefix+k,JSON.stringify(d));return true}catch{say('Storage unavailable. Export before leaving.');return false}}
let kit={...defaults,...read('kit',{})},likes=read('likes',[]),projects=read('projects',[]),historyList=read('history',[]);
const persist=(key)=>record(key), route=location.pathname.replaceAll('/',''),idx=tools.findIndex(t=>t[0]===route);
initTrail();
const update=()=>$('#num').textContent=likes.length+projects.length;
document.querySelectorAll('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon));
$('#links').innerHTML=tools.map((t,i)=>link(i,t[1],'')).join('');
document.addEventListener('click',e=>{if(!e.target.closest('details'))$('details').open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('details').open=false});
$(idx>=0?'summary':route==='kit'?'#kit':route==='saved'?'#saved':'#home').classList.add('on');update();
function ask(title,desc,action,fn){modal.innerHTML='<h2>'+title+'</h2><p>'+desc+'</p><div class="row"><button class="btn" id="cancel">Close</button><button class="primary" id="ok">'+action+'</button></div>';$('#cancel').onclick=()=>modal.close();$('#ok').onclick=()=>{modal.close();fn()};modal.showModal()}
$('#privacy').onclick=()=>ask('On this device','Your saved names, uploaded logos and design settings stay in this browser. Anyone with access to this browser profile can see them. Download your artwork before clearing storage.','Clear data',()=>ask('Delete local data?','This removes this profile’s local projects, uploads and favorites.','Delete all',async()=>{await asset('clear').catch(()=>{});for(let k of ['likes','kit','projects','history','edits','brandSets'])localStorage.removeItem(prefix+k);location.reload()}));
const images=marks.map((_,i)=>{let img=new Image;if(idx===0||idx===1||(!route&&![0,2,3].includes(i)))return img;img.src='/mark'+i+'.webp';return img});
function canvas(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
const ready=Promise.all([mountain.decode().catch(()=>{}),...(route&&idx!==0&&idx!==1?Object.values(gameFonts):[]).map(f=>document.fonts.load('700 32px '+f)),...images.filter(i=>i.src).map(i=>i.decode().catch(()=>{})),document.fonts.load('italic 700 32px Display'),document.fonts.load('700 14px Inter'),...(route&&idx!==0&&idx!==1?['Arena','Varsity','Scribe','ImpactTR','Orbit']:[]).map(f=>document.fonts.load('700 32px '+f))]);
function textFit(c,t,x,y,s,max,color='#fff',font='Rush'){
 c.font=font==='Rush'?'italic 700 '+s+'px Display':'700 '+s+'px '+(typefaces[font]||'Inter');c.textAlign='center';c.textBaseline='middle';c.fillStyle=color;let m=c.measureText(t);if(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent>s*.88)c.font=c.font.replace(s+'px',s*.88*s/(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent)+'px');m=c.measureText(t);c.fillText(t,x,y+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2,max)
}
function bg(c,w,h,col,pat='Slash'){
 c.fillStyle='#0e0f15';c.fillRect(0,0,w,h);if(route&&landscape(c,w,h,pat,col))return;if(pat==='Solid'){c.fillStyle=col+'44';c.fillRect(0,0,w,h);return}let g=c.createRadialGradient(w*.55,h*.35,0,w*.55,h*.35,w*.72);g.addColorStop(0,col+'70');g.addColorStop(1,col+'00');c.fillStyle=g;c.fillRect(0,0,w,h);
 c.save();c.fillStyle=col+'35';if(pat==='Grid'){for(let j=0;j<w;j+=w/24)c.fillRect(j,0,w/700,h);for(let j=0;j<h;j+=w/24)c.fillRect(0,j,w,w/700)}
 if(pat==='Dots'){for(let y=0;y<h;y+=w/36)for(let x=0;x<w;x+=w/36)c.fillRect(x,y,w/115,w/115)}
 if(pat==='Rays'){c.translate(w*.5,h*.5);for(let j=0;j<24;j++){c.rotate(Math.PI/12);c.fillRect(0,-h*.019,w,h*.038)}}
 if(pat==='Slash'){c.transform(1,0,-.65,1,0,0);for(let j of [.09,.13,.35,.76,1.03,1.38]){c.fillRect(w*j,0,w*.014,h);c.fillRect(w*(j+.034),0,w*.045,h)}}
 c.restore()
}
function cards(){
 $('#cards').innerHTML=tools.map((t,i)=>link(i,'<canvas width="600" height="370"></canvas><div class="info"><div class="between"><h3>'+t[1]+'</h3>'+icon('up')+'</div><p>'+t[2]+'</p></div>','card')).join('');
 document.querySelectorAll('.card canvas').forEach((e,i)=>{
 let c=e.getContext('2d'),col=['#aa6aff','#42daff','#ff5430','#baff23','#a470ff'][i];bg(c,600,370,col,'Soft');
 c.save();c.transform(1,0,-.6,1,0,0);c.fillStyle=col+'27';for(let j of [80,113,355,598,640,700])c.fillRect(j,0,j===355?150:15,370);c.restore();
 for(let x=0;x<600;x+=12)for(let y=0;y<370;y+=12)if(x+y<180||x+y>790){c.fillStyle=col+'70';c.fillRect(x,y,4,4)}
 c.translate(300,185);c.rotate(-.09);c.shadowColor='#05050bdd';c.shadowBlur=16;c.shadowOffsetY=12;
 function plate(w,h,y){c.fillStyle=col;c.beginPath();c.roundRect(-w/2,y-h/2,w,h,18);c.fill();c.fillStyle='#13121cff';c.beginPath();c.roundRect(5-w/2,5+y-h/2,w-10,h-10,16);c.fill()}
 if(!i){plate(446,148,0);c.shadowBlur=c.shadowOffsetY=0;textFit(c,'@',-152,-2,78,82,col,'Bold');textFit(c,'VYROX',42,-4,96,253);c.fillStyle=col;c.fillRect(184,-45,5,87)}
 if(i===1){c.rotate(.09);c.drawImage(images[2],-142,-159,284,266);textFit(c,'[ VLR ]',0,103,83,390)}
 if(i===2){c.rotate(.09);c.drawImage(images[3],-157,-157,314,314)}
 if(i===3){plate(505,177,0);c.drawImage(images[0],-226,-112,216,216);textFit(c,'RIFT',97,-17,101,222);textFit(c,'O N L I N E',96,44,22,198,col,'Bold')}
 if(i===4){['ABOUT ME','SCHEDULE','DONATE'].forEach((t,j)=>{let y=(j-1)*96;plate(366,80,y);textFit(c,['★','▦','♥'][j],-119,y,43,54,col,'Bold');textFit(c,t,35,y-2,51,220)})}
 })
}
function intro(title,desc){main.innerHTML='<a href="/" class="back">'+icon('back')+' All tools</a><h1>'+title+'</h1><p>'+desc+'</p>'}
function subnav(){return '<div class="subnav">'+tools.map((t,i)=>link(i,['Gamertag','Clan name','Logo','Banner','Twitch panels'][i],i===idx?'btn on':'btn')).join('')+'</div>'}
const pick=a=>a[Math.floor(Math.random()*a.length)], cap=s=>s.charAt(0).toUpperCase()+s.slice(1).toLowerCase();
const select=(id,title,items,v)=>'<label>'+title+'<select id="'+id+'">'+items.map(x=>'<option '+(v===x?'selected':'')+'>'+x+'</option>').join('')+'</select></label>';
function results(arr,container){
 container.innerHTML='';if(!arr.length){container.textContent='Try a shorter keyword or a different style.';return}
 arr.forEach(r=>{let el=document.createElement('div');el.className='box result';let fav=likes.some(x=>x.n===r.n&&x.t===r.t);
 el.innerHTML='<strong>'+esc(r.n)+'</strong> <small>'+esc(r.t?'['+r.t+']':'')+'</small><div class="row"><button aria-label="Copy name">'+icon('copy')+'</button><button aria-label="Favorite" aria-pressed="'+fav+'" class="'+(fav?'liked':'')+'">'+icon('heart')+'</button><button class="btn">Use in kit '+icon('right')+'</button></div>';
 let [copy,like,use]=el.querySelectorAll('button');copy.onclick=async()=>{try{await navigator.clipboard.writeText(r.n);say('Name copied')}catch{prompt('Copy your name',r.n)}};
 like.onclick=()=>{fav=!fav;likes=fav?[r,...likes]:likes.filter(x=>x.n!==r.n||x.t!==r.t);save('likes',likes);update();like.classList.toggle('liked',fav);like.setAttribute('aria-pressed',fav);if(route==='saved')saved()};
 use.onclick=()=>{kit.name=r.n;kit.tag=r.t;if(r.world&&worlds.includes(r.world)){const p=[...presets,...extraStyles].find(a=>a.pattern===r.world);Object.assign(kit,{pattern:r.world,scene:'Pattern',shape:p.shape,color:p.color,tint:p.color,mark:p.mark})}if(persist())location.href='/gaming-logo-maker'};container.append(el)})
}
const nameBanks=[
 ['Competitive','clutch vector ace pivot dash break rally flick tempo apex rapid surge lock strike blitz rush','point drive lane shift force play edge pace sight snap vault wing bolt core','Circuit Unit Division Aces League Five Crew Strike'],
 ['Dark','dusk grim sable husk hush raven hollow phantom obsidian dusk veil dire omen ash wisp night','thorn wraith vale hex fang crypt vow haunt shade shroud mire hunt gloom','Order Covenant Society Circle Court Masks Pact Reapers'],
 ['Playful','miso bun toast pickle boba bean mango cozy noodle tumble waffle fizzy pocket sleepy','duck puff frog panda crumb mochi otter taco cat pop berry biscuit bat','Arcade Club Kitchen Parade Bandits Party Cartel Mischief'],
 ['Minimal','sol kai rei io ren ora leo ali avi ari min eli noa lin eve rio','ray sun sky key air dew bay low sea oak tan ink','Lab Studio Club Team Co Form Code Union'],
 ['Sci-fi','prism pulse astro cobalt solar ion quark orbit optic zenith echo zero drift nova','byte phase wave flux link sync rift core warp light beam axis','Protocol Fleet Station Signal Collective Network Sector Squadron'],
 ['Ridgeline','summit wild north high cairn eagle sky peak alpine crag ridge stone cliff hawk','crest pass trail rise peak fall talon ridge spine wind horn rock','Expedition Patrol Rangers Summit Lodge Outpost Guard Scouts'],
 ['Pineveil','pine moss briar birch mist fern jade wren sage cedar fox grove willow','wood veil root leaf thorn hush glen bloom wolf bark trail','Grove Lodge Keepers Circle Watch Wardens Pack Guild'],
 ['Ember dunes','amber dune dust sun gold ember blaze ash sand rust brass dry flame','spark scorch storm flare mirage heat drift haze glow burn','Nomads Caravan Riders Brigade Forge Outlaws Roamers Band'],
 ['Moonbreak','luna dusk lunar silver moon star dream opal iris midnight night eclipse','tide glow halo song veil wish drop bloom wing mist light','Court Eclipse Watch Society Pact Choir Dreamers Order'],
 ['Skyline','neon metro wire street turbo chrome glass dash pixel cyber night city','rail wave beat shift pulse grid rush loop glow jet spark','District Arcade Rebels Syndicate Circuit City Racers Underground'],
 ['Icefield','frost snow arctic ice polar pale boreal blue chill winter hail glacial','bite flake wolf berg shard floe drift gust spear claw break','Watch Wolves Patrol Vanguard Storm Falcons Legion Guard'],
 ['Red canyon','red rust stone iron clay copper mesa dust west wild hawk rock','spur gulch bluff crest tail ridge cliff fang strike wing','Posse Riders Rangers Outpost Bandits Frontier Hawks Crew']
];
function generate(){
 const clan=idx===1;
 intro(tools[idx][1],clan?'Build a squad name and a matching tag. Remix any pick without losing the rest.':'Start with a word or a landscape. Remix individual names and keep your favorites.');
 main.insertAdjacentHTML('beforeend',subnav()+'<div class="nameWorlds"></div><div class="layout"><form class="box stack"><label>Keyword (optional)<input id="seed" placeholder="e.g. Echo" maxlength="14" pattern="[a-zA-Z0-9 ]*" title="Use English letters, numbers and spaces"></label>'+select('style','Style',nameBanks.map(a=>a[0]))+select('build','Name format',clan?['Mixed','Two words','One word','Three words']:['Mixed','Invented','Compound','With numbers'])+(clan?select('length','Tag length',['2','3','4'],'3'):select('platform','Platform',['Any','Xbox','Twitch','Discord','Minecraft','Valorant'])+select('length','Maximum characters',['6','8','10','12','15'],'12'))+'<button class="primary">Generate names '+icon('right')+'</button><small id="notice" role="status"></small></form><div class="results"></div></div>');
 let list=[];
 function roll(e,replace=-1){
 e?.preventDefault();
 const theme=$('#style').value,[,a,b,d]=nameBanks[$('#style').selectedIndex],roots=a.split(' '),ends=b.split(' '),units=d.split(' '),seed=$('#seed').value.replace(/[^a-z0-9]/gi,''),platform=$('#platform')?.value,max=Math.min(+$('#length').value,platform==='Xbox'?12:15),seen=new Set([...historyList,...list.map(x=>x.n.toLowerCase()),...likes.map(x=>x.n.toLowerCase())]),tags=new Set(replace<0?[]:list.map(x=>x.t)),arr=[];
 const part=seed.slice(0,clan?14:max-2),mode=$('#build').selectedIndex;
 const shorts='arc fox ray ash sun orb zen sky fin bit ace jet ink ivy air ice oak lux red sea ash key dew bat elk koi owl mist star wolf bolt tide pine crow peak edge vale bay'.split(' ');
 const shortPair='io ox ai ax or up go on ex'.split(' ');
 const syllables='ka ven ri ra en kin io ar os ul in eli ra ak ori oni ex eri on ara vi oki an is ya um yn ix iro eo en zo el ia ora au iko ry ax et es'.split(' ');
 for(let i=0;i<2600&&arr.length<(replace<0?12:1);i++){
 const root=part||cap(pick(roots)),tail=pick(ends),unit=pick(units),alt=cap(pick(roots)),style=mode||pick(clan?[1,2,3]:[1,1,2,2]);
 let stem=part||root.slice(0,pick([2,3,4])),syl=pick(syllables);if(!part&&!/[aeiouy]/i.test(stem))stem=root;
 let blend=stem+(/[aioue]$/i.test(stem)&&/^[aioue]/.test(syl)?pick(['v','r','l','n','s']):'')+syl;
 if(root.toLowerCase()===tail)continue;
 let n;
 if(clan){
 if(style===1)n=pick([root+' '+unit,root+' '+cap(tail),alt+' '+root]);
 else if(style===2)n=pick([root+tail,root+pick(['borne','guard','bound','watch','fall','line','kin','ward'])]);
 else n=pick([root+' '+cap(tail)+' '+unit,alt+' '+root+' '+unit,unit+' of '+root+tail]);
 const tokens=n.toLowerCase().split(' ');
 if(n.length>32||new Set(tokens).size!==tokens.length||/(.{3,})\1/i.test(n))continue
 }else{
 if(style===1)n=blend;
 if(style===2){
 const base=!part&&root.length+2>max?cap(pick(shorts)):root;
 const extra=tail.length+base.length<=max&&i<150?tail:pick(base.length+3>max?shortPair:shorts);
 if(base.toLowerCase()===extra)continue;
 n=pick([base+cap(extra),cap(extra)+base])
 }
 if(style===3)n=pick([root,blend]).slice(0,max-2)+String(10+Math.floor(Math.random()*90));
 if(n.length>max||n.length<4||/^\d/.test(n)||(!part&&/[bcdfghjklmnpqrstvwxz]{4}|[aeiou]{3}/i.test(n)))continue;
 if(platform==='Discord')n=n.toLowerCase()
 }
 if(/(.)\1\1/i.test(n)||seen.has(n.toLowerCase()))continue;
 let t='';
 if(clan){
 let words=n.toUpperCase().split(' ').filter(x=>x!=='OF'),body=words.map(w=>w.slice(1)).join('');
 t=(words.map(w=>w[0]).join('')+body.replace(/[AEIOU]/g,'')+body).slice(0,max);
 if(tags.has(t)){
 const letters=words.join('');
 t=Array.from(letters.slice(1)).map((ch,j)=>(letters[0]+ch+letters.slice(j+2)+letters.slice(1)).slice(0,max)).find(x=>!tags.has(x));
 if(!t)continue
 }
 tags.add(t)
 }
 seen.add(n.toLowerCase());arr.push({n,t,world:worlds.includes(theme)?theme:''})
 }
 if(replace===-1)list=arr;else if(arr.length)list[replace]=arr[0];
 historyList=[...historyList,...arr.map(x=>x.n.toLowerCase())].slice(-600);save('history',historyList);
 $('#notice').textContent=(part!==seed?'Keyword shortened to fit. ':'')+(arr.length?'Generated locally. Check availability before using a name.':'Try a different style, keyword or length.');
 results(list,$('.results'));
 document.querySelectorAll('.result').forEach((el,i)=>{
 const remix=document.createElement('button');remix.textContent='Remix';remix.className='remix';remix.onclick=()=>roll(null,i);el.querySelector('.row').insertBefore(remix,el.querySelector('.btn'));
 if(clan){let chip=document.createElement('button');chip.className='tagCopy';chip.textContent='['+list[i].t+']';chip.title='Copy tag';chip.onclick=async()=>{try{await navigator.clipboard.writeText(list[i].t);say('Tag copied')}catch{prompt('Copy tag',list[i].t)}};el.querySelector('small').replaceWith(chip)}
 });
 for(let x of document.querySelectorAll('.nameWorlds button'))x.setAttribute('aria-pressed',x.textContent===theme)
 }
 for(let [i,theme] of worlds.entries()){
 let btn=document.createElement('button'),thumb=canvas(256,116);landscape(thumb.getContext('2d'),256,116,theme,i?extraStyles[i-1].color:'#58cfff');btn.append(thumb,theme);btn.onclick=()=>{$('#style').value=theme;$('form').requestSubmit()};$('.nameWorlds').append(btn)
 }
 $('form').onsubmit=roll;$('form').onchange=e=>{if(e.target.tagName==='SELECT')$('form').requestSubmit()};roll()
}
const typefaces={...gameFonts,Rush:'Display',Bold:'Inter',Tech:'monospace',Arena:'Arena',Varsity:'Varsity',Scribe:'Scribe',Impact:'ImpactTR',Orbit:'Orbit'};
const shapes=['Clear','Circle','Square','Shield','Hexagon','Diamond','Rounded'];
const patterns=['Slash','Grid','Soft','Rays','Dots','Solid',...(route?worlds:[])];
const plates=['Slash','Ribbon','Pill','Outline','Block','None'];
const presets=[
 {title:'Night ops',mark:0,color:hues[0],font:'Racing Sans One',plate:'Slash',pattern:'Slash',shape:'Shield'},
 {title:'Frostbite',mark:6,color:'#49d5ff',font:'Orbitron',plate:'Outline',pattern:'Ridgeline',shape:'Hexagon'},
 {title:'Royal guard',mark:4,color:'#ffbd37',font:'Black Ops One',plate:'Ribbon',pattern:'Rays',shape:'Circle'},
 {title:'Hyperdrive',mark:7,color:'#ff52c0',font:'Audiowide',plate:'Pill',pattern:'Dots',shape:'Rounded'}
];
let tintCache=new Map();
function mascot(k){
 if(!k.tint)return images[k.mark];
 const id=k.mark+k.tint;
 if(tintCache.has(id))return tintCache.get(id);
 const img=images[k.mark],e=canvas(img.naturalWidth,img.naturalHeight),c=e.getContext('2d');
 c.drawImage(img,0,0);
 const pixels=c.getImageData(0,0,e.width,e.height),d=pixels.data;
 const rgb=[1,3,5].map(i=>parseInt(k.tint.slice(i,i+2),16));
 for(let j=0;j<d.length;j+=4){
 if(!d[j+3])continue;
 const hi=Math.max(d[j],d[j+1],d[j+2]),lo=Math.min(d[j],d[j+1],d[j+2]);
 if(hi-lo<10)continue;
 for(let m=0;m<3;m++)d[j+m]=lo+(hi-lo)*rgb[m]/255;
 }
 c.putImageData(pixels,0,0);
 if(tintCache.size>=12)tintCache.delete(tintCache.keys().next().value);
 tintCache.set(id,e);return e
}
function badge(c,k){
 if(k.shape==='Clear')return;
 c.save();c.beginPath();
 if(k.shape==='Circle')c.arc(512,512,511,0,Math.PI*2);
 else if(k.shape==='Rounded')c.roundRect(1,1,1022,1022,188);
 else if(k.shape==='Square')c.rect(0,0,1024,1024);
 else{
 const points={Shield:[[30,116],[512,6],[994,116],[925,716],[775,875],[512,1018],[249,875],[99,716]],Hexagon:[[512,4],[977,235],[977,789],[512,1020],[47,789],[47,235]],Diamond:[[512,0],[1024,512],[512,1024],[0,512]]}[k.shape];
 points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath()
 }
 c.clip();if(!backdrop(c,k,1024,1024))bg(c,1024,1024,k.color,k.pattern);c.lineWidth=32;c.strokeStyle=k.color;c.stroke();c.restore()
}
function nameplate(c,k,name){
 const round=k.shape==='Circle',w=round?664:828,h=round?156:192,y=round?755:792,style=k.plate||'Slash',col=k.color;
 c.save();c.translate(512,y);
 if(style!=='None'){
 c.save();if(style==='Slash')c.transform(1,0,-.16,1,0,0);
 if(style==='Ribbon'){
 c.fillStyle=col;
 for(let sign of [-1,1]){c.save();c.scale(sign,1);c.beginPath();c.moveTo(w*.43,-h*.25);c.lineTo(w*.58,-h*.25);c.lineTo(w*.535,h*.06);c.lineTo(w*.56,h*.4);c.lineTo(w*.43,h*.4);c.fill();c.restore()}
 }
 c.beginPath();c.roundRect(-w/2,-h/2,w,h,style==='Pill'?h/2:style==='Outline'?18:0);
 c.fillStyle=style==='Block'?col:'#0b0c12';c.fill();c.strokeStyle=style==='Block'?'#0b0c12':col;c.lineWidth=style==='Outline'?7:12;c.stroke();c.restore()
 }
 c.shadowColor='#060611';c.shadowBlur=style==='None'?18:0;
 let bright=[1,3,5].reduce((v,i,m)=>v+parseInt(col.slice(i,i+2),16)*[.299,.587,.114][m],0)>146;
 let ink=style==='Block'&&bright?'#101014':'#fff';
 textFit(c,name,0,0,h*.75,w*(style==='Pill'?.79:.87),ink,k.font);c.restore()
}
function logo(c,k,name){
 badge(c,k);
 bounds.set(c.canvas,[]);
 const layout={...k,format:'Emblem'},img=studioImage(k),d=(name?700:860)*k.scale/100,r=d/Math.max(img.width,img.height),w=r*img.width,h=r*img.height;
 c.save();c.translate(512,512);
 addLayer(c,layout,'Logo',0,name?-115:0,w,h,()=>c.drawImage(img,-w/2,-h/2,w,h));
 const circle=k.shape==='Circle';
 if(name)addLayer(c,layout,'Name',0,circle?243:280,(circle?664:828)*(k.plate==='Ribbon'?1.16:1.05),circle?168:204,()=>{c.translate(-512,circle?-755:-792);nameplate(c,k,name)});
 c.shadowColor='#080913';c.shadowBlur=8;
 if(k.emblemLine?.trim())addLayer(c,layout,'Tagline',0,411,550,50,()=>textFit(c,k.emblemLine.trim(),0,0,46,550,'#fff','Bold'));
 if(k.emblemHandles==='Show')handleRow(c,layout,netKeys.map(n=>[n,(k['social'+n]||'').trim()]).filter(x=>x[1]),840,475,38);
 c.restore()
}
function templates(type){
 const root=document.createElement('section');root.className='picker';
 root.innerHTML='<div class="between"><h2>Choose a template</h2><div class="row"><button id="undo" hidden>Undo style</button><button class="btn" id="shuffle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h3c6 0 6 12 12 12h3m-3-3 3 3-3 3M3 18h3c6 0 6-12 12-12h3m-3-3 3 3-3 3"/></svg>Generate random</button></div></div><div class="presets"></div>';
 $('.layout').before(root);
 let previous=null;
 function apply(p){
 const props=['color','mark','tint','shape','pattern','font','plate','scale'];
 previous=Object.fromEntries(props.map(key=>[key,kit[key]]));
 Object.assign(kit,p);kit.scene='Pattern';persist();$('#undo').hidden=true;
 for(let key of props){let input=$('#'+key);if(input)input.value=kit[key]||hues[kit.mark]}
 renderEditor();
 }
 $('#undo').onclick=()=>{apply(previous);$('#undo').hidden=true};
 $('#shuffle').onclick=()=>{
 let mark=pick(marks.map((_,i)=>i).filter(i=>i!==kit.mark)),color=pick([...hues,'#fe885e','#fff356','#9fa6ff']);
 apply({...(type===4?{panelFrame:pick(panelFrames),panelSide:pick(['Left','Right','Hidden']),panelSymbol:pick(['Logo','By label','Heart'])}:{}),mark,color,tint:color,pattern:pick(patterns),font:pick(Object.keys(typefaces)),plate:pick(plates),scale:100,shape:pick(shapes.slice(1))})
 };
 [...presets,...extraStyles].forEach(({title,...p},i)=>{
 let b=document.createElement('button');b.className='tpl';b.innerHTML='<span>'+title+'</span>';
 let style={...p,scene:'Pattern',scale:100,tint:p.color};if(type===4)Object.assign(style,{panelFrame:panelFrames[i%8],panelSide:['Left','Right','Left','Hidden'][i%4],panelSymbol:['Logo','By label','Star','Logo','Diamond','Bolt'][i%6]});
 b.onclick=()=>apply(style);b.design=style;$('.presets').append(b)
 });
 updateTemplates=()=>{
 document.querySelectorAll('.tpl').forEach(b=>{
 const k={...kit,...b.design},t=type||2;
 k.panels=k.panels.split(',').find(v=>v.trim())||'About me';
 let small=canvas(t===2?210:440,t===2?210:170),ctx=small.getContext('2d');
 if(t===2){ctx.scale(210/1024,210/1024);logo(ctx,k,k.name.trim().toUpperCase())}
 else{let full=t===3?draw(3,k,null,true):artwork(t,k)[0],r=Math.min(small.width/full.width,small.height/full.height);
 ctx.drawImage(full,(small.width-full.width*r)/2,(small.height-full.height*r)/2,full.width*r,full.height*r)}
 b.querySelector('canvas')?.remove();b.prepend(small);
 b.setAttribute('aria-pressed',Object.entries(b.design).every(([key,val])=>kit[key]===val))
 })
 }
}
let updateTemplates=()=>{},renderEditor=()=>{};
let customImg,loading=false;
function asset(action,id,value){
 return new Promise((resolve,reject)=>{
 const req=indexedDB.open(legacy?'TagRookArt':'TagRookArt-'+space,1);
 req.onupgradeneeded=()=>req.result.createObjectStore('logos');
 req.onerror=()=>reject(req.error);
 req.onsuccess=()=>{
 const db=req.result,tx=db.transaction('logos',action==='get'?'readonly':'readwrite'),store=tx.objectStore('logos');
 let item=action==='put'?store.put(value,id):action==='clear'?store.clear():store[action](id);
 tx.oncomplete=()=>{db.close();resolve(item.result)};
 tx.onabort=()=>{db.close();reject(tx.error)}
 }
 })
}
function cleanup(id){if(id&&kit.upload!==id&&kit.wall!==id&&![...projects,...trail.past,...trail.future].some(p=>p.upload===id||p.wall===id))asset('delete',id).catch(()=>{})}
async function restore(){
 if(kit.wall){try{customScene=await createImageBitmap(await asset('get',kit.wall))}catch{say('Upload your background again to restore it.')}}
 if(!kit.upload)return;
 try{const blob=await asset('get',kit.upload);customImg=await createImageBitmap(blob)}
 catch{say('Saved logo missing. Choose the file again.')}
}
async function importLogo(file){
 if(!file||loading||sceneBusy)return;
 if(!['image/png','image/webp','image/jpeg'].includes(file.type)||file.size>5242880)return say('Choose a PNG, JPG or WebP up to 5 MB.');
 loading=true;$('#export').disabled=$('#store').disabled=true;
 try{
 let img=await createImageBitmap(file);
 if(img.width*img.height>25000000){img.close();throw Error()}
 let ratio=Math.min(1,1200/Math.max(img.width,img.height)),tmp=canvas(Math.max(1,Math.round(img.width*ratio)),Math.max(1,Math.round(img.height*ratio)));
 tmp.getContext('2d').drawImage(img,0,0,tmp.width,tmp.height);img.close();
 const blob=await new Promise(r=>tmp.toBlob(r,'image/png'));
 if(!blob)throw Error();
 const id=crypto.randomUUID(),old=kit.upload;
 await asset('put',id,blob);kit.upload=id;kit.removal=0;customImg=tmp;persist();cleanup(old);renderEditor();say('Logo applied to your banner')
 }catch{say('Could not import. Try a smaller image or check browser storage.')}
 finally{loading=false;$('#export').disabled=$('#store').disabled=false}
}
function uploadControls(){
 let row=document.createElement('section');row.className='upload';
 row.innerHTML='<strong>Custom kit logo</strong><small>PNG, JPG or WebP · up to 5 MB · stored locally</small><input id="file" type="file" accept="image/png,image/jpeg,image/webp" hidden><div class="row"><button class="btn" id="choose">Upload logo</button><button id="remove">Use mascot</button></div>';
 $('#controls').append(row);
 $('#choose').onclick=()=>$('#file').click();
 $('#file').onchange=e=>{e.stopPropagation();importLogo(e.target.files[0]);e.target.value=''};
 $('#remove').onclick=()=>{let old=kit.upload;delete kit.upload;kit.removal=0;customImg=null;persist();cleanup(old);renderEditor()}
}
const sizes={Twitch:[1200,480],YouTube:[2560,1440],Discord:[960,540],Kick:[1920,480]};
function draw(type,k,label,reduced=false){
 let [w,h]=type===2?[1024,1024]:type===3?sizes[k.format]:[320,Number(k.panelHeight)||96],e=canvas(reduced?440:w,reduced?Math.round(h*440/w):h),c=e.getContext('2d'),col=k.color,name=k.name.trim().toUpperCase(),scale=k.scale/100;
 if(reduced)c.scale(440/w,440/w);
 if(type===2){
 e.className='logo';
 logo(c,k,name);
 }else if(type===3){
 banner(c,k,w,h);
 }else panelArt(c,k,label,w,h);
 return e
}
function artwork(type,k){return type===4?k.panels.split(',').map(s=>s.trim()).filter(Boolean).slice(0,10).map(t=>draw(4,k,t)):[draw(type,k)]}
function download(blob,file){let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=file;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
// Small uncompressed ZIP for locally encoded PNGs.
function zip(files){
 let data=[],central=[],offset=0,len=0;
 for(let [name,bytes] of files){
 let n=new TextEncoder().encode(name),crc=-1;
 for(let b of bytes){crc^=b;for(let i=0;i<8;i++)crc=crc>>>1^((crc&1)?0xedb88320:0)}
 let h=new DataView(new ArrayBuffer(30));h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(12,33,true);h.setUint32(14,~crc,true);for(let i of [18,22])h.setUint32(i,bytes.length,true);h.setUint16(26,n.length,true);
 let d=new DataView(new ArrayBuffer(46));d.setUint32(0,0x02014b50,true);d.setUint16(4,20,true);new Uint8Array(d.buffer).set(new Uint8Array(h.buffer,4),6);d.setUint32(42,offset,true);
 data.push(h,n,bytes);central.push(d,n);offset+=30+n.length+bytes.length;len+=46+n.length
 }
 let end=new DataView(new ArrayBuffer(22));end.setUint32(0,0x06054b50,true);for(let i of [8,10])end.setUint16(i,files.length,true);end.setUint32(12,len,true);end.setUint32(16,offset,true);return new Blob([...data,...central,end],{type:'application/zip'})
}
async function output(type,k){
 try{let files=[];for(let t of type?[type]:[2,3,4]){let list=artwork(t,k);if(k.scene==='Upload'&&!customScene)return say('Choose a background before exporting.');if(k.upload&&!customImg)return say('Restore or remove your uploaded logo first.');if(!list.length)return say('Add a panel label first.');
 for(let [i,c] of list.entries()){let file=t===2?'logo.png':t===3?k.format+'-banner.png':'panel-'+(i+1)+'.png',blob=await new Promise(resolve=>c.toBlob(resolve));if(!blob)throw Error();if(type&&type!==4)return download(blob,file);files.push([file,new Uint8Array(await blob.arrayBuffer())])}}
 download(zip(files),type?'Twitch-panels.zip':'TagRook-kit.zip')}catch{say('Export failed. Try again.')}
}
function editor(){
 let type=idx<0?0:idx;
 intro(type?tools[type][1]:'My brand kit',type?'Changes carry through to your other designs. Save a project to keep a separate copy.':'Your current designs are stored in this browser. Export the full set or save a snapshot.');main.insertAdjacentHTML('beforeend',subnav()+'<div class="layout"><div class="box stack" id="controls"></div><section class="box"><div id="art" class="stack"></div><div class="row spaced"><button class="primary" id="export">'+icon('download')+(type===4?'Download panels (.zip)':type?'Download PNG':'Download kit (.zip)')+'</button><button class="btn" id="store">Save project</button>'+(type?'<a class="btn" href="/kit">View full kit '+icon('right')+'</a>':'')+'</div></section></div>');
 function field(id,label,max){return '<label>'+label+'<input id="'+id+'" maxlength="'+max+'" value="'+esc(kit[id])+'"></label>'}
 $('#controls').innerHTML=(type!==4?field('name','Brand name',32):'')+'<label>Mascot</label><div class="marks">'+marks.map((s,i)=>'<button title="'+s+'"><img src="/mark'+i+'.webp" alt="'+s+'"></button>').join('')+'</div><div class="colors"><label>Mascot color<input type="color" id="tint" value="'+esc(kit.tint||hues[kit.mark])+'"></label><label>Accent color<input type="color" id="color" value="'+esc(kit.color)+'"></label></div><button id="original">Restore original mascot colors</button>'+select('font','Lettering',Object.keys(typefaces),kit.font)+select('pattern','Pattern',patterns,kit.pattern)+(!type||type===2?select('shape','Logo background',shapes,kit.shape)+select('plate','Gamertag background',plates,kit.plate):'')+(!type||type===3?select('format','Banner platform',Object.keys(sizes),kit.format)+field('tag','Clan tag',5)+field('line','Tagline',50):'')+(!type||type===4?'<label>Panel labels (comma separated, up to 10)<textarea id="panels" rows="3" maxlength="200">'+esc(kit.panels)+'</textarea></label>':'')+'<label>Mascot size<input type="range" min="55" max="110" id="scale" value="'+esc(kit.scale)+'"></label>';
 templates(type);
 uploadControls();organize(type);installTools();
 let frame;
 const refresh=()=>{syncStudio();
 if($('#remove')){$('#remove').hidden=!kit.upload;$('#choose').textContent=kit.upload?'Replace logo':'Upload logo'}
 cancelAnimationFrame(frame);frame=requestAnimationFrame(updateTemplates);

 document.querySelectorAll('.marks button').forEach((b,i)=>{b.classList.toggle('chosen',kit.mark===i);b.setAttribute('aria-pressed',kit.mark===i);b.onclick=()=>{kit.mark=i;kit.tint='';$('#tint').value=hues[i];kit.color=hues[i];$('#color').value=kit.color;persist();refresh()}});
 let art=$('#art');art.replaceChildren();
 for(let t of type?[type]:[2,3,4]){let list=artwork(t,kit),div=document.createElement('div'),info=document.createElement('small');div.className='preview'+(t===4?' panels':'');div.append(...list);if(t===3){div.classList.add('banner');if(kit.format==='YouTube'){div.classList.add('youtube');if(type===3){guide.disconnect();guide.observe(list[0])}}};info.textContent=[,, 'Logo',kit.format+' banner','Twitch panels'][t]+(list.length?' · '+list[0].width+' × '+list[0].height+' px'+(t===4?' each':''):' · Enter a label to preview');art.append(info,div);if(type===4)list.forEach((board,i)=>{const part=document.createElement('button');part.className='panelSingle';part.title='Download panel '+(i+1)+' as PNG';part.setAttribute('aria-label',part.title);board.before(part);part.append(board);part.onclick=()=>board.toBlob(blob=>blob&&download(blob,'panel-'+(i+1)+'.png'))});if(type===4&&list.length)info.textContent+=' · Select a panel to download its PNG';if(t===type&&(t===2||t===3)){info.textContent+=' · Drag to move, pull corners to resize';enableDrag(list[0])}}
 };
 renderEditor=refresh;
 $('#original').onclick=()=>{kit.tint='';$('#tint').value=hues[kit.mark];persist();refresh()};
 $('#controls').oninput=e=>{if(e.target.type==='file'||!e.target.id)return;kit[e.target.id]=e.target.value;if(e.target.id==='pattern'){kit.scene='Pattern';ensureShape()}persist(e.target.id);refresh()};refresh();
 $('#export').onclick=()=>output(type,{...kit});$('#store').onclick=()=>saveNamed(type)
}
function saved(){intro('Saved','Projects and favorite names from this browser.');main.insertAdjacentHTML('beforeend','<h2 class="spaced">Projects</h2><div id="projectList"></div><h2 class="spaced">Favorite names</h2><div class="results"></div><div class="spaced">'+subnav()+'</div>');
 if(!projects.length)$('#projectList').innerHTML='<p>No projects yet. <a href="/kit"><u>Open your brand kit</u></a> to save one.</p>';
 projects.forEach((p,i)=>{let el=document.createElement('div');el.className='savedKit box between';el.innerHTML='<div class="row"><img class="mini" src="/mark'+Number(p.mark)+'.webp" alt=""><strong>'+esc(p.name||'Untitled')+'</strong><small>'+new Date(p.time).toLocaleString()+'</small></div><div class="row"><button class="btn">Open</button><button>Delete</button></div>';let [open,del]=el.querySelectorAll('button');open.onclick=()=>ask('Open saved project?','Your current draft stays available through Undo.','Open',()=>{let old=kit.upload,wall=kit.wall;kit={...defaults,...p};delete kit.title;delete kit.time;delete kit.editorType;if(persist()){cleanup(old);cleanup(wall);location.href=tools[p.editorType]?'/'+tools[p.editorType][0]:'/kit'}});del.onclick=()=>ask('Delete snapshot?','This removes the saved copy only.','Delete',()=>{projects.splice(i,1);if(save('projects',projects)){cleanup(p.upload);cleanup(p.wall)}update();saved()});gallery(p,el);$('#projectList').append(el)});
 if(likes.length)results(likes,$('.results'));else $('.results').textContent='Tap a heart to keep a name here.'
}
ready.then(async()=>{if(route==='saved')await Promise.all(sceneImages.map(i=>i.decode().catch(()=>{})));if(idx>=2||route==='kit')await Promise.all([restore(),...sceneImages.map(img=>img.decode().catch(()=>{}))]);if(route==='saved')saved();else if(idx>=2||route==='kit')editor();else if(idx>=0)generate();else cards()}).catch(err=>{console.error(err);say('Could not load the studio. Please reload.')});
