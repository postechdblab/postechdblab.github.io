const researchMedia={turbolynx:'./turbolynx.webp',llm:'./llm.webp',cadenza:'./cadenza.webp',fastest:'./fastest.webp',fif:'./fif.webp',autosaddler:'./autosaddler.webp'};
const robotMedia={poster:"./poster.webp",mp4:"./robot.mp4",webm:"./robot.webm"};
function createWalkthrough(initialId,onChange){
 const $=id=>document.getElementById(id), nav=$('area-buttons'),stage=$('scene'),steps=$('steps'),video=document.createElement('video'),layer=document.createElement('div'),play=$('motionBtn'),reset=$('restart');
 video.muted=true;video.playsInline=true;video.preload='metadata';video.setAttribute('aria-hidden','true');
 video.poster=robotMedia.poster;video.src=video.canPlayType('video/mp4; codecs="avc1.64001f"')?robotMedia.mp4:robotMedia.webm;
 const photos=researchMedia;
 const photo=new Image();photo.className='scene-photo';photo.alt='';photo.fetchPriority='high';
 stage.append(photo,video,layer);
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let lang=1,subject=directions.findIndex(d=>d.id===initialId),s=0,visible=true,paused=reduce.matches,elapsed=0,last=0,frame=0,manual=false;
 const t=v=>v[lang],tr=(a,b)=>lang?b:a;
 const current=()=>directions[subject];
 const duration=()=>current().id==='cup'?[3200,3500,3800,6800][s]:[4600,4900,5100,5200][s];
 function label(b,v){b.setAttribute('aria-label',v);b.title=v}
 function updateNav(){
   [...nav.children].forEach((el,i)=>el.setAttribute('aria-pressed',i===subject));
   const id=current().id;
   if(photo.dataset.id!==id){
     photo.hidden=id==='cup';
     if(!photo.hidden)photo.src=photos[id];
     photo.dataset.id=id;
   }
   const paper=papers.find(p=>p.id===id);
   const resource=(url,txt)=>`<a target="_blank" rel="noopener noreferrer" href="${url}">${txt}</a>`;
   $('evidence').innerHTML=(paper?`<button data-paper="${id}">${tr('연구 설명','Study details')} · ${paper.venue} ${paper.year}${paper.demo?' Demo':''}</button>`:
     resource('https://docs.vllm.ai/en/latest/features/automatic_prefix_caching/',tr('기술 예시 · vLLM','Technical example · vLLM')))+
     (id==='cup'?resource('https://vap-project.github.io/',tr('실제 로봇 영상','Real robot videos')):id==='fastest'?resource('https://arxiv.org/abs/2304.00715',tr('관련 이론 · PODS 2023','Join sampling · PODS 2023')):id==='cadenza'?resource('https://arxiv.org/abs/2606.29151','SIGMOD 2027'):id==='fif'?`<button data-paper="lilac">${tr('멀티모달 검색','Multimodal retrieval')} · EMNLP 2025</button>`:id==='turbolynx'?`<button data-paper="themis">${tr('GPU 병렬 처리','GPU execution')} · VLDB 2025</button>`:id==='llm'?`<button data-paper="hiq">${tr('추론 비용','Reasoning costs')} · NeurIPS 2026</button>`:'');
   $('evidence').insertAdjacentHTML('afterbegin',`<a href="#highlights">${tr('연구 소개','Overview')}</a><a href="#papers" id="jumpToWork">${tr('관련 논문','Related work')}</a>`);
   for(let i=0;i<4;i++){
    label(steps.children[i],(i+1)+'. '+t(current().steps[i].name));
   }
 }
 const zoom=$('zoom'),viewport=stage.parentElement;
 function setZoom(on){
  zoom.setAttribute('aria-pressed',String(on));
  label(zoom,on?tr('원래 크기로','Reset zoom'):tr('그림 확대','Zoom in'));
  viewport.classList.toggle('zoomed',on);
  viewport.tabIndex=on?0:-1;
  if(on){viewport.scrollLeft=current().id==='cup'?(viewport.scrollWidth-viewport.clientWidth)/2:0}
  else{viewport.scrollLeft=0;viewport.scrollTop=0}
  viewport.setAttribute('aria-label',tr('연구 과정 애니메이션','Research animation'));
 }
 zoom.onclick=()=>setZoom(!viewport.classList.contains('zoomed'));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&viewport.classList.contains('zoomed'))setZoom(false)});
 function progress(){
   const pct=Math.min(1,elapsed/duration());
   steps.children[s].firstChild.style.transform=`scaleX(${pct})`;
 }
 function draw(){
   const walk=current(),part=walk.steps[s];
   if(walk.id==='cup')stage.dataset.kind=tr('3D 시뮬레이션','3D simulation');
   else delete stage.dataset.kind;
   video.hidden=current().id!=='cup';
   layer.innerHTML=drawMechanism(walk.id,s,lang);
   $('walk-title').innerHTML=`<span>0${s+1} / 04</span> ${t(part.name)}`;
   $('explanation').textContent=t(part.text);
   [...steps.children].forEach((el,i)=>{
    el.setAttribute('aria-pressed',s===i);
    el.firstChild.style.transform=`scaleX(${i<s?1:0})`;
   });
   progress();
 }
 function animate(now){
   frame=0;
   if(last)elapsed+=Math.min(now-last,160);
   last=now;
   if(elapsed>=duration()){go((s+1)%4);return}
   if(current().id==='cup'&&s===3&&manual&&video.readyState>=2&&!video.seeking&&Math.abs(video.currentTime-elapsed/1000)>.07)video.currentTime=Math.min(4.99,elapsed/1000);
   progress();frame=requestAnimationFrame(animate)
 }
 function sync(){
   const stopped=$('screen').classList.contains('cinema')||paused||!visible||document.hidden||$('detail').open;
   stage.classList.toggle('hold',stopped);
   play.innerHTML=`<svg aria-hidden="true"><use href="#i-${paused?'play':'pause'}"/></svg>`;
   label(play,paused?tr('자동 재생','Play animation'):tr('일시 정지','Pause animation'));
   if(stopped&&frame){cancelAnimationFrame(frame);last=frame=0}
   if(!stopped&&!frame)frame=requestAnimationFrame(animate);
   if(stopped||current().id!=='cup'||s!==3)video.pause();
   else if(!video.ended&&!manual)video.play().catch(e=>{if(e.name!=='AbortError')manual=true});
 }
 function go(i){
   s=i;elapsed=0;last=0;manual=false;
   video.pause();if(video.readyState&&video.currentTime)video.currentTime=0;
   stage.classList.toggle('still',paused);
   draw();sync()
 }
 function choose(i,scroll=true){
   subject=i;setZoom(false);updateNav();go(0);onChange(current().id);
   if(scroll&&innerWidth<840&&$('walkthrough').getBoundingClientRect().bottom>innerHeight) $('walkthrough').scrollIntoView({block:'start'})
 }
 for(let i=0;i<4;i++){
   let button=document.createElement('button');button.innerHTML='<i></i>';button.onclick=()=>go(i);steps.append(button)
 }
 play.onclick=()=>{paused=!paused;if(!paused)stage.classList.remove('still');sync()};
 reset.onclick=()=>{paused=false;go(0)};
 document.addEventListener('visibilitychange',sync);
 new MutationObserver(sync).observe($('screen'),{attributes:true,attributeFilter:['class']});
 new MutationObserver(sync).observe($('detail'),{attributes:true,attributeFilter:['open']});
 if('IntersectionObserver'in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(stage);
 reduce.addEventListener?.('change',()=>{if(reduce.matches){paused=true;sync()}});
 return function renderWalk(language,newId){
  if(newId){choose(directions.findIndex(d=>d.id===newId),false);return}
  lang=language;setZoom(viewport.classList.contains('zoomed'));
  nav.innerHTML=directions.map((d,i)=>`<button aria-controls="walkthrough highlights papers"><svg aria-hidden="true" viewBox="0 0 24 24">${icons[i]}</svg><span><strong>${t(d.title)}</strong><small>${t(d.topic)}</small></span></button>`).join('');
  [...nav.children].forEach((b,i)=>b.onclick=()=>choose(i));
  label(reset,tr('처음부터 재생','Replay from the start'));
  steps.setAttribute('role','group');label(steps,tr('애니메이션 단계 선택','Select animation step'));
  stage.classList.toggle('still',paused);updateNav();draw();sync();
 };
}
