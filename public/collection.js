'use strict';
const worlds=['Ridgeline','Pineveil','Ember dunes','Moonbreak','Skyline','Icefield','Red canyon'];
const landscapes=new Map();
function landscape(c,w,h,pat,col){
 if(!worlds.includes(pat))return false;
 const key=[pat,col,Math.round(w/h*100)].join('/');
 let pic=landscapes.get(key);
 if(!pic){
 const W=1280,H=Math.round(W*h/w);
 pic=canvas(W,H);let g=pic.getContext('2d'),n=worlds.indexOf(pat),seed=751+n;
 const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
 const fill=(ink,x,y,a,b)=>{g.fillStyle=ink;g.fillRect(x,y,a,b)};
 const disc=(x,y,r,ink)=>{g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=ink;g.fill()};
 if(!n&&mountain.naturalWidth){
 let f=Math.max(W/mountain.width,H/mountain.height),a=mountain.width*f,b=mountain.height*f;
 g.drawImage(mountain,(W-a)/2,(H-b)/2,a,b);g.globalCompositeOperation='multiply';fill(col,0,0,W,H);g.globalCompositeOperation='source-over'
 }else{
 let sky=g.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#080d22');sky.addColorStop(.6,col);sky.addColorStop(1,'#171526');fill(sky,0,0,W,H);
 for(let j=0;j<200;j++)disc(rnd()*W,rnd()*H*.5,rnd()*1.6,'#ffffff90');
 let sx=W*(n%2?.72:.24),sy=H*.32,r=Math.min(H*.215,W*.14);
 g.shadowColor=col;g.shadowBlur=42;disc(sx,sy,r,'#fff9df');g.shadowBlur=0;
 if(n===3)disc(sx+r*.34,sy-r*.24,r*.94,'#16132d');
 if(n===2||n===4)for(let j=0;j<7;j++)fill(col,sx-r,sy+r*j/7,r*2,2+j);
 for(let l=0;l<5;l++){
 let ink=['#15113546','#17123278','#0a132fb0','#0a1022dc','#070b18'][l],step=[50,20,8,56,41,62,45][n],base=H*(.48+l*.113);
 let points=[];
 for(let x=-step;x<=W+step;x+=step){
 let t=x/W,y=base+H*(Math.sin(t*10+l*2)*.09+Math.cos(t*5+l)*.06-(n===2?0:rnd()*.095));
 if(n===6)y-=H*(Math.abs(t-.5)>.23+l*.035?.25:0);
 points.push([x,y]);
 if(n===4){let top=y-rnd()*H*.24;fill(ink,x,top,step+1,H);fill(ink,x+9,top-12,19,13);for(let a=0;a<4;a++)for(let b=0;b<12;b++)if(rnd()<.27)fill(col+'88',x+4+a*9,top+6+b*10,5,3)}
 if(n===1){let tall=(.1+rnd()*.25)*H*(.38+l*.17);g.fillStyle=ink;g.beginPath();for(let j=0;j<3;j++){let z=y-tall+j*tall*.22;g.moveTo(x,z);g.lineTo(x-8-j*4,z+tall*.62);g.lineTo(x+8+j*4,z+tall*.62)}g.fill()}
 }
 if(n===4)continue;
 g.beginPath();g.moveTo(-step,H);for(let [x,y] of points){if(n===6)g.lineTo(x,points[Math.max(0,Math.round(x/step))][1]);g.lineTo(x,y)}g.lineTo(W+step,H);g.fillStyle=ink;g.fill();
 if(n===5)for(let [x,y] of points){g.beginPath();g.moveTo(x,y);g.lineTo(x-65,y+H*.26);g.lineTo(x-12,y+H*.04);g.fillStyle='#defaff55';g.fill()}
 }
 }
 let v=g.createRadialGradient(W/2,H/2,0,W/2,H/2,W*.52);v.addColorStop(0,'#07080bbc');v.addColorStop(1,'#07080b12');fill(v,0,0,W,H);
 if(landscapes.size>=22)landscapes.delete(landscapes.keys().next().value);landscapes.set(key,pic)
 }
 c.drawImage(pic,0,0,w,h);return true
}
const panelFrames=['Rail','Ticket','Split','Cinema','Neon','Clean','Chevron','Underline'];
const extraStyles=worlds.slice(1).map((pattern,i)=>({title:pattern,pattern,color:['#48efaa','#ff973b','#ac8aff','#ff4fb9','#79deff','#ff6148'][i],mark:[1,4,3,7,6,2][i],font:['Oxanium','Bungee','Russo One','Audiowide','Teko','Racing Sans One'][i],plate:['Outline','Block','None','Pill','Ribbon','Slash'][i],shape:['Circle','Rounded','Square','Hexagon','Shield','Diamond'][i]}));
function sceneChoices(sec){
 const grid=document.createElement('div');grid.className='sceneGrid scenic';
 for(const pattern of worlds){
 let b=document.createElement('button'),sample=canvas(260,100);b.dataset.land=pattern;b.append(sample,pattern);
 b.onclick=()=>{kit.pattern=pattern;kit.scene='Pattern';$('#pattern').value=pattern;ensureShape();persist();renderEditor()};grid.append(b)
 }
 sec.prepend(grid);sec.insertAdjacentHTML('afterbegin','<div class="caption">Landscapes · tinted with your accent</div>')
}
function ensureShape(){if(idx===2&&kit.shape==='Clear'){$('#shape').value=kit.shape='Circle'}}
function syncCollection(){
 document.querySelectorAll('[data-land]').forEach(b=>{
 if(b.dataset.ink!==kit.color){landscape(b.firstChild.getContext('2d'),260,100,b.dataset.land,kit.color);b.dataset.ink=kit.color}
 b.setAttribute('aria-pressed',(!kit.scene||kit.scene==='Pattern')&&kit.pattern===b.dataset.land)
 });
 if($('#panelFrame'))for(let id of ['panelFrame','panelSide','panelSize','panelInk','panelSymbol','panelCase','panelHeight'])$('#'+id).value=kit[id]??panelDefaults[id]
}
const panelDefaults={panelFrame:'Rail',panelSide:'Left',panelSize:40,panelInk:'#ffffff',panelSymbol:'Logo',panelCase:'Uppercase',panelHeight:96};
function panelControls(sec){
 const k={...panelDefaults,...kit};
 sec.insertAdjacentHTML('afterbegin',select('panelFrame','Frame',panelFrames,k.panelFrame)+select('panelSide','Icon position',['Left','Right','Hidden'],k.panelSide)+select('panelSymbol','Icon',['Logo','By label','Star','Heart','Diamond','Bolt'],k.panelSymbol)+select('panelHeight','Height in pixels',['72','96','120','160'],String(k.panelHeight))+select('panelCase','Letter case',['Uppercase','As typed','Lowercase'],k.panelCase)+'<label>Text size<input type="range" min="16" max="70" id="panelSize"></label><label>Text color<input type="color" id="panelInk"></label>');
 let sets=document.createElement('div');sets.className='panelSets';
 for(let [name,labels] of Object.entries({Streamer:'About me, Schedule, Donate, Socials, Gear, Rules',Esports:'Roster, Matches, Sponsors, Highlights, Discord, Merch',Community:'Welcome, Rules, Join us, Events, FAQ, Support'})){
 let b=document.createElement('button');b.className='btn';b.textContent=name;b.onclick=()=>{$('#panels').value=kit.panels=labels;persist();renderEditor()};sets.append(b)
 }
 $('#panels').parentElement.after(sets)
}
function studioImage(k){return k.upload&&(k.localLogo||customImg)?trimLogo(k.localLogo||customImg,Number(k.removal)||0):mascot(k)}
function panelArt(c,design,label,w,h){
 const k={...panelDefaults,...design},col=k.color,f=k.panelFrame,has=k.panelSide!=='Hidden',right=k.panelSide==='Right',space=has?Math.min(100,h*.88):0;
 if(!backdrop(c,k,w,h))bg(c,w,h,col,k.pattern);
 c.save();if(right){c.translate(w,0);c.scale(-1,1)}
 c.fillStyle=col;c.strokeStyle=col;c.lineWidth=3;
 if(f==='Rail')c.fillRect(0,0,6,h);
 if(f==='Cinema'){c.fillRect(0,0,w,4);c.fillRect(0,h-4,w,4)}
 if(f==='Split'||f==='Chevron'){c.beginPath();c.moveTo(0,0);c.lineTo(space+12,0);c.lineTo(space+(f==='Chevron'?26:-4),h/2);c.lineTo(space+(f==='Chevron'?12:-20),h);c.lineTo(0,h);c.fillStyle=col+'99';c.fill()}
 if(f==='Neon'||f==='Ticket'){if(f==='Neon'){c.shadowBlur=10;c.shadowColor=col}else c.setLineDash([10,5]);c.beginPath();c.roundRect(6,6,w-12,h-12,10);c.stroke()}
 if(f==='Underline')c.fillRect(space+18,h*.81,w-space-36,3);
 c.restore();
 const x=right?w-space/2-8:space/2+8,y=h/2,d=Math.min(space*.9,h-16)*k.scale/100;
 c.shadowBlur=6;c.shadowColor='#070819';
 if(has){
 if(k.panelSymbol==='Logo'){let img=studioImage(k),r=d/Math.max(img.width,img.height);c.drawImage(img,x-img.width*r/2,y-img.height*r/2,img.width*r,img.height*r)}
 else{
 let glyph={Star:'★',Heart:'♥',Diamond:'◆',Bolt:'ϟ'}[k.panelSymbol]||(/donat|support|tip|sub/i.test(label)?'♥':/schedule|event|match/i.test(label)?'▦':/social|discord|join/i.test(label)?'@':/rule|faq/i.test(label)?'!':/gear|setup/i.test(label)?'⚙':'★');
 textFit(c,glyph,x,y,d*.85,d,k.panelInk,'Bold')
 }}
 let offset=space+(has?14:0);
 textFit(c,k.panelCase==='Uppercase'?label.toUpperCase():k.panelCase==='Lowercase'?label.toLowerCase():label,(w+(right?-offset:offset))/2,y,Math.min(+k.panelSize,h*.66),w-offset-30,k.panelInk,k.font)
}
