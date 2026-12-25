'use strict';
(()=>{
function pack(seed){
 const bytes=seed.replaceAll('-','').match(/../g).map(v=>parseInt(v,16))
 const first='Ghost Solar Phantom Jade Ivory Arc Frost Dusk Ember Ultra Crimson Silent Kinetic Zero Obsidian Wild Silver Iron Arctic Onyx Nova Apex Lunar Storm Rogue Ash Neon Void Sonic Copper Polar Night'.split(' ')
 const last='Talon Bloom Cartel Circuit Forge Crest Legion Hawk District Pact Syndicate Rush Union Reign Order Division Tide Club Watch Wave Pulse Squadron Signal Spear Crown Rift Knights Guard Orbit Fang Dawn Force'.split(' ')
 return Array.from({length:4},(_,i)=>{
 const a=bytes[i],b=bytes[i+4],d=bytes[i+8],f=bytes[i+12]
 const left=first[(a%8)*4+i],right=last[b%32]
 return {name:left+' '+right,tag:left[0]+right[0]+right[1].toUpperCase(),mark:(d%2)*4+i,color:['#aff338','#75dbff','#ff6445','#ffb640','#bb99ff','#50ffd3','#ff669a','#edf0fd'][(f%2)*4+i],pattern:['Moonbreak','Skyline','Ridgeline','Pineveil','Ember dunes','Icefield','Red canyon','Rays'][a%8],font:['Orbitron','Teko','Oxanium','Russo One','Bungee','Audiowide'][b%6],shape:['Shield','Circle','Hexagon','Rounded'][d>>4&3],plate:['Slash','Outline','Ribbon','Pill'][f>>3&3]}
 })
}

 const wallet=$('#wallet'),dialog=document.createElement('dialog');
 dialog.id='account';dialog.setAttribute('aria-label','Brand sets');document.body.append(dialog);
 const data={sets:read('brandSets',[])};let slot=0;
 function render(){
 dialog.innerHTML='<div class="between"><h2>Brand sets</h2><button id="acctClose" aria-label="Close">×</button></div><section id="acctBody"><p>Try four names with matching mascots and colors. Pick one to open it in the logo maker.</p><button id="createSet" class="primary">Generate four more</button></section>';
 const body=$('#acctBody');
 $('#acctClose').onclick=()=>dialog.close();
 $('#createSet').onclick=generateSet;
 if(data.sets.length){
 slot=Math.min(slot,data.sets.length-1);
 const label=document.createElement('label');label.textContent='Recent sets on this device';let menu=document.createElement('select');label.append(menu);
 data.sets.forEach((p,i)=>menu.add(new Option('Set '+(data.sets.length-i)+' · '+new Date(p.time).toLocaleString(),i)));
 menu.value=slot;menu.onchange=()=>{slot=+menu.value;render()};body.append(label);
 const grid=document.createElement('div');grid.className='brandGrid';body.append(grid);
 for(const item of data.sets[slot].options){
 const b=document.createElement('button');b.innerHTML='<img src="/mark'+Number(item.mark)+'.webp" alt=""><span><strong>'+esc(item.name)+'</strong><small>'+esc(item.pattern)+' · '+esc(item.tag)+'</small></span>';
 b.style.setProperty('--ink',item.color);
 b.onclick=()=>{dialog.close();ask('Use '+esc(item.name)+'?','Apply this style to your current kit and open the logo maker. Saved copies stay unchanged.','Use in kit',()=>{
 const next={...kit,...item,scene:'Pattern',scale:100,tint:item.color,placements:{},removal:0};delete next.upload;
 kit=next;if(!persist())return
 location.href='/gaming-logo-maker'
 })};grid.append(b)
 }
 }

 const note=document.createElement('small');note.textContent='Unlimited generations. The last 20 sets stay in this browser profile.';body.append(note)
 }
 function generateSet(){
 data.sets.unshift({time:Date.now(),options:pack(crypto.randomUUID())});data.sets.length=Math.min(20,data.sets.length);
 slot=0;save('brandSets',data.sets);render()
 }
 wallet.onclick=()=>{if(!data.sets.length)generateSet();else render();dialog.showModal()};
 window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
})();
