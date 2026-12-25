'use strict';
let trail,baseline,mergeKey='',mergeTime=0,restoring=false;
function initTrail(){
 trail=read('edits',{past:[],future:[]});
 baseline=structuredClone(kit);
}
function record(key=''){
 if(!save('kit',kit))return false;
 if(JSON.stringify(baseline)===JSON.stringify(kit))return true;
 const now=Date.now(),discard=trail.future.splice(0);
 if(!key||key!==mergeKey||now-mergeTime>750)trail.past.push(baseline);
 if(trail.past.length>40)discard.push(trail.past.shift());
 mergeKey=key;mergeTime=now;baseline=structuredClone(kit);
 if(save('edits',trail))for(let q of discard){cleanup(q.wall);cleanup(q.upload)}
 updateMoves();return true
}
function updateMoves(){
 if(!$('#backEdit'))return;
 $('#backEdit').disabled=!trail.past.length||restoring;
 $('#nextEdit').disabled=!trail.future.length||restoring
}
async function moveEdit(forward){
 if(loading||sceneBusy||restoring||modal.open)return;
 let [from,to]=forward?[trail.future,trail.past]:[trail.past,trail.future];
 if(!from.length)return;
 const next=from.at(-1);
 if(!save('kit',next))return;
 let tab=$('.tabs [aria-pressed=true]')?.textContent,safe=$('#art').classList.contains('safe');
 restoring=true;main.inert=true;
 try{
 to.push(baseline);kit=from.pop();baseline=structuredClone(kit);mergeKey='';save('edits',trail);
 customImg=null;customScene=null;
 await restore();
 guide.disconnect();editor();
 Array.from(document.querySelectorAll('.tabs button')).find(b=>b.textContent===tab)?.click();
 if(safe&&$('#safe')&&!$('#safe').hidden)$('#safe').click()
 }finally{main.inert=false;restoring=false;updateMoves()}
}
function installTools(){
 const group=document.createElement('div');group.className='editTools';
 group.innerHTML='<button id="backEdit" aria-label="Undo" title="Undo (Ctrl + Z)">'+icon('back')+'</button><button id="nextEdit" aria-label="Redo" title="Redo (Ctrl + Shift + Z)">'+icon('right')+'</button><button id="see" class="btn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>How it will look</button>';
 $('#store').before(group);
 $('#backEdit').onclick=()=>moveEdit(false);$('#nextEdit').onclick=()=>moveEdit(true);
 $('#see').onclick=previewChannel;updateMoves()
}
document.addEventListener('keydown',e=>{
 if(!document.querySelector('.editTools')||!(e.ctrlKey||e.metaKey)||e.altKey||e.target.closest('input,textarea,[contenteditable]')||modal.open)return;
 const k=e.key.toLowerCase();if(k==='z'||k==='y'){e.preventDefault();moveEdit(k==='y'||e.shiftKey)}
});
function alignTools(bars,get,move){
 const tools=document.createElement('div');tools.className='aligners';
 const paths=['M4 3v18M7 7h13v3H7zM7 14h8v3H7z','M12 2v20M3 6h18v4H3zM7 14h10v4H7z','M20 3v18M4 7h13v3H4zM9 14h8v3H9z'];
 ['Left','Center horizontally','Right','Top','Center vertically','Bottom'].forEach((t,i)=>{
 const b=document.createElement('button');b.title=t;b.setAttribute('aria-label',t);b.innerHTML='<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" fill="none"><path transform="rotate('+(i>2?90:0)+' 12 12)" d="'+paths[i%3]+'"/></svg>';
 b.onclick=()=>{let p=get(),[w,h]=idx===2?[1024,1024]:sizes[kit.format],gap=Math.min(w,h)*.025;
 move(p,i>2?p.cx:[gap+p.w/2,w/2,w-gap-p.w/2][i],i<3?p.cy:[gap+p.h/2,h/2,h-gap-p.h/2][i-3])};
 tools.append(b)
 });
 bars.after(tools);
 const snap=document.createElement('label');snap.innerHTML='<input type="checkbox" checked> Snap to center';tools.append(snap);
 return snap.firstElementChild
}
function saveNamed(type){
 modal.innerHTML='<h2>Save a copy</h2><label>Project name<input id="projectName" maxlength="56"></label><p>Saved in this browser. Your earlier projects stay unchanged.</p><div class="row"><button class="btn" id="dismiss">Cancel</button><button class="primary" id="keep">Save copy</button></div>';
 const input=$('#projectName');input.value=(kit.name||'Untitled')+' · '+(type===3?kit.format:type===4?'Panels':type===2?'Logo':'Kit');
 $('#dismiss').onclick=()=>modal.close();
 $('#keep').onclick=()=>{
 const copy={...structuredClone(kit),title:input.value.trim()||'Untitled',time:Date.now(),editorType:type};
 if(save('projects',[copy,...projects])){projects.unshift(copy);update();modal.close();say('Saved on this device')}
 };
 input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)$('#keep').click()};modal.showModal();input.select()
}
function gallery(p,el){
 let thumb=canvas(220,220),c=thumb.getContext('2d');c.scale(220/1024,220/1024);
 const design={...defaults,...p};thumb.className='mini';el.querySelector('.mini').replaceWith(thumb);
 const paintThumb=()=>{c.clearRect(0,0,1024,1024);logo(c,design,design.name.trim().toUpperCase())};
 paintThumb();
 if(p.upload||p.scene==='Upload'){
 Promise.all([['localLogo',p.upload],['localWall',p.scene==='Upload'&&p.wall]].map(async([k,id])=>{
 if(id)try{design[k]=await createImageBitmap(await asset('get',id))}catch{}
 })).then(()=>{if(thumb.isConnected)paintThumb();design.localLogo?.close();design.localWall?.close()})
 }
 el.querySelector('strong').textContent=p.title||p.name||'Untitled';
 let btn=document.createElement('button');btn.textContent='Rename';btn.onclick=()=>{
 const name=prompt('Project name',p.title||p.name||'Untitled')?.trim().slice(0,56);if(!name)return;
 const updated=projects.map(q=>q===p?{...p,title:name}:q);if(save('projects',updated)){projects=updated;saved()}
 };el.querySelector('button').after(btn)
}
async function previewChannel(){
 if(loading||sceneBusy)return say('Finish importing your image first.');
 let platform=idx===4?'Twitch':kit.format,phone=window.innerWidth<620;
 modal.className='channelDialog';modal.onclose=()=>{modal.className='';modal.onclose=null};
 modal.innerHTML='<div class="between"><h2>How it will look</h2><button id="closeView" aria-label="Close preview">×</button></div><div class="previewOptions"><div class="platforms"></div><div class="screens"><button>Desktop</button><button>Phone</button></div></div><div id="channelFrame"></div><div class="between previewFoot"><small>Approximate placement. Device crops can vary.</small><button class="primary" id="editPlatform">Edit this banner</button></div>';
 const dest=$('#channelFrame');
 $('#closeView').onclick=()=>modal.close();modal.showModal();
 const designs={...kit};let assetsReady=false;
 function paint(){
 if(!modal.open||!dest.isConnected)return;
 for(const b of modal.querySelectorAll('.platforms button'))b.setAttribute('aria-pressed',b.title===platform);
 for(const b of modal.querySelectorAll('.screens button'))b.setAttribute('aria-pressed',(b.textContent==='Phone')===phone);
 $('#editPlatform').hidden=platform==='Instagram';
 if(!assetsReady){dest.textContent='Preparing preview…';return}
 const k={...designs,format:platform},name=esc(k.name.trim()||'Your channel'),handle=esc(k['social'+platform]||'@'+k.name.toLowerCase().replace(/\s/g,'')),avatar=draw(2,k);
 avatar.className='avatar';dest.className=phone?'compactView':'';
 const brand='<div class="mockBar">'+netIcon(platform)+platform+'<span></span>•••</div>';
 const identity='<div class="channelLine"><div class="userPic"></div><div><strong>'+name+'</strong><small>'+handle+'</small></div><b>'+(platform==='YouTube'?'Subscribe':'Follow')+'</b></div>';
 let body='';
 if(platform==='Discord')body='<div class="discordRoom"><section><div class="cover"><strong>'+name+'</strong></div><div class="rooms">#　announcements<br>#　general<br>#　highlights<br>◉　Voice lounge</div></section><div class="chat"><strong># general</strong><div class="userPic"></div>Welcome to '+name+'</div></div>';
 else if(platform==='Instagram')body=identity+'<div class="instaBio">'+esc(k.line)+'</div><div class="instaTiles"><div></div><div></div><div></div></div>';
 else body='<div class="cover"></div>'+identity+'<div class="channelLinks">'+(platform==='YouTube'?'Home　　 Videos　　 Shorts　　 Live':'Home　　 About　　 Videos　　 Chat')+'</div><div class="mockPanels"></div>';
 dest.innerHTML='<section class="channelMock '+platform+'">'+brand+body+'</section>';
 dest.querySelector('.userPic').append(avatar);
 if(platform==='Instagram'){let tile=draw(2,k);tile.className='';dest.querySelector('.instaTiles div').append(tile)}
 else{
 let art=draw(3,k);dest.querySelector('.cover').prepend(art);
 if(platform==='Twitch')for(let panel of artwork(4,k).slice(0,3))dest.querySelector('.mockPanels').append(panel);
 }
 }
 for(let net of ['YouTube','Twitch','Discord','Kick','Instagram']){
 let b=document.createElement('button');b.title=net;b.innerHTML=netIcon(net)+'<span>'+net+'</span>';b.setAttribute('aria-label',net);b.onclick=()=>{platform=net;paint()};$('.platforms').append(b)
 }
 for(let b of modal.querySelectorAll('.screens button'))b.onclick=()=>{phone=b.textContent==='Phone';paint()};
 $('#editPlatform').onclick=()=>{if(platform==='Instagram')return;kit.format=platform;persist();modal.close();if(idx===3||route==='kit'){$('#format').value=platform;renderEditor()}else location.href='/gaming-banner-maker'};
 paint();

 assetsReady=true;paint()
}
