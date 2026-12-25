'use strict';
const scenes=['Neon city','Lava rift','Aurora','Outrun'];
const sceneImages=scenes.map((_,i)=>{let img=new Image();if(/gaming-banner-maker|gaming-logo-maker|twitch-panel-maker|kit|saved/.test(location.pathname))img.src='/scene'+i+'.webp';return img});
let customScene=null,selected='Logo',sceneBusy=false;
const bounds=new WeakMap(),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function backdrop(c,k,w,h){
 const img=k.scene==='Upload'?(k.localWall||customScene):sceneImages[scenes.indexOf(k.scene)];
 if(!img?.width)return false;
 let factor=Math.max(w/img.width,h/img.height),tw=img.width*factor,th=img.height*factor;
 c.fillStyle='#111216';c.fillRect(0,0,w,h);
 c.drawImage(img,(w-tw)/2,(h-th)/2,tw,th);
 c.fillStyle='rgba(0,0,0,'+(Number(k.shade??30)/100)+')';c.fillRect(0,0,w,h);
 return true
}
function addLayer(c,k,id,x,y,width,height,paint){
 const [W,H]=k.format==='Emblem'?[1024,1024]:sizes[k.format],set=k.placements?.[k.format]?.[id]||{};
 const max=Math.min(4,(W-4)/width,(H-4)/height),scale=clamp(set.scale??1,.15,max);
 const w=scale*width,h=scale*height;
 const cx=clamp((set.cx??(x/W+.5))*W,w/2,W-w/2),cy=clamp((set.cy??(y/H+.5))*H,h/2,H-h/2);
 bounds.get(c.canvas).push({id,cx,cy,w,h,scale,max});
 c.save();c.translate(cx-W/2,cy-H/2);c.scale(scale,scale);paint();c.restore()
}
function handleRow(c,k,entries,maxW,y,size){
 if(!entries.length)return;
 c.save();c.font='700 '+size+'px Inter';c.textAlign='left';c.textBaseline='middle';
 let widths=entries.map(([n,v])=>c.measureText(v).width+size*1.95),total=widths.reduce((a,b)=>a+b,0)+size*1.15*(entries.length-1);
 let fit=Math.min(1,maxW/total),x=-total/2;
 entries.forEach(([n,v],i)=>{
 addLayer(c,k,n,(x+widths[i]/2)*fit,y,widths[i]*fit,size*1.46*fit,()=>{
 c.scale(fit,fit);c.translate(-widths[i]/2,0);c.fillStyle='#fff';c.save();c.translate(0,-size*.73);c.scale(size*1.46/24,size*1.46/24);c.fill(socialPaths[n]);c.restore();
 c.fillText(v,size*1.95,0)
 });
 x+=widths[i]+size*1.15
 });c.restore()
}
function positionLayer(id,next){
 const positions=kit.placements||{},map={...positions[idx===2?'Emblem':kit.format]};
 if(next)map[id]=next;else delete map[id];
 kit.placements={...positions,[idx===2?'Emblem':kit.format]:map}
}
function enableDrag(board){
 const stage=board.parentNode;
 stage.classList.add('interactive');if(idx===2)stage.classList.add('emblem');
 const frame=document.createElement('div');frame.className='surface';stage.append(frame);frame.append(board);
 const box=document.createElement('div');box.className='selection';box.tabIndex=0;box.setAttribute('aria-label','Move selection with arrow keys');
 frame.append(box);
 for(let key of ['nw','ne','sw','se']){let knob=document.createElement('i');knob.className=key;knob.dataset.corner=key;box.append(knob)}
 const bars=document.createElement('div');bars.className='objectBar';
 bars.innerHTML='<select aria-label="Banner layer"></select><input type="range" min="15" max="400" aria-label="Layer size"><output></output><button class="btn">Reset layer</button><button class="btn">Reset layout</button>';
 if(idx===2)bars.firstChild.setAttribute('aria-label','Logo layer');stage.after(bars);
 const [menu,slider,value,reset,all]=bars.children,W=board.width,H=board.height;
 let pieces=bounds.get(board),drag=null;
 for(let p of pieces)menu.add(new Option(p.id,p.id));
 function active(){return pieces.find(p=>p.id===selected)||pieces[0]}
 function outline(){box.hidden=false;
 let p=active();box.classList.toggle('compact',p.h*board.clientWidth/W<25||p.w*board.clientWidth/W<32);selected=p.id;menu.value=selected;slider.max=Math.floor(100*p.max);slider.value=Math.round(100*p.scale);value.value=slider.value+'%';
 Object.assign(box.style,{left:(p.cx-p.w/2)*100/W+'%',top:(p.cy-p.h/2)*100/H+'%',width:p.w*100/W+'%',height:p.h*100/H+'%'});
 }
 function paint(){
 const c=board.getContext('2d');c.clearRect(0,0,W,H);if(idx===2)logo(c,kit,kit.name.trim().toUpperCase());else banner(c,kit,W,H);pieces=bounds.get(board);outline()
 }
 function commit(){frame.classList.remove('snappedX','snappedY');persist();updateTemplates()}
 function change(p,x,y,scale){positionLayer(p.id,{cx:x/W,cy:y/H,scale});paint()}
 outline();
 const snap=alignTools(bars,active,(p,x,y)=>{change(p,x,y,p.scale);commit()});
 menu.onchange=()=>{selected=menu.value;outline();box.focus({preventScroll:true})};
 slider.oninput=()=>{let p=active();change(p,p.cx,p.cy,slider.value/100)};
 slider.onchange=commit;
 reset.onclick=()=>{positionLayer(selected,null);paint();commit()};
 all.onclick=()=>{kit.placements={...kit.placements,[idx===2?'Emblem':kit.format]:{}};paint();commit()};
 box.onkeydown=e=>{
 let v={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(!v)return;
 e.preventDefault();let p=active(),step=e.shiftKey?10:1;change(p,p.cx+step*v[0],p.cy+step*v[1],p.scale);commit()
 };
 function point(e){let r=frame.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]}
 frame.onpointerdown=e=>{
 if(e.button!==0||drag)return;
 let [x,y]=point(e),corner=e.target.dataset.corner;
 let hit=p=>Math.abs(x-p.cx)<=p.w/2&&Math.abs(y-p.cy)<=p.h/2;
 let p=corner?active():[...pieces].reverse().find(hit);
 if(!p){box.hidden=true;return}
 e.preventDefault();box.hidden=false;selected=p.id;outline();box.focus({preventScroll:true});frame.setPointerCapture(e.pointerId);
 drag={p,x,y,corner,id:e.pointerId,prev:kit.placements}
 };
 frame.onpointermove=e=>{
 if(!drag||e.pointerId!==drag.id)return;
 const {p,x,y,corner}=drag,[a,b]=point(e);
 if(!corner){
 let nx=p.cx+a-x,ny=p.cy+b-y;
 let dx=snap.checked&&!e.altKey&&Math.abs(nx-W/2)<5*W/frame.clientWidth,dy=snap.checked&&!e.altKey&&Math.abs(ny-H/2)<5*H/frame.clientHeight;
 frame.classList.toggle('snappedX',dx);frame.classList.toggle('snappedY',dy);
 change(p,dx?W/2:nx,dy?H/2:ny,p.scale)
 }
 else{
 const sx=corner.endsWith('e')?1:-1,sy=corner.startsWith('s')?1:-1;
 const ratio=clamp(1+((a-x)*sx*p.w+(b-y)*sy*p.h)/(p.w*p.w+p.h*p.h),.15/p.scale,p.max/p.scale);
 change(p,p.cx+sx*p.w*(ratio-1)/2,p.cy+sy*p.h*(ratio-1)/2,p.scale*ratio)
 }
 };
 frame.onpointerup=e=>{if(drag?.id===e.pointerId){drag=null;commit()}};
 frame.onpointercancel=()=>{frame.classList.remove('snappedX','snappedY');if(drag){kit.placements=drag.prev;drag=null;paint()}};
}
function backgroundSettings(sec){
 sec.innerHTML='<div class="caption">Kit background</div><div class="sceneGrid"></div><input id="wallFile" type="file" accept="image/jpeg,image/png,image/webp" hidden><button class="btn" id="wallChoose">Upload background</button><small>PNG, JPG or WebP · 10 MB max · saved in this browser</small><label id="shadeLabel">Darken background<input type="range" min="0" max="85" id="shade" value="'+Number(kit.shade??30)+'"></label>';
 const grid=sec.querySelector('.sceneGrid');
 sceneChoices(sec);function choose(name){ensureShape();kit.scene=name;persist();renderEditor()}
 for(let [i,name] of [...scenes,'Pattern','Upload'].entries()){
 let b=document.createElement('button');b.dataset.scene=name;b.textContent=name;b.onclick=()=>choose(name);grid.append(b);
 if(i<4)b.prepend(sceneImages[i].cloneNode())
 }
 $('#wallChoose').onclick=()=>$('#wallFile').click();
 $('#wallFile').onchange=async e=>{
 let f=e.target.files[0];e.target.value='';if(!f||sceneBusy||loading)return;
 if(!['image/png','image/jpeg','image/webp'].includes(f.type)||f.size>10485760)return say('Use a PNG, JPEG or WebP up to 10 MB.');
 sceneBusy=true;$('#store').disabled=$('#export').disabled=$('#wallChoose').disabled=true;
 try{
 let img=await createImageBitmap(f);if(img.width*img.height>32000000){img.close();throw Error()}
 let ratio=Math.min(1,3200/Math.max(img.width,img.height)),temp=canvas(Math.max(1,Math.round(img.width*ratio)),Math.max(1,Math.round(img.height*ratio)));
 let c=temp.getContext('2d');c.fillStyle='#111216';c.fillRect(0,0,temp.width,temp.height);c.drawImage(img,0,0,temp.width,temp.height);img.close();
 const blob=await new Promise(r=>temp.toBlob(r,'image/jpeg',.95));if(!blob)throw Error();
 let id=crypto.randomUUID(),old=kit.wall;await asset('put',id,blob);kit.wall=id;customScene=temp;choose('Upload');cleanup(old)
 }catch{say('Cannot load that image. Try a smaller background.')}
 finally{sceneBusy=false;$('#store').disabled=$('#export').disabled=$('#wallChoose').disabled=false}
 }
}
function syncScenes(){
 if(!$('#wallChoose'))return;
 document.querySelectorAll('[data-scene]').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.scene===(kit.scene||'Pattern'));if(b.dataset.scene==='Upload'){b.hidden=!customScene;b.textContent='My upload'}});
 $('#shadeLabel').hidden=!kit.scene||kit.scene==='Pattern'
}
