// The photograph, key idea, keyword and three timeline cues for each study.
// Source facts and outbound links live in records.js and page.js.
const filmPhotos={grip:'./grip.webp',reference:'./reference.webp',...researchMedia,robot:robotMedia.poster,city:'./city.webp',port:'./port.webp',parallel:'./parallel.webp',replay:'./replay.webp',stars:'./stars.webp',evidence:'./evidence.webp',catalog:'./catalog.webp',lightbox:'./lightbox.webp'};
const storyboards={
 turbolynx:['city','친구의 친구를 찾아서','Two hops away','Graph Analytics','친구 찾기|친구의 친구|도시별 집계','Find friends|Follow links|Group by city'],
 themis:['parallel','GPU가 쉬지 않게 하려면?','Keeping a GPU busy','GPU Joins','작업 쏠림|남은 작업 분할|스레드에 재분배','Spot overload|Split work|Redistribute'],
 batcher:['port','한 번에 몇 질의까지?','Which queries fit together?','Query Batching','질의 수집|비용 예측|묶음 실행','Collect queries|Estimate cost|Run batches'],
 doppelganger:['replay','로그 한 번으로 재현하기','Replay in parallel','Log Replay','로그 읽기|순서 제약 찾기|병렬 재실행','Read log|Find dependencies|Replay'],
 fastest:['stars','삼각형이 몇 개일까?','How many triangles?','Graph Sampling','후보 찾기|표본 추출|개수 추정','Filter candidates|Sample|Estimate count'],
 time:['city','순서가 맞는 경로만','Timing matters','Temporal Graphs','사건 연결|시간 비교|경로 가지치기','Link events|Check times|Prune paths'],
 asm:['catalog','조인하면 몇 행일까?','How many rows?','Cardinality','열 간 상관관계|표본 결합|행 수 예측','Learn correlations|Join samples|Estimate rows'],
 delta:['stars','연결 하나가 바꾼 것','One new edge','Dynamic Graphs','그래프 갱신|새 패턴 탐색|알고리즘 비교','Update graph|Find changes|Compare methods'],
 recg:['turbolynx','JSON의 숨은 구조','Inside JSON','Schema Discovery','안쪽부터 탐색|유사 구조 묶기|스키마 추론','Read fields|Cluster structures|Infer schema'],
 'turbolynx-demo':['catalog','필요한 열만 읽기','Skip the scan','Property Index','속성 선택|데이터 건너뛰기|선택한 열 집계','Pick property|Skip groups|Aggregate'],
 'asm-demo':['port','추정값과 실측값','How close is the estimate?','Join Estimates','통계 수집|행 수 추정|오차 비교','Collect statistics|Estimate rows|Compare error'],
 'doppelganger-demo':['replay','재실행 순서를 간결하게','A leaner replay graph','SAP HANA','작업 기록|의존성 압축|재실행','Capture workload|Compact graph|Replay'],
 hiq:['evidence','한 번 더 검색할까?','Search again?','Adaptive Reasoning','단서 검토|두 비용 비교|검색 결정','Check clues|Weigh costs|Decide'],
 fif:['fif','막다른 길도 단서가 된다','A dead end is a clue','Agent Memory','경로 기억|이전 단서로|질문 바꾸기','Trace the search|Backtrack|Rephrase'],
 helios:['catalog','표와 글이 만나는 곳','Connecting the clues','Multi-hop RAG','표 일부 찾기|문단 연결|근거 결합','Find table rows|Link a passage|Combine facts'],
 cup:['robot','내 컵을 찾아줘','Find my cup','Embodied AI','참조 사진|물체 구별|컵 집기','Reference photos|Identify mug|Grasp'],
 autosaddler:['autosaddler','에이전트의 도구를 고치다','Better tools for agents','Harness Engineering','실패 분석|도구 수정|다른 문제로 검증','Inspect failure|Edit tools|Retest'],
 trace:['evidence','표의 빈칸을 채우려면?','The missing cell','Table Completion','빈칸 발견|본문에서 추출|값을 채워 집계','Find gaps|Extract facts|Fill and count'],
 sparta:['turbolynx','정답을 아는 질문 만들기','Questions with answers','QA Benchmarks','사실 통합|SQL 실행|문제와 답 생성','Merge facts|Run SQL|Build QA pairs'],
 lilac:['lightbox','글과 그림 사이의 단서','Across images and text','Multimodal RAG','관련 부분 찾기|세부 단서 대조|근거 연결','Locate sections|Inspect details|Link clues'],
 trial:['catalog','어떤 문서가 먼저일까?','Which document ranks first?','Re-ranking','토큰 분리|관계 반영|순위 조정','Split tokens|Score links|Re-rank'],
 safe:['stars','지식 그래프에서 길 찾기','A map for AI queries','Knowledge Graphs','스키마 추출|경로 대조|유효한 경로 선택','Map schema|Check paths|Select route'],
 cadenza:['cadenza','예산에 맞춘 AI 질의','AI queries on a budget','Semantic SQL','요청 해석|실행 계획 비교|모델 선택','Parse request|Compare plans|Select model'],
 mad:['parallel','이 신호는 이상할까?','Spot the anomaly','Anomaly Detection','신호 선택|파형 비교|탐지기 선택','Select signals|Plot patterns|Choose detector'],
 future0:['cadenza','말을 실행 계획으로','From words to a query plan','AI Databases','자연어 요청|연산자 조합|실행 계획','Read intent|Link operators|Build a plan'],
 future1:['turbolynx','캐시에 무엇을 남길까?','What stays in cache?','Cloud OLAP','요청 추적|교체 정책 적용|비용 비교','Trace requests|Evict blocks|Compare costs'],
 future2:['llm','TPU 위의 데이터 분석','Analytics on TPUs','TPU Acceleration','데이터 배열|연산 변환|병렬 처리','Arrange data|Map operators|Execute in parallel'],
 future3:['lightbox','얼마나 깊이 검색할까?','How deep should search go?','Cross-modal Search','텍스트 질의|이미지 순위|검색 깊이 평가','Text query|Rank images|Evaluate depth'],
 canopy:['evidence','검색한 근거를 얼마나 남길까?','How much evidence should we keep?','Evidence Compression','검색 결과 분해|필요한 맥락 보존|빠진 근거 다시 검색','Split retrieved items|Keep useful context|Retrieve missing evidence'],
 'act-with-intent':['grip','로봇은 동작의 목적도 배울 수 있을까?','Can a robot learn the purpose of a move?','Behavior Intent','시연과 지시 확인|동작의 목적 학습|목적에 따라 동작 선택','Observe the demonstration|Learn the purpose|Choose the action'],
 activesaddler:['autosaddler','에이전트는 다음에 무엇을 연습할까?','What should the agent practice next?','Adaptive Curriculum','실패 유형 찾기|연습 문제 고르기|새 문제로 검증','Group failures|Choose practice tasks|Test on new tasks'],
  "p82512040b": ["evidence","요약에서 빠진 단서는 어디서 찾을까?","What if the summary leaves out a clue?","Hierarchical Retrieval","요약과 원문 비교|빠진 단서 기록|단서에서 원문 탐색","Compare summary and source|Index omitted clues|Follow a clue to its source"]
};

function filmDrawing(id,lang,u){
 const tr=(a,b)=>lang?b:a, mix=(a,b,t)=>a+(b-a)*t, phase=Math.min(2,Math.floor(3*u));
 const cyan='#65f5ef', gold='#ffd375', white='#fff',coral='#ff848d',dark='#071424', faint='#a3b6c8';
 const clamp=t=>Math.min(1,Math.max(0,t)),rise=(a,b)=>{let t=clamp((u-a)/(b-a));return t*t*(3-2*t)};
 const group=(svg,alpha)=>`<g opacity="${clamp(alpha)}">${svg}</g>`;
 const path=(d,p=1,c=cyan,w=3)=>`<path d="${d}" pathLength="1" stroke="${c}" stroke-width="${w}" stroke-dasharray="1 1" stroke-dashoffset="${1-clamp(p)}" opacity="${p>0?1:0}"/>`;
 const line=(x,y,X,Y,p,c,w)=>path(`M${x} ${y}L${X} ${Y}`,p,c,w);
 const circle=(x,y,r,c,a=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${a}"/>`;
 const node=(x,y,r=7,c=cyan,a=1)=>group(circle(x,y,r*2,c,.15)+circle(x,y,r,c)+circle(x,y,r*.43,white),a);
 const label=(x,y,txt,c=white,s=18,a=1)=>`<text x="${x}" y="${y}" fill="${c}" opacity="${a}" font-size="${s}" text-anchor="middle" dominant-baseline="central" font-weight="700" stroke="#071323" stroke-width="6" paint-order="stroke">${txt}</text>`;
 const rect=(x,y,w,h,c=cyan,a=1,r=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" opacity="${a}"/>`;
 const panel=(x,y,w,h,c=cyan)=>rect(x,y,w,h,c,.7,10)+rect(x+1.3,y+1.3,w-2.6,h-2.6,dark,.98,9);
 const sign=(x,y,word,c=cyan,w=114)=>panel(x-w/2,y-22,w,44,c)+label(x,y,word,c,18);
 const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const focus=(x,y,w,h,p=1,c=cyan)=>group(many(4,i=>{
  const a=i%2===0?1:-1,b=i<2?1:-1;
  return path(`M${x-a*w/2} ${y-b*(h/2-25)}v${-25*b}h${a*25}`,1,c,4)
 }),p);
 const a=rise(.04,.29),b=rise(.35,.61),c=rise(.67,.92);
 let g=filmSystems(id,{path,line,node,label,rect,rise,mix,tr,phase,cyan,gold,white,u});
 if(id==='cup'){
  g=group(rect(280,33,90,84,white,1,7)+`<image href="./reference.webp" x="285" y="38" width="80" height="74" preserveAspectRatio="xMidYMid slice"/>`,1-b);
  g+=group(focus(228,209,78,78)+rect(209,182,49,56,'#ff174e',.35,10),a*(1-rise(.63,.71)));
 }else if(id==='hiq'){
  // Illustrative decision under equal losses, as in the interactive calculator.
  g=panel(42,50,456,225,faint)+label(270,86,tr('추가 검색이 필요할 확률','Probability another search is needed'),white,20);
  g+=rect(86,161,368,9,white,.2,4)+rect(86,161,184,9,faint,.8,4)+rect(270,161,184,9,cyan,.88,4);
  const x=86+368*(.23+.47*a);
  g+=line(270,133,270,199,1,gold,2.5)+label(270,220,'50%',gold,17)+node(x,165,11,white)+label(x,132,Math.round((x-86)/3.68)+'%',white,21);
  g+=label(149,203,tr('멈춤','Stop'),faint,19)+label(391,203,tr('더 검색','Search'),cyan,19)+label(270,248,tr('두 오판 비용이 같은 예','Example with equal error costs'),white,15,1-c);
  g+=focus(373,188,185,99,b)+group(sign(270,266,tr('질문을 나누자','Split the question'),gold,210),c);
 }else if(['safe','fif'].includes(id)){
  const fail=id==='fif',root=[56,179],via=[171,130],wrong=[323,55],match=[314,229],target=[475,163];
  const edges=[[root,via],[via,wrong],[via,match],[match,target],[via,[245,290]],[root,[126,258]],[wrong,[470,95]]];
  g=edges.map(([p,q])=>group(line(...p,...q,1,faint,2)+circle(...q,6,white),.44)).join('');
  g+=line(...root,...via,.12+.88*rise(0,.15))+line(...via,...wrong,rise(.14,.3),phase?coral:cyan);
  g+=node(...root,9)+node(...via,10)+node(...wrong,9,phase?coral:cyan,a);
  g+=label(76,143,fail?tr('질문','Query'):tr('작가','Writer'))+label(174,96,fail?tr('단서','Clue'):tr('작품','Book'),white,18,a);
  g+=group(path('M309 41l28 28M337 41l-28 28',1,coral,5)+label(407,55,fail?tr('막힘','Dead end'):tr('경로 오류','Invalid'),coral),rise(.3,.4));
  if(fail)g+=node(mix(323,171,b),mix(55,130,b),8,gold,rise(.33,.4)*(1-c));
  g+=line(...via,...match,rise(.56,.76),gold)+line(...match,...target,rise(.76,.92),gold)+node(...match,10,gold,rise(.65,.78))+node(...target,10,gold,c)+label(319,269,fail?tr('새 질문','New query'):tr('출판사','Publisher'),gold,19,c)+label(469,128,fail?tr('근거','Evidence'):tr('도시','City'),gold,19,c);
 }else if(id==='autosaddler'){
  g=panel(43,42,454,240,faint)+circle(70,67,5,coral)+circle(88,67,5,gold)+circle(106,67,5,cyan)+label(290,68,'Terminus 2  /  Terminal-Bench 2.0',white,17);
  g+=group(label(124,114,'run.log',coral,22)+many(4,i=>rect(74,146+i*25, [262,326,180,286][i],10,i===2?coral:white,i===2?.94:.55,3))+focus(210,201,304,38,a,coral),1-rise(.31,.4));
  g+=group(label(142,117,tr('지시문','Instructions'),white,20)+label(142,197,tr('도구 코드','Tool code'),white,20)+many(2,i=>rect(78,142+80*i,322,9,faint,.2,3)+rect(78,142+80*i,60+230*b,9,cyan,.93,3)+node(412,146+80*i,7,cyan,b)),rise(.31,.4)*(1-rise(.62,.7)));
  g+=group(label(270,110,tr('첫 시도 성공률','Pass@1'))+many(2,i=>label(115,157+63*i,i?tr('수정 후','After'):tr('수정 전','Before'),white,17)+rect(161,143+63*i,160+(i?40*c:0),30,i?cyan:faint,1,4)+label(418,157+63*i,i?'50%':'40%',i?cyan:white,26)),rise(.62,.7));
 }else if(['trace','helios','sparta','future1','future2'].includes(id)){
  const cache=id==='future1',tpu=id==='future2',sql=id==='sparta',trace=id==='trace';
  const txt=cache?'OLAP':tpu?'SQL':sql?'SQL':trace?tr('본문','Passage'):tr('관련 문단','Passage');
  g=panel(38,60,205,188,faint)+panel(316,60,186,188,faint);
  g+=label(141,91,cache?tr('캐시','Cache'):tpu?tr('입력','Input'):tr('표','Table'),white,21);
  g+=label(409,91,txt,white,21);
  g+=many(12,i=>rect(57+i%3*57,119+Math.floor(i/3)*28,51,21,(i===5||i===9)&&!tpu?gold:cyan,i===5&&!sql&&!tpu?.12:.24+(i%3)*.12,3));
  if(tpu)g+=many(20,i=>rect(342+i%5*28,116+Math.floor(i/5)*28,23,23,i%5===2?gold:cyan,.2+.72*rise(.18+i*.017,.36+i*.017),3));
  else if(cache)g+=many(4,i=>rect(341,119+28*i,136,20,i===1?gold:faint,.7,3));
  else g+=many(6,i=>rect(336,120+18*i, [124,154,112,145,102,66][i],8,i===2?gold:faint,i===2?.97:.64,2));
  g+=focus(141,157,184,48,a)+path('M190 157 Q282 95 367 160',b,gold,4);
  if(trace||cache)g+=rect(mix(357,171,b),mix(153,147,b),51,21,gold,.96*a,3)+node(196,157,6,gold,b);
  g+=path('M140 246 Q140 287 262 287M408 246 Q408 287 277 287',c,cyan);
  g+=group(sign(270,285,cache?tr('비용 비교','Compare cost'):tpu?tr('병렬 연산','Parallel ops'):sql?tr('질문과 정답','Question + answer'):trace?'COUNT(*)':tr('결합한 근거','Linked evidence'),cyan,212),c);
 }else if(id==='trial'){
  const q=['red','hot','air','balloon'];
  g=many(4,i=>sign(95+115*i,67,q[i],i===3?gold:cyan,103));
  g+=many(3,i=>path(`M${95+115*i} 90Q${236+i*55} ${232-i*40} 440 90`,rise(.04+i*.11,.26+i*.13),gold,2+i));
  g+=many(3,i=>{const y=178+49*mix(i,[1,2,0][i],c);return panel(87,y-20,370,40,i===2?gold:faint)+label(144,y,'Doc '+(i+1))+rect(202,y-5,60+36*(2-i)+b*[25,26,152][i],10,i===2?gold:cyan,.97,3)});
 }else if(id==='mad'){
  g=many(3,i=>{
   const y=76+i*92, pts=many(82,j=>`${j?'L':'M'}${58+j*4.04} ${y+Math.sin(j*.4+i)*(7+4*i)+(j===56&&i===1?-32:0)}`);
   return panel(41,y-39,458,78,faint)+path(pts,.12+.88*rise(i*.095,.31+i*.12),i===1?gold:cyan,3)+group(sign(445,y,['A','B','C'][i],i===1?gold:cyan,62),c)
  })+focus(284,165,54,74,b,gold);
 }else if(id==='lilac'||id==='future3'){
  const search=id==='future3';
  g=sign(110,77,search?tr('빨간 열기구','Red balloon'):tr('관련 문서','Document'),white,170);
  g+=many(3,i=>{const y=150+58*i;return line(111,101,111,y,rise(.04+i*.075,.18+i*.08),faint,2)+group(sign(111,y,search?`Top ${i+1}`:[tr('글','Text'),tr('표','Table'),tr('사진','Image')][i],i===2?gold:cyan,135),rise(.04+i*.075,.18+i*.08))});
  g+=path('M179 266Q220 267 243 210',b,gold)+focus(332,171,175+42*(1-b),194+38*(1-b),a,gold)+node(332,171,8,gold,c)+group(sign(344,288,search?tr('검색 깊이 3','Depth 3'):tr('연결된 단서','Linked clues'),gold,164),c);
 }else if(id==='future0'||id==='cadenza'){
  const demo=id==='cadenza';
  g=sign(126,58,tr('같은 로고 찾기','Match the logo'),white,200)+line(126,80,126,135,a)+line(126,80,126,218,a,faint);
  g+=group(sign(126,148,tr('로고 검출','Logo detector'),cyan,177)+sign(126,233,tr('사진 설명','Image caption'),b?gold:white,177),a);
  g+=path('M215 148Q258 148 291 177',b,cyan)+path('M215 233Q261 233 291 177',b,gold,3);
  g+=focus(358,175,134,124,b,demo?gold:cyan)+group(sign(354,280,demo?tr('저비용 계획','Lower cost'):tr('실행 계획','Query plan'),demo?gold:cyan,165),c);
 }else if(id==='p82512040b'){
  // An example manual omits a weight limit from its section summary.
  g=sign(157,56,tr('요약 · 선반 설치','Summary · Shelf setup'),white,264);
  g+=line(157,78,81,234,a,faint,2)+line(157,78,231,234,a,faint,2);
  g+=group(sign(81,256,tr('조립도','Diagram'),faint,125)+sign(231,256,tr('하중 20 kg','Load 20 kg'),cyan,145),a);
  g+=group(sign(406,156,tr('누락 · 20 kg','Omitted · 20 kg'),gold,189),b);
  g+=line(312,156,194,156,b,gold,2)+node(194,156,7,gold,b);
  g+=group(sign(406,56,tr('최대 하중은?','Max load?'),white,189),c);
  g+=line(406,78,406,134,c,gold)+line(194,156,231,234,c,gold,4);
  g+=focus(231,256,156,56,c,gold);
 }else if(!g){
  g=many(3,i=>group(node(103+163*i,162,17,i===2?gold:cyan)+label(103+163*i,215,`0${i+1}`),rise(i*.32,i*.32+.16)))+line(103,162,266,162,rise(.12,.4))+line(266,162,429,162,rise(.47,.75));
 }
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 ${id==='cup'?270:330}" aria-hidden="true">${g}</svg>`;
}

function createFilm(escape,paperLinkLabel){
 'use strict';
 const el=id=>document.getElementById(id);
 const root=el('screen'),rail=el('reel'),scrub=el('elapsed'),play=el('filmPlay'),speed=el('seconds'),shot=el('backdrop'),video=el('cupShot'),art=el('filmArt'),frames=el('frames'),catalog=el('filmCatalog'),find=el('findFilm'),resources=el('resources');
 let tour=null;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),plan=Object.keys(storyboards);
 let list=[],index=0,lang=0,u=0,phase=-1,paused=reduced.matches,intersecting=!('IntersectionObserver' in window),expanded=false,raf=0,prev=0,painted=0,dragging=false,chosen=10;
 const tr=(a,b)=>lang?b:a,t=v=>v[lang],num=n=>String(n).padStart(2,'0'),current=()=>list[index],one=()=>list.length===1;
 const label=(b,txt)=>{b.setAttribute('aria-label',txt);b.title=txt};
 const bg=p=>filmPhotos[p.board[0]];
 const cues=p=>p.board[4+lang].split('|');
 function reelFocus(){
  if(tour||!rail.children.length)return;
  let j=one()?phase:index;
  [...rail.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===j));
  let item=rail.children[j];
  if(!item||expanded)return;
  const box=rail.getBoundingClientRect(),part=item.getBoundingClientRect();
  if(part.left<box.left-1||part.right>box.right+1)
   rail.scrollTo({left:rail.scrollLeft+(part.left-box.left)-(box.width-part.width)/2,behavior:reduced.matches?'instant':'smooth'});
 }
 function showPhase(next){
  phase=next;
  [...frames.children].forEach((b,i)=>{
   b.setAttribute('aria-pressed',i===phase);
   b.classList.toggle('seen',i<phase)
  });
  if(one())reelFocus();
 }
 function draw(){
  if(!list.length)return;
  const p=current(),k=Math.min(2,Math.floor(u*3));
  if(phase!==k)showPhase(k);
  scrub.value=Math.round(u*1000);
  scrub.style.setProperty('--at',`${100*u}%`);
  scrub.setAttribute('aria-valuetext',`${(chosen*u).toFixed(1)} / ${chosen} ${tr('초','s')}`);
  frames.style.setProperty('--fill',`${100*(u*3-phase)}%`);
  art.innerHTML=filmDrawing(p.id,lang,u);
  if(p.id==='cup'&&video.readyState>=1&&Number.isFinite(video.duration)&&!video.seeking){
   const due=Math.max(0,Math.min(video.duration-.04,(u-.53)*video.duration/.42));
   if(Math.abs(due-video.currentTime)>.033)video.currentTime=due;
  }
 }
 function updateControls(){
  const word=paused?tr('슬라이드 재생','Play slides'):tr('슬라이드 일시정지','Pause slides');
  label(play,word);
  play.firstChild.firstChild.setAttribute('href',paused?'#i-play':'#i-pause');
  label(el('theatre'),expanded?tr('큰 화면 닫기','Exit presentation'):tr('큰 화면으로 보기','Presentation mode'));
  el('theatre').setAttribute('aria-pressed',expanded);
  el('theatre').querySelector('path').setAttribute('d',expanded?'M9 3v6H3m18 0h-6V3m0 18v-6h6M3 15h6v6':'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6');
 }
 function sync(){
  cancelAnimationFrame(raf);prev=0;
  updateControls();
  if(!paused&&list.length&&(expanded||intersecting)&&!document.hidden&&!el('detail').open&&catalog.hidden&&!dragging)raf=requestAnimationFrame(tick);
 }
 function tick(time){
  if(prev)u+=Math.max(0,time-prev)/(chosen*1000);
  prev=time;
  if(u>=1){select(index+1,0);return}
  if(time-painted>=32){draw();painted=time}
  raf=requestAnimationFrame(tick);
 }
 function pause(){paused=true;sync()}
 function toggle(){paused=!paused;if(!paused&&u>=1)u=0;sync()}
 function jump(i){u=paused?[.303,.626,.966][i]:(i+.01)/3;draw();sync()}
 function select(i,pos=paused?.5:0){
  index=(i+list.length)%list.length;u=pos;phase=-1;
  const p=current(),board=p.board,robot=p.id==='cup',film=el('film');
  film.dataset.study=p.id;
  el('cinemaHead').querySelector('strong').textContent=t(directions.find(d=>d.id===(p.tourArea||el('area').value)).title);
  el('cinemaHead').querySelector('span').textContent='#'+board[3];
  if(shot.dataset.photo!==board[0]){shot.src=bg(p);shot.dataset.photo=board[0]}
  video.hidden=!robot;
  if(robot&&!video.hasAttribute('src')){
   video.poster=robotMedia.poster;video.preload='auto';
   video.src=video.canPlayType('video/mp4; codecs="avc1.64001f"')?robotMedia.mp4:robotMedia.webm;
  }
  if(robot&&video.readyState>=1&&u===0)video.currentTime=0;
  el('credit').innerHTML=`<span>${escape(p.citation)}</span><b>${escape(p.name||tr('채택 논문','Accepted paper'))}</b>`;
  el('filmTitle').textContent=board[lang+1];
  el('synopsis').textContent=t(p.explanation)+( /[.!?。]$/.test(t(p.explanation))?'':'.');
  const link=(url,msg)=>`<a href="${escape(url)}" target="_blank" rel="noopener noreferrer">${msg}</a>`;
  const paperLink=p.url?link(p.url,paperLinkLabel(p)):'';
  const researchLinks=p.forthcoming?paperLink:
    `<button type="button" data-paper="${escape(p.id)}">${tr('연구 설명','Study details')}</button>`+
    (p.video?link(p.video,tr('데모 영상','Watch demo')):robot?link(p.project,tr('실제 로봇 영상','Robot videos')):p.code?link(p.code,tr('코드','Code')):paperLink);
  resources.innerHTML=researchLinks+(projectIdeas[p.id]
    ?`<button type="button" data-project="${escape(p.id)}">${tr('학부 프로젝트','Student project')}</button>`:'');
  el('filmCount').innerHTML=`<b>${num(index+1)}</b> / ${num(list.length)}`;
  frames.innerHTML=cues(p).map((step,j)=>`<button type="button" data-phase="${j}"><i>${num(j+1)}</i><span>${escape(step)}</span></button>`).join('');
  el('illustration').hidden=!robot;
  el('illustration').textContent=robot?tr('연구 원리를 보여 주는 3D 시뮬레이션입니다.','The animation is a 3D simulation of the method.'):'';
  if(!reduced.matches&&film.animate&&!paused){
   el('filmShot').animate([{opacity:.52},{opacity:1}],{duration:460,easing:'ease-out'});
   film.querySelector('.film-copy').animate([{opacity:.12,transform:'translateY(9px)'},{opacity:1,transform:'translateY(0)'}],{duration:420,easing:'ease-out'});
  }
  draw();reelFocus();sync();
 }
 function buildRail(){
  rail.replaceChildren();
  const words=one()?cues(current()):list.map(p=>p.board[3]);
  for(const [j,word] of words.entries()){
   const p=one()?current():list[j];
   let button=document.createElement('button');
   button.type='button';button.dataset.index=j;
   const img=new Image();img.src=p.id==='cup'&&one()?[filmPhotos.reference,robotMedia.poster,filmPhotos.grip][j]:bg(p);img.alt='';img.loading='lazy';
   button.append(img);
   button.insertAdjacentHTML('beforeend',`<small>${one()?num(j+1):escape(p.citation)}</small><span>${one()?'':'<i>#</i>'}${escape(word)}</span>`);
   button.title=one()?word:p.board[lang+1];rail.append(button);
  }
  el('reelTitle').textContent=one()?tr('장면 선택','Jump to a scene'):tr('주목할 키워드','Hot keywords');
  rail.scrollLeft=0;measure();
 }
 function measure(){
  const max=rail.scrollWidth-rail.clientWidth;
  el('prevReel').parentElement.hidden=max<3;
  el('prevReel').disabled=rail.scrollLeft<2;
  el('nextReel').disabled=rail.scrollLeft>=max-2;
 }
 function filter(){
  if(catalog.hidden)return;
  const query=el('search').value.toLowerCase().trim().split(/\s+/).filter(Boolean),year=el('year').value;
  const results=el('entries');results.replaceChildren();results.scrollTop=0;
  list.forEach((p,i)=>{
   const haystack=[p.title,p.authors,p.explanation,p.summary,p.question,p.name,p.citation,p.board,p.topic,topicKo[p.id],p.area].flat(3).join(' ').toLowerCase();
   if((year!=='All'&&p.year!==Number(year))||!query.every(word=>haystack.includes(word)))return;
   const button=document.createElement('button');button.type='button';button.dataset.index=i;
   const img=new Image();img.src=bg(p);img.alt='';button.append(img);
   button.insertAdjacentHTML('beforeend',`<span><small>${escape(p.citation)} · ${escape(p.name||p.board[3])}</small><strong>${escape(p.board[1+lang])}</strong></span>`);
   button.title=p.title;results.append(button);
  });
  const n=results.children.length;
  el('contextCount').textContent=n?tr(`연구 ${n}편`,`${n} ${n===1?'study':'studies'}`):tr('이 분야에서 일치하는 연구를 찾지 못했습니다.','No matching studies in this area.');
  if(!n){
   const btn=document.createElement('button');btn.type='button';btn.className='text-action';btn.textContent=tr('검색 초기화','Clear search');
   btn.onclick=()=>{el('search').value='';el('year').value='All';filter();el('search').focus()};results.append(btn);
  }
 }
 function showCatalog(on){
  catalog.hidden=!on;find.setAttribute('aria-expanded',on);
  if(on){filter();el('search').focus({preventScroll:true})}
  sync();
 }
 function startTour(origin,automatic=false){
  if(tour||expanded)return;
  showCatalog(false);
  tour={list,index,u,chosen,paused,origin};
  list=directions.map(d=>{
   const id=d.id==='llm'?'hiq':d.id;
   const p=papers.find(p=>p.id===id);
   return {...p,board:storyboards[id],tourArea:d.id,citation:p.venue+' '+p.year+(p.demo?' Demo':''),explanation:descriptions[id]};
  });
  index=0;paused=automatic&&reduced.matches;chosen=10;speed.value=10;
  el('filmNext').hidden=el('filmBack').hidden=false;
  expand(true);select(0,paused?.56:0);
 }
 function endTour(){
  const checkpoint=tour;tour=null;
  list=checkpoint.list;index=checkpoint.index;chosen=checkpoint.chosen;paused=checkpoint.paused;
  speed.value=chosen;
  el('filmNext').hidden=el('filmBack').hidden=one();
  select(index,checkpoint.u);
  if(checkpoint.origin)checkpoint.origin.focus({preventScroll:true});
  try{const url=new URL(location.href);url.searchParams.delete('tour');history.replaceState(null,'',url)}catch{}
 }
 function expand(on){
  expanded=on;
  root.classList.toggle('cinema',on);el('cinemaHead').hidden=!on;
  document.documentElement.classList.toggle('show-film',on);
  for(const el of document.querySelectorAll('body>header,body>footer,body>.skip,main>section:not(#papers),#papers>:not(#screen)'))el.inert=on;
  el('theatre').focus({preventScroll:true});sync();
  if(!on&&tour){endTour();return}
  if(!on){root.scrollIntoView({block:'center',behavior:'instant'});reelFocus()}
 }
 const clickSlide=e=>e.target.closest('button[data-index]');
 rail.onclick=e=>{const b=clickSlide(e);if(b){const j=+b.dataset.index;if(one())jump(j);else select(j);
  if(root.getBoundingClientRect().top<0)root.scrollIntoView({block:'center',behavior:'instant'})}};
 frames.onclick=e=>{const b=e.target.closest('button[data-phase]');if(b)jump(+b.dataset.phase)};
 el('entries').onclick=e=>{const b=clickSlide(e);if(b){showCatalog(false);select(+b.dataset.index);root.focus({preventScroll:true});root.scrollIntoView({block:'center',behavior:'instant'})}};
 find.onclick=()=>showCatalog(catalog.hidden);
 catalog.onkeydown=e=>{if(e.key==='Escape'){showCatalog(false);find.focus()}};
 play.onclick=toggle;
 el('filmBack').onclick=()=>select(index-1);el('filmNext').onclick=()=>select(index+1);
 el('theatre').onclick=()=>expand(!expanded);
 el('exitCinema').onclick=()=>expand(false);
 for(const button of document.querySelectorAll('.startTour'))button.onclick=()=>startTour(button);
 document.addEventListener('click',e=>{if(expanded&&e.target.closest('#ask'))expand(false)},true);
 resources.onfocusin=()=>{if(resources.matches(':focus-within')&&document.activeElement.matches(':focus-visible'))pause()};
 resources.addEventListener('click',e=>{if(e.target.closest('a,button'))pause()});
 speed.onchange=()=>{chosen=+speed.value;draw();sync()};
 scrub.oninput=()=>{u=+scrub.value/1000;draw()};
 scrub.onpointerdown=()=>{dragging=true;sync()};
 const release=()=>{if(dragging){dragging=false;sync()}};
 window.addEventListener('pointerup',release);window.addEventListener('pointercancel',release);
 root.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&expanded){e.preventDefault();expand(false);return}
  if(e.target.matches('select,input')||e.ctrlKey||e.metaKey||e.altKey)return;
  if(['ArrowLeft','ArrowRight'].includes(e.key)){
   e.preventDefault();const n=e.key==='ArrowLeft'?-1:1;
   if(one())jump((phase+n+3)%3);else select(index+n);
   if(!root.contains(document.activeElement))play.focus({preventScroll:true})
  }else if(e.code==='Space'&&e.target===root){e.preventDefault();toggle()}
 });
 let touch;
 el('film').addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true});
 el('film').addEventListener('touchend',e=>{
  if(!touch||!e.changedTouches.length)return;
  const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;
  if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*2){
   const n=dx>0?-1:1;if(one())jump((phase+n+3)%3);else select(index+n);
  }touch=null;
 },{passive:true});
 for(const [id,sign] of [['prevReel',-1],['nextReel',1]])el(id).onclick=()=>rail.scrollBy({left:sign*rail.clientWidth*.81,behavior:reduced.matches?'instant':'smooth'});
 rail.addEventListener('scroll',measure,{passive:true});
 video.onloadeddata=()=>{if(current()?.id==='cup')draw()};
 document.addEventListener('visibilitychange',sync);
 new MutationObserver(sync).observe(el('detail'),{attributes:true,attributeFilter:['open']});
 if('IntersectionObserver' in window)new IntersectionObserver(([e])=>{intersecting=e.isIntersecting&&e.intersectionRatio>=.3;sync()},{threshold:[0,.3]}).observe(root);
 if('ResizeObserver' in window)new ResizeObserver(measure).observe(rail);
 reduced.addEventListener?.('change',()=>{if(reduced.matches)pause()});
 function render(studies,language,reset){
  lang=language;
  const previousId=current()?.id;
  list=studies.map(p=>{
   const base=storyboards[p.id]||[p.areaId==='cup'?'robot':p.areaId,p.title,p.title,p.citation,'연구 질문|접근법|연구 내용','Question|Approach|Research'];
   return {...p,board:base};
  });
  const rank=id=>plan.includes(id)?plan.indexOf(id):plan.length;
  if(studies[0].id==='turbolynx')list.sort((a,b)=>rank(a.id)-rank(b.id));
  const stay=!reset&&previousId&&list.some(p=>p.id===previousId);
  if(reset)showCatalog(false);
  speed.innerHTML=[6,10,15].map(n=>`<option value="${n}">${n}${tr('초','s')}</option>`).join('');speed.value=chosen;
  for(const [id,ko,en] of [
   ['exitCinema','큰 화면 닫기','Exit full view'],['filmBack','이전 연구','Previous study'],['filmNext','다음 연구','Next study'],['seconds','한 편의 재생 시간','Time per study'],
   ['elapsed','장면 탐색','Seek within study'],['prevReel','앞 키워드','Earlier keywords'],['nextReel','뒤 키워드','More keywords'],['frames','장면 선택','Select a scene']
  ])label(el(id),tr(ko,en));
  el('filmNext').hidden=el('filmBack').hidden=one();
  el('search').placeholder=tr('제목, 키워드, 저자로 검색','Search by title, keyword or author');
  el('search').setAttribute('aria-label',el('search').placeholder);
  index=stay?list.findIndex(p=>p.id===previousId):0;
  buildRail();select(index,stay?u:paused?.56:0);filter()
 }
 return {render,filter,startTour};
}
