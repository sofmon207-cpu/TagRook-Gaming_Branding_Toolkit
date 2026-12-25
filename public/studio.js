const gameFonts={"Oxanium": "F0", "Audiowide": "F1", "Orbitron": "F2", "Teko": "F3", "Russo One": "F4", "Racing Sans One": "F5", "Press Start 2p": "F6", "Black Ops One": "F7", "Bungee": "F8"}, networks={"YouTube": "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z", "Twitch": "M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z", "Discord": "M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z", "Kick": "M1.333 0h8v5.333H12V2.667h2.667V0h8v8H20v2.667h-2.667v2.666H20V16h2.667v8h-8v-2.667H12v-2.666H9.333V24h-8Z", "Instagram": "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"};
const mountain=new Image();if(location.pathname!=='/')mountain.src='/range.webp';
const netKeys=Object.keys(networks),socialPaths=Object.fromEntries(netKeys.map(n=>[n,new Path2D(networks[n])]));
let trimmed,sourceImg,lastLevel;
function trimLogo(img,level){
 if(img===sourceImg&&level===lastLevel&&trimmed)return trimmed;
 let w=img.width,h=img.height,out=canvas(w,h),ctx=out.getContext('2d');
 ctx.drawImage(img,0,0);let frame=ctx.getImageData(0,0,w,h),data=frame.data;
 if(level){
 // Sample the outer perimeter. Only remove pixels reachable from it.
 const hist=new Map(),border=[];
 function sample(i){
 border.push(i);let j=i*4;if(data[j+3]<32)return;
 let k=(data[j]>>5)*64+(data[j+1]>>5)*8+(data[j+2]>>5);
 let v=hist.get(k)||[0,0,0,0];v[0]++;for(let m=1;m<4;m++)v[m]+=data[j+m-1];hist.set(k,v)
 }
 for(let x=0;x<w;x++){sample(x);sample((h-1)*w+x)}
 for(let y=1;y<h-1;y++){sample(y*w);sample(y*w+w-1)}
 let bg=[...hist.values()].sort((a,b)=>b[0]-a[0]).filter(v=>v[0]>border.length*.075).slice(0,3).map(([n,r,g,b])=>[r/n,g/n,b/n]);
 const queue=new Int32Array(w*h),seen=new Uint8Array(w*h);let head=0,tail=0;
 function visit(i){
 if(seen[i])return;seen[i]=1;let j=i*4;
 let diff=Infinity;
 for(let [r,g,b] of bg)diff=Math.min(diff,Math.max(Math.abs(r-data[j]),Math.abs(g-data[j+1]),Math.abs(b-data[j+2])));
 if(diff<=level||data[j+3]<20){data[j+3]=0;queue[tail++]=i}
 else if(diff<level+12)data[j+3]*=(diff-level)/12;
 }
 border.forEach(visit);
 while(head<tail){let i=queue[head++];if(i%w)visit(i-1);if(i%w<w-1)visit(i+1);if(i>=w)visit(i-w);if(i<w*(h-1))visit(i+w)}
 }
 let x0=w,x1=-1,y0=h,y1=-1;
 for(let i=0;i<w*h;i++)if(data[i*4+3]>32){let x=i%w,y=Math.floor(i/w);x0=Math.min(x,x0);y0=Math.min(y,y0);x1=Math.max(x,x1);y1=Math.max(y,y1)}
 if(x1<0||y1<0){say('No foreground found. Keeping the original.');return img}
 ctx.putImageData(frame,0,0);
 let crop=canvas(x1-x0+1,y1-y0+1);
 crop.getContext('2d').drawImage(out,-x0,-y0);trimmed=crop;sourceImg=img;lastLevel=level;
 return crop
}
function banner(c,k,w,h){
 let col=k.color;
 bounds.set(c.canvas,[]);
 if(!backdrop(c,k,w,h))bg(c,w,h,col,k.pattern);
 const youtube=k.format==='YouTube',width=youtube?1490:w*.91,height=youtube?395:Math.min(h*.8,w*.36);
 c.save();c.translate(w/2,h/2);
 let img=k.upload&&customImg?trimLogo(customImg,Number(k.removal)||0):mascot(k);
 const name=k.name.trim().toUpperCase(),line=[k.tag?'['+k.tag+']':'',k.line].join(' ').trim().toUpperCase();
 const rows=netKeys.map(n=>[n,(k['social'+n]||'').trim()]).filter(([n,v])=>v);
 let d=height*(rows.length?.66:.91)*k.scale/100;
 const r=Math.min(d/img.height,width*.4/img.width),iw=img.width*r,ih=img.height*r;
 let fs=height*(rows.length?.41:.48),font=k.font;
 c.font=font==='Rush'?'italic 700 '+fs+'px Display':'700 '+fs+'px '+(typefaces[font]||'Inter');
 let gap=height*.074,limit=width-iw-gap;
 let labelSize=height*.076,tw=c.measureText(name).width;
 c.font='700 '+labelSize+'px Inter';
 let blockW=Math.min(limit,Math.max(tw,c.measureText(line).width,0)),both=blockW>0;
 let start=-(iw+(both?blockW+gap:0))/2,mid=rows.length?-height*.136:0;
 addLayer(c,k,'Logo',start+iw/2,mid,iw,ih,()=>c.drawImage(img,-iw/2,-ih/2,iw,ih));
 let left=start+iw+gap;
 function paint(t,y,s,ink,face){
 if(!t)return;
 c.font=face==='Rush'?'italic 700 '+s+'px Display':'700 '+s+'px '+(typefaces[face]||'Inter');
 let actual=Math.min(blockW,c.measureText(t).width);
 let tm=c.measureText(t),bh=Math.min(s*.9,tm.actualBoundingBoxAscent+tm.actualBoundingBoxDescent);
 addLayer(c,k,face==='Bold'&&s===labelSize?'Tagline':'Name',left+actual/2,mid+y,actual,Math.max(2,bh),()=>textFit(c,t,0,0,s,actual,ink,face))
 }
 c.shadowColor='#000';c.shadowBlur=height*.038;
 paint(name,line?-height*.066:0,fs,'white',font);
 paint(line,name?height*.194:0,labelSize,col,'Bold');
 let size=height*.077;
 c.font='700 '+size+'px Inter';
 const wrap=rows.length>1&&rows.reduce((a,[n,v])=>a+c.measureText(v).width+size*3.1,0)>width*1.33;
 if(wrap){const split=Math.ceil(rows.length/2);handleRow(c,k,rows.slice(0,split),width,height*.305,size*.84);handleRow(c,k,rows.slice(split),width,height*.44,size*.84)}
 else handleRow(c,k,rows,width,height*.365,size);
 c.restore()
}
const toolIcons={type:'M4 8V4h16v4M12 5v15M8 20h8',art:'M4 4h16v8Q20 18 12 22Q4 18 4 12Z',share:'M9 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0m12-7a3 3 0 1 1-6 0 3 3 0 1 1 6 0m0 14a3 3 0 1 1-6 0 3 3 0 1 1 6 0M8 11l7-5M8 13l7 5',design:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',save:'M4 3h13l3 3v15H4zM8 3v6h8V3M8 21v-7h8v7'};
function netIcon(n){return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="'+networks[n]+'"/></svg>'}
function organize(type){
 Object.assign(icons,toolIcons);
 document.body.classList.add('studio');
 let controls=$('#controls'),stage=$('#art').parentElement,header=document.createElement('div');
 header.className='toolbar';header.append($('main h1'),$('.subnav'),$('#store'),$('#export'));main.prepend(header);
 $('#store').innerHTML=icon('save')+' Save project';
 $('.back').remove();$('main>p').remove();stage.querySelector('.spaced').remove();
 stage.append($('.picker'));$('.picker h2').textContent='Templates';
 let tabs=document.createElement('div');tabs.className='tabs';controls.prepend(tabs);
 let active,sections={};
 function group(key,name,...items){
 let sec=document.createElement('section'),btn=document.createElement('button');sections[key]=sec;
 btn.innerHTML=icon(key)+name;btn.setAttribute('aria-pressed','false');
 btn.onclick=()=>{for(let el of tabs.children)el.setAttribute('aria-pressed',String(el===btn));for(let s of Object.values(sections))s.hidden=s!==sec};
 sec.className='setting';tabs.append(btn);controls.append(sec);sec.hidden=true;
 for(let s of items){let item=$(s);if(item)sec.append(item.closest('label')||item)}
 if(!active){active=btn;btn.click()}return sec
 }
 let typeSection=group('type','Text','#format','#name','#line','#tag','#panels','#font');
 $('#font').parentNode.hidden=true;
 let samples=document.createElement('div');samples.innerHTML='<div class="caption">Lettering</div><div class="samples"></div>';typeSection.append(samples);
 for(let [name,face] of Object.entries(typefaces)){
 let b=document.createElement('button');b.dataset.face=name;b.innerHTML='<span style="font-family:'+face+';font-weight:700">RIFT</span>'+name;
 b.onclick=()=>{kit.font=name;$('#font').value=name;persist();renderEditor()};$('.samples').append(b)
 }
 let art=group('art','Logo','.upload','.marks','#scale');
 let label=[...controls.children].find(e=>e.textContent==='Mascot');if(label)art.insertBefore(label,$('.marks'));
 let design=group('design','Style','.colors','#original','#pattern','#shape','#plate');
 design.insertAdjacentHTML('afterbegin','<div class="caption">Team colors</div>');
 {
 if(type===2)typeSection.prepend(Object.assign(document.createElement('label'),{innerHTML:'Logo tagline<input maxlength="40" id="emblemLine" value="'+esc(kit.emblemLine||'')+'">'}));
 if(type===4)panelControls(design);
 icons.wall='M3 4h18v16H3zM3 16l6-6 6 6 3-3 3 3M16 8h1v1h-1z';icons.art='M4 4h16v8Q20 18 12 22Q4 18 4 12Z';backgroundSettings(group('wall','Backdrop'));if(type!==4){let sec=group('share','Socials');sec.innerHTML=(type===2?select('emblemHandles','Handles on logo',['Hide','Show'],kit.emblemHandles||'Hide'):'')+'<div class="caption">Shared handles</div><p>Handles are shared with your banner. Leave unused fields blank.</p>'+netKeys.map(n=>'<label>'+n+'<span class="handle">'+netIcon(n)+'<input maxlength="32" id="social'+n+'" placeholder="@yourhandle" value="'+esc(kit['social'+n]||'')+'"></span></label>').join('');
 if(type===2)sec.addEventListener('input',e=>{if(e.target.id.startsWith('social'))$('#emblemHandles').value=kit.emblemHandles='Show'});}
 $('.upload').insertAdjacentHTML('beforeend','<div id="maskTools" hidden><canvas width="384" height="170"></canvas><button class="btn" id="cut">Remove background</button><label id="level">Edge tolerance<input type="range" min="1" max="140" id="removal"></label><small>Best for a solid background. Increase tolerance for uneven edges.</small></div>');
 $('#cut').onclick=()=>{kit.removal=Number(kit.removal)?0:36;persist();renderEditor()};
 if(type===3){
 const switcher=document.createElement('button');switcher.id='safe';switcher.className='btn';switcher.textContent='Show safe area';
 switcher.onclick=()=>{let on=$('#art').classList.toggle('safe');switcher.textContent=on?'Hide safe area':'Show safe area'};stage.prepend(switcher)
 }
 }
}
function syncStudio(){syncScenes();syncCollection();
 for(let b of document.querySelectorAll('.samples button'))b.setAttribute('aria-pressed',String(b.dataset.face===kit.font));
 if($('#safe'))$('#safe').hidden=kit.format!=='YouTube';
 if(!$('#maskTools'))return;
 let show=kit.upload&&customImg;
 $('#maskTools').hidden=!show;
 if(idx>=2||route==='kit'){$('.marks').hidden=!!show;$('.marks').previousElementSibling.hidden=!!show}
 if(!show)return;
 const c=$('#maskTools canvas'),ctx=c.getContext('2d'),img=trimLogo(customImg,Number(kit.removal)||0),r=Math.min(364/img.width,150/img.height);
 ctx.clearRect(0,0,384,170);ctx.drawImage(img,(384-img.width*r)/2,(170-img.height*r)/2,img.width*r,img.height*r);
 $('#cut').textContent=Number(kit.removal)?'Restore background':'Remove background';
 $('#level').hidden=!Number(kit.removal);$('#removal').value=kit.removal||36
}
const guide=new ResizeObserver(entries=>{for(let {target,contentRect:r} of entries)if(target.parentElement){target.parentElement.style.setProperty('--guide-w',r.width*1235/2048+'px');target.parentElement.style.setProperty('--guide-h',r.height*338/1152+'px')}});
