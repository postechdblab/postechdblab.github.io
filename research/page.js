(function(){
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const tr=(a,b)=>lang?b:a, t=a=>a[lang];
let lang=navigator.language?.toLowerCase().startsWith('ko')?0:1,active='',copyTimer=0;
let pref=new URL(location.href).searchParams.get('lang');
try{pref=pref||localStorage.getItem('researchLanguage')}catch{}
if(['ko','en'].includes(pref))lang=Number(pref==='en');
const requestedArea=new URL(location.href).searchParams.get('area');
let selectedArea=directions.find(d=>slugs[d.id]===requestedArea)?.id||directions[0].id;
const player=createWalkthrough(selectedArea,selectArea);
const inquiries={turbolynx:'Systems',llm:'LLM inference',cup:'Robotics',fif:'AI agents',autosaddler:'Harness engineering',cadenza:'AI databases',fastest:'Theory'};
const icon=name=>`<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;
const protect=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const byId=Object.fromEntries(papers.map(p=>[p.id,p]));
const acceptedById=Object.fromEntries(acceptedPapers.map(p=>[p.id,p]));
byId.turbolynx.video=byId['turbolynx-demo'].video;
byId.fastest.question=['삼각형을 다 찾지 않고 개수를 추정하려면?','Can we estimate the number of triangles without finding them all?'];
byId.turbolynx.question=['친구의 친구를 찾고, 관심사별로 집계하려면?','Can one engine find friends of friends and group them by interest?'];
byId.cup.question=['비슷한 컵이 여럿일 때 로봇은 어떻게 내 컵을 알아볼까?','How can a robot pick my cup out of a row of similar mugs?'];
const notes={
 turbolynx:['논문 표 4에서 LDBC SNB Interactive SF100의 공통 완료 질의 실행 시간은 기하평균으로 Neo4j가 880ms, TurboLynx가 84ms였습니다. 이 조건에서 10.47배 빨랐습니다.','In Table 4, TurboLynx was 10.47× faster than Neo4j on LDBC SNB Interactive SF100. Geometric mean time for queries both engines completed was 84 ms versus 880 ms.'],
 cup:['사진 몇 장만 바꿔도 다른 사람의 물건을 찾을 수 있을까요? 프로젝트 페이지에서 실제 로봇이 여러 사람의 물건을 구별하는 영상을 볼 수 있습니다.','Can a change of photos change whose object the robot picks up? The project videos show a physical robot distinguishing objects belonging to different people.'],
 fastest:['정리 6.2에서 층화 표본 추출을 쓰는 알고리즘 5의 불편성과 일치성을 증명했습니다. 추정값의 기댓값은 실제 개수와 같고, 표본이 늘면 추정값은 실제 개수로 수렴합니다. 최악의 시간 복잡도 상한은 O(AGM(q))입니다.','Theorem 6.2 proves that the stratified estimator in Algorithm 5 is unbiased and consistent. Its expected estimate equals the true count, and its estimates converge as the sample grows. Worst-case time is O(AGM(q)).'],
 fif:['어디서 잘못된 단서를 골랐는지 기록해 뒀다가 다음 검색에 활용합니다. 프로젝트 페이지에서 에이전트가 검색 경로를 바꾸는 과정을 확인할 수 있습니다.','The project shows an agent revising a search path using what it learned from a previous attempt.'],
 hiq:['논문 3.2절과 부록 B에서는 질문을 더 나눌 수 있을 때, 오판에 따르는 두 비용을 비교해 추가 검색의 임계값을 구합니다.','Section 3.2 and Appendix B derive the threshold for splitting a question when a further split is possible.']
};
const link=(url,label,cls='text-action')=>`<a class="${cls}" target="_blank" rel="noopener noreferrer" href="${protect(url)}">${protect(label)}</a>`;
const action=(id,label)=>`<button class="text-action" data-paper="${id}">${protect(label)}</button>`;
const venue=p=>`${p.venue} ${p.year}${p.demo?' Demo':''}`;
const plus=`<span class="plus">${icon('plus')}</span>`;
function researchFindings(){
 const {id,title}=directions.find(d=>d.id===selectedArea);
 const data={
 turbolynx:['turbolynx',tr('시스템','Systems'),'10.47×',tr('그래프 탐색과 집계를 한 엔진에서','Graph traversal and aggregation in one engine'),
 tr('LDBC SNB Interactive SF100에서 두 엔진이 모두 완료한 질의의 실행 시간은 기하평균으로 Neo4j 880ms, TurboLynx 84ms였습니다.','On LDBC SNB Interactive SF100, the geometric mean execution time across queries completed by both engines was 84 ms for TurboLynx and 880 ms for Neo4j.')],
 llm:['hiq',tr('다단계 추론','Multi-step reasoning'),'',tr('어느 시점에 답하고, 언제 더 검색해야 할까?','When should an agent stop searching?'),tr('Hi-Q는 근거가 부족한 상태로 답했을 때의 손실과 불필요한 검색 비용을 비교합니다. 두 비용이 달라지면 질문을 나누는 기준도 달라집니다.','Hi-Q weighs the cost of answering with too little evidence against the cost of another search. That trade-off determines when to split a question.')],
 cup:['cup',tr('체화 AI','Embodied AI'),'',tr('사용자가 바뀌면 참조 사진도 바꾼다','A new owner, a new set of photos'),tr('로봇은 사진을 바탕으로 영상 안에서 목표 물체만 강조합니다. 사용자가 바뀌어도 모델을 다시 학습할 필요가 없습니다. 실제 로봇이 여러 사람의 물건을 구별하는 모습을 영상으로 확인하세요.','The robot uses reference photos to highlight the target in its camera feed. The same policy can pick out a different person’s belongings without retraining. See the physical robot in action in the project videos.')],
 fif:['fif',tr('AI 에이전트','AI agents'),'',tr('실패한 검색이 다음 단서가 된다','A failed search guides the next step'),tr('답으로 이어지지 않은 경로를 기억하면 같은 곳을 반복해서 탐색하는 일을 줄일 수 있습니다. 에이전트는 앞서 찾은 단서 중 가능성이 높은 지점으로 돌아가 질문을 바꿉니다.','An agent records where a search stalled, returns to a promising earlier clue and reformulates the question. Its history helps it avoid repeating the same unsuccessful route.')],
 autosaddler:['autosaddler','AI','40% → 50%',tr('실패 기록으로 에이전트의 도구 개선','Improving the tools an agent uses'),tr('AutoSaddler가 실행 기록을 바탕으로 지시문과 도구를 수정하자 Terminal-Bench 2.0에서 Terminus 2의 첫 시도 성공률이 10%p 올랐습니다.','AutoSaddler revised instructions and tools using execution traces. On Terminal-Bench 2.0, first-attempt success for Terminus 2 rose by 10 percentage points.')],
 cadenza:['cadenza',tr('AI 데이터베이스','AI databases'),'',tr('비용 한도에 따라 달라지는 실행 계획','A query plan that adapts to the budget'),tr('CADENZA는 같은 질의도 여러 방식으로 처리할 수 있게 실행 계획을 만듭니다. 상품 설명과 사진을 매칭하는 예에서는 비용과 품질을 함께 고려하면 로고를 검출하고 예산이 더 작으면 사진 설명문을 활용합니다.','CADENZA generates several plans for the same request. In the product example, the balanced plan detects logos. A tighter budget favors matching descriptions to image captions.')],
 fastest:['fastest',tr('이론','Theory'),'O(AGM(q))',tr('그래프 패턴 추정의 최악 실행 시간 상한','A worst-case bound for counting graph patterns'),tr('FaSTest의 층화 추정량은 기댓값이 실제 개수와 같으며 표본을 늘리면 실제 개수로 수렴합니다. 정리 6.2에서는 조인 결과의 크기 상한으로 실행 시간도 제한합니다.','The stratified estimator in FaSTest is unbiased and consistent. Theorem 6.2 bounds its running time using the AGM bound on join output size.')]
 };
 const [study,field,metric,heading,result]=data[id],p=byId[study];
 const extras=id==='llm'?`<a class="text-action" href="#explore">${tr('검색 비용 실험','Try the cost model')}</a>`:id==='cup'?link(p.project,tr('실제 로봇 영상','Robot videos')):p.video?link(p.video,tr('시연 영상','Watch demo')):p.code?link(p.code,tr('연구 코드','View code')):'';
 $('#findings').innerHTML=`<article class="topic-info"><h2 id="selected-area">${protect(t(title))}</h2><p>${protect(t(researchPrograms[id][0]))}</p>
 <a class="text-action" href="#join">${tr('이 분야 학부 연구참여 문의','Explore undergraduate research in this area')}</a></article>
 <article class="spotlight a-${p.area[0]}"><div class="measure-label"><b>${field}</b><span>${venue(p)}</span></div>${metric?`<div class="measure">${metric}</div>`:''}<h3>${heading}</h3><p>${result}</p><div class="spot-actions">${action(study,tr('연구 설명 보기','Study details'))}${extras}</div></article>`;
 $('#explore').hidden=!['fif','llm','autosaddler'].includes(id);
}
function paperLinkLabel(paper){
 if(paper.urlKind==='publication-list')return tr('논문 서지정보','Publication record');
 if(paper.urlKind==='preprint')return tr('공개 프리프린트','Public preprint');
 return tr('논문 보기','View paper');
}
function renderRecentAcceptance(){
 const paper=acceptedPapers.find(entry=>entry.featured);
 const section=$('#recent-acceptance');
 section.hidden=!paper;
 if(!paper)return;
 section.innerHTML=`<div class="recent-acceptance-meta">${tr('최근 채택','Recent acceptance')} · ${protect(venue(paper))}</div>
 <h2 id="recent-acceptance-title">${protect(paper.title)}</h2>
 ${paper.authors?`<p class="recent-authors">${protect(paper.authors)}</p>`:''}
 <p>${protect(t(paper.description))}</p>
 <div class="spot-actions">${paper.url?link(paper.url,paperLinkLabel(paper)):''}
 ${projectIdeas[paper.id]?`<button type="button" class="text-action" data-project="${protect(paper.id)}">${tr('학부 프로젝트','Student project')}</button>`:''}</div>`;
}
function acceptedFor(id){
 return acceptedPapers.filter(p=>p.areas.includes(id));
}
const screening=createFilm(protect,paperLinkLabel);
function archive(){screening.filter()}
function renderArea(reset){
 const id=selectedArea;
 researchFindings();
 const year=reset?'All':($('#year').value||'All');
 const years=researchPrograms[id][1].map(pid=>byId[pid].year);
 const upcoming=acceptedFor(id);
 years.push(...upcoming.map(p=>p.year));
 const options=[...new Set(years)].sort((a,b)=>b-a);
 $('#year').innerHTML=`<option value="All">${tr('전체 연도','All years')}</option>`+options.map(y=>`<option>${y}</option>`).join('');
 $('#year').value=year;
 $('.yearpick').hidden=options.length<2;
 if(reset)$('#search').value='';
 $('#area').innerHTML=directions.map(d=>`<option value="${d.id}">${protect(t(d.title))}</option>`).join('');
 $('#area').value=id;
 $('#search').placeholder=tr('이 분야 논문 검색','Search this area');
 $('#search').setAttribute('aria-label',$('#search').placeholder);
 const n=researchPrograms[id][1].length+upcoming.length;
 $('#jumpToWork').textContent=tr(`연구 슬라이드 ${n}편`,n===1?'Watch the study':`Watch ${n} studies`);
 if(reset){
  $('#topic').value=inquiries[id];
  mail();
 }
 const studies=researchPrograms[id][1].map(pid=>({...byId[pid],citation:venue(byId[pid]),explanation:descriptions[pid]}));
 for(const p of upcoming){
  studies.push({...p,citation:venue(p),explanation:p.description,forthcoming:true,areaId:id});
 }
 screening.render(studies,lang,reset);
}
function selectArea(id){
 selectedArea=id;
 try{
  const url=new URL(location.href);
  url.searchParams.set('area',slugs[id]);
  url.hash=document.activeElement?.id==='area'?'papers':'';
  history.replaceState(null,'',url)
 }catch{}
 renderArea(true);updateSection();
}

function placements(){
 const people=[
 ['JH','jhha.jpeg','https://githajae.github.io/',tr('하재현','Jaehyun Ha'),[
 ['Google',tr('방문 학생 연구원','Visiting Student Researcher'),tr('2026년 6–9월','Jun–Sep 2026'),tr('서니베일의 Systems Research Group에서 TPU로 데이터 분석 질의를 실행하는 방법을 연구했습니다.','At the Systems Research Group in Sunnyvale, Jaehyun studied how to run analytical database queries on TPUs.'),link('https://arxiv.org/abs/2610.22673',tr('TPU 질의 처리 논문','TPU query processing paper'))],
 [tr('일리노이대학교 어배너샴페인','University of Illinois Urbana-Champaign'),tr('방문 연구원','Visiting Scholar'),tr('2025년 6–9월','Jun–Sep 2025'),tr('자연어로 표현한 질의를 실행할 때 의미 기반 연산자의 비용과 품질을 함께 최적화하는 방법을 연구했습니다.','He investigated how to optimize both cost and quality for semantic operators in natural language queries.'),link('https://arxiv.org/abs/2606.29151',tr('CADENZA 논문','CADENZA paper'))]]],
 ['SP','shpark.jpeg','https://pshlego.github.io/',tr('박성호','Sungho Park'),[
 ['Microsoft',tr('연구 인턴','Research Intern'),tr('2026년 3–9월','Mar–Sep 2026'),tr('베이징의 Data, Knowledge, and Intelligence 그룹에서 에이전트의 실행 기록을 분석해 지시문과 도구를 자동으로 개선했습니다.','With the Data, Knowledge, and Intelligence group in Beijing, Sungho used agent traces to automate revisions to instructions and tools.'),action('autosaddler',tr('하네스 엔지니어링 연구','Agent harness engineering'))]]],
 ['JY','jhyun.png','https://joohyung00.github.io/',tr('윤주형','Joohyung Yun'),[
 [tr('뉴욕대학교','New York University'),tr('방문 연구원','Visiting Researcher'),tr('2026년 4–8월','Apr–Aug 2026'),tr('IITP Global AI Frontier Lab의 지원으로 NYU를 방문해 글·표·이미지에 흩어진 근거를 여러 단계에 걸쳐 찾는 에이전트 연구를 발표했습니다.','With support from the IITP Global AI Frontier Lab, Joohyung gave a seminar at NYU on agents that follow clues across text, tables and images.'),link('https://joohyung00.github.io/talks/nyu-2026-05/',tr('NYU 세미나','NYU seminar'))]]],
 ['HK','hkkang.jpg','https://hyukkyukang.github.io/',tr('강혁규','Hyukkyu Kang'),[
 [tr('뉴욕대학교','New York University'),tr('방문 학자','Visiting Scholar'),tr('2025년 1–3월','Jan–Mar 2025'),tr('Global AI Frontier Lab에서 조경현 교수와 함께 검색 증강 언어 모델의 추론 능력과 지식의 영향을 구분하는 문제를 연구했습니다.','At the Global AI Frontier Lab, Hyukkyu worked with Prof. Kyunghyun Cho to distinguish reasoning ability from knowledge in retrieval-augmented language models.'),link('https://hyukkyukang.github.io/',tr('연구 이력','Research profile'))]]]
 ];
 $('#placements').innerHTML=people.map(([initials,img,url,name,visits])=>`<article class="visitor"><a class="person" href="${url}" target="_blank" rel="noopener noreferrer"><span class="avatar" aria-hidden="true">${initials}<img loading="lazy" alt="" src="https://dslab.postech.ac.kr/images/teampic/${img}" onerror="this.remove()"></span><strong>${name}</strong></a><div>${visits.map(([host,role,time,description,work])=>`<div class="visit"><div><h3>${host}</h3><p>${role}</p><small>${time}</small></div><div><p>${description}</p>${work}</div></div>`).join('')}</div></article>`).join('');
}

const modal=$('#detail');
function details(id) {
  active=id;
  const p=byId[id],area=p?.area[0];
  if(!p)return;
  const links=[link(p.url,tr('논문 원문','Read paper'),'button black')];
  if(p.project)links.push(link(p.project,p.id==='cup'?tr('로봇 영상','Robot videos'):tr('프로젝트','Project'),'button white'));
  if(p.code)links.push(link(p.code,tr('코드','Code'),'button white'));
  if(p.video)links.push(link(p.video,tr('시연 영상','Watch demo'),'button white'));
  $('#paper-detail').innerHTML=`<div class="a-${area}">
   <div class="meta">${venue(p)} <span>· &nbsp;${tr(topicKo[p.id],p.topic)}</span></div>
   <h2 id="detailTitle">${protect(t(p.question))}</h2>
   <p class="summary">${protect(t(p.summary))}</p>
   ${notes[id]?`<p class="note">${t(notes[id])}</p>`:''}
   ${projectIdeas[id]?`<div class="project-preview">${projectMarkup(id)}</div>`:''}
   <div class="citation"><strong>${protect(p.title)}</strong><small>${protect(p.authors)}</small></div>
   <div class="actions">${links.join('')}</div>
   <button class="text-action" id="ask">${tr('이 연구에 대해 문의하기','Ask about this project')}</button></div>`;
  if(!modal.open)modal.showModal();modal.scrollTop=0;$('.close').focus({preventScroll:true});
  $('#ask').onclick=()=>{modal.close();showProject(id)};
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-paper]');if(b)details(b.dataset.paper);
 const project=e.target.closest('button[data-project]');if(project)showProject(project.dataset.project);
 if(!e.target.closest('.menu'))nav(false)
});
modal.addEventListener('close',()=>{active=''});
$('.close').onclick=()=>modal.close();
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
function nav(open) {
  $('#nav').classList.toggle('open',open);
  $('.menu').setAttribute('aria-expanded',open);
  $('.menu').innerHTML=icon(open?'close':'menu');
}
$('.menu').onclick=()=>nav(!$('#nav').classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')nav(false)});
function math(){
 const [p,a,b]=['prob','loss','cost'].map((id,i)=>{
    let x=+$('#'+id).value;
    $('output[for="'+id+'"]').textContent=x+(i?'':'%');
    return x
 });
 const boundary=100*b/(a+b),stop=p*a/100,go=(100-p)*b/100;
 const value=stop===go?tr('두 선택의 비용이 같아요','Equal expected costs'):stop>go?tr('더 검색하기','Search further'):tr('지금 답하기','Answer now');
 $('#result').innerHTML=`<div class="result-head"><span>${tr('임계값','Threshold')} ${+boundary.toFixed(1)}%</span><b>${value}</b></div>`;
 $('#math').textContent=tr(
  '추가 검색이 가능한 경우를 가정합니다. 지금 답할 때의 기대 손실은 '+p+'% × '+a+' = '+stop+'이고, 더 검색할 때의 기대 손실은 '+(100-p)+'% × '+b+' = '+go+'입니다. 두 값이 같아지는 확률은 '+b+' / ('+a+' + '+b+')입니다. Hi-Q 식 (1)을 설명하기 위한 가상 비용입니다.',
  'Assume another search is possible. The expected loss of stopping is '+p+'% × '+a+' = '+stop+'. For further search it is '+(100-p)+'% × '+b+' = '+go+'. The costs match at '+b+' / ('+a+' + '+b+'). These are illustrative costs for Eq. (1) in Hi-Q.'
 );
}
$$('.lab input').forEach(x=>x.oninput=math);
$('#area').onchange=()=>{player(lang,$('#area').value);$('#papers').scrollIntoView({block:'start',behavior:'instant'})};
['search','year'].forEach(id=>$('#'+id).oninput=archive);
function people(){
 const bio=[
  ['TY','tjyoon.png','https://ytj0604.github.io/',tr('윤태준','Taejun Yoon'),tr('데이터 시스템','Data Systems'),
    tr('학부 인턴 때 데이터베이스 장애 복구 오류를 고치고 작업 기록을 재현하는 기능을 만들었습니다. 이후 클라우드 분석 시스템의 캐시 전략을 비교한 SIGMOD 2027 논문에 공동 제1저자로 참여했습니다.','As an intern, Taejun fixed database recovery bugs and built a workload replay tool. He went on to co-lead a SIGMOD 2027 paper on caching in cloud analytics.'),
    link('https://arxiv.org/abs/2611.33977','Cloud OLAP · SIGMOD 2027')],
  ['SL','shlee.jpg','https://leesangoh.github.io/',tr('이상오','Sangoh Lee'),tr('로봇 조작','Robotics'),
    tr('전기전자공학을 전공하면서 데이터베이스의 질의 결과 크기를 추정하는 연구로 시작했습니다. 이후 로봇이 사용자의 물건을 구별하는 방법을 개발해 ICML 2026 논문의 제1저자가 됐습니다.','An electrical engineering student, Sangoh began by estimating database query sizes. He became first author of an ICML 2026 paper on helping a robot recognize its owner’s belongings.'),
    action('cup','Bring My Cup! · ICML 2026')],
  ['JY','jhyun.png','https://joohyung00.github.io/',tr('윤주형','Joohyung Yun'),tr('AI 에이전트','AI Agents'),
    tr('표와 글, 이미지에서 단서를 찾는 LILaC을 연구했습니다. 검색에 실패한 에이전트가 경로를 바꾸는 방법으로 연구를 이어가며 ICML 2026에 제1저자로 발표했습니다.','Joohyung developed LILaC to retrieve clues across tables, text and images. His first-author ICML 2026 paper shows how an agent can change course after a failed search.'),
    action('fif','Failure is Feedback · ICML 2026')]
 ];
 $('#profiles').innerHTML=bio.map(([initials,image,url,name,field,description,button])=>`<article class="profile"><a class="person" href="${url}" target="_blank" rel="noopener noreferrer"><span class="avatar" aria-hidden="true">${initials}<img loading="lazy" alt="" src="https://dslab.postech.ac.kr/images/teampic/${image}" onerror="this.remove()"></span><span><strong>${name}</strong><small>${field}</small></span></a><p>${description}</p>${button}</article>`).join('');
}
const starters={
 Systems:['같은 그래프에서 친구를 한 단계, 두 단계, 세 단계까지 찾을 때 실행 시간이 어떻게 달라질까요?','How does query time change as a graph traversal grows from one hop to three?'],
 AI:['같은 질문에 표만 줄 때와 관련 문단도 함께 줄 때 AI의 답을 비교해 보세요.','Compare answers to the same question with just a table and with the relevant paragraph added.'],
 Theory:['작은 그래프에서 삼각형을 직접 세고, 표본 수를 늘려 가며 추정 오차를 측정해 보세요.','Count triangles in a small graph, then measure estimation error at increasing sample sizes.'],
 Robotics:['컵의 각도와 조명을 바꿔 가며 로봇이 목표 컵을 제대로 고르는지 확인해 보세요.','Try changing the camera angle and lighting. Does the robot still choose the right mug?'],
 'AI agents':['에이전트가 같은 경로에서 두 번 실패하면, 어느 단계로 되돌아가는 것이 좋을까요?','If an agent fails twice along the same path, how far back should it go?'],
 'Harness engineering':['모델을 고정하고 도구 설명만 바꿔 실패했던 과제와 새 과제의 성공률을 비교해 보세요.','Keep the model fixed. Change a tool description and compare success rates on old failures and new tasks.'],
 'AI databases':['같은 상품을 사진 설명문과 로고 검출로 각각 찾아보고, 비용과 정확도를 비교해 보세요.','Match products using captions and then logos. Compare the cost and accuracy of the two approaches.'],
 'LLM inference':['긴 문서의 앞부분을 여러 질문이 공유할 때, 이전 계산을 재사용하면 대기 시간이 얼마나 줄어들까요?','If several questions share a long document prefix, how much latency can reusing the computation save?']
};
const address='jhha@dblab.postech.ac.kr';
function projectMarkup(id){
 const idea=projectIdeas[id];
 if(!idea)return '';
 const [task,deliverable]=idea;
 return `<strong>${tr('학부 프로젝트 제안','Undergraduate project idea')}</strong><p>${protect(t(task))}</p>
 <p class="project-output"><b>${tr('산출물','Deliverable')}</b> ${protect(t(deliverable))}</p>`;
}
function showProject(id){
 $('#topic').value=id;
 mail();
 $('#join').scrollIntoView({block:'start'});
 $('#topic').focus({preventScroll:true});
}
function mail(){
 const sel=$('#topic'),paper=byId[sel.value]||acceptedById[sel.value];
 const name=paper?(paper.name||paper.title):sel.selectedOptions[0].textContent;
 const idea=projectMarkup(sel.value);
 const hint=paper?(paper.question||paper.description):starters[sel.value];
 $('#starter').innerHTML=idea||`<strong>${tr(paper?'연구 질문':'첫 실험 아이디어',paper?'Research question':'A first experiment')}</strong><p>${protect(t(hint))}</p>`;
 $('#starter-source').innerHTML=paper?.url?link(paper.url,paperLinkLabel(paper)):'';

 let subject=tr('[학부 연구참여 문의] ','[Undergraduate research inquiry] ')+name;
 let body=tr('안녕하세요. [학교·학과·학년] [이름]입니다.\n\n'+(paper?'「'+paper.title+'」 연구에 관심이 있어':'연구실의 '+name+' 연구에 관심이 있어')+' 연락드립니다.\n특히 [궁금한 점이나 해 보고 싶은 실험]을 연구해 보고 싶습니다.\n관련 수업 또는 프로젝트는 [간단한 설명이나 링크]입니다.\n\n[참여 가능 기간]에 학부생이 참여할 수 있는 연구와 지원 절차를 알려주실 수 있을까요?\n감사합니다.\n[이름] 드림',
 'Hello,\n\nI am [name], a [year] undergraduate studying [major] at [university]. I am interested in '+(paper?'your paper “'+paper.title+'”':name)+'. I would like to explore [question or experiment]. My relevant coursework or projects include [details or link].\n\nCould you tell me about research opportunities during [dates] and how to apply?\n\nBest,\n[name]');
 $('#inquire').href='mailto:'+address+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
}
$('#topic').onchange=mail;
$('#copy').onclick=async()=>{
 try{
   await navigator.clipboard.writeText(address);
   $('#copied').textContent=tr('이메일 주소를 복사했습니다.','Email address copied.');
 }catch{
   let range=document.createRange();range.selectNodeContents($('.contact'));
   window.getSelection().removeAllRanges();window.getSelection().addRange(range);
   $('#copied').textContent=tr('선택한 주소를 복사해 주세요.','Copy the selected address.');
 }
 clearTimeout(copyTimer);copyTimer=setTimeout(()=>$('#copied').textContent='',3200);
};
const bilingual=$$('[data-en]').map(el=>[el,el.textContent,el.dataset.en]);
function render(){
 document.documentElement.lang=lang?'en':'ko';
 bilingual.forEach(([el,ko,en])=>el.textContent=tr(ko,en));
 $$('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.lang===lang));
 $('.menu').setAttribute('aria-label',tr('메뉴','Menu'));
 $('.languages').setAttribute('aria-label',tr('언어','Language'));
 document.title=tr('연구 분야 · 포스텍 데이터시스템 연구실','Research · POSTECH Data Systems Lab');
 $('#area').setAttribute('aria-label',tr('연구 분야','Research field'));
 $('#year').setAttribute('aria-label',tr('연도','Year'));
 $('.close').setAttribute('aria-label',tr('닫기','Close'));
 const selected=$('#topic').value;
 const topics=['시스템','인공지능','알고리즘 이론','로봇 조작','AI 에이전트','하네스 엔지니어링','AI 데이터베이스','LLM 추론 최적화'];
 const topicOptions=Object.keys(starters).map((x,i)=>`<option value="${x}">${tr(topics[i],x)}</option>`);
 const paperOptions=papers.map(p=>`<option value="${protect(p.id)}">${protect(p.name)} · ${protect(venue(p))}</option>`);
 const acceptedOptions=acceptedPapers.map(p=>`<option value="${protect(p.id)}">${protect(p.name||p.title)} · ${protect(venue(p))}</option>`);
 const group=(label,options)=>options.length?`<optgroup label="${label}">${options.join('')}</optgroup>`:'';
 $('#topic').innerHTML=group(tr('연구 분야','Research areas'),topicOptions)+group(tr('연구 목록','Research archive'),paperOptions)+group(tr('채택 논문','Accepted papers'),acceptedOptions);
 const requestedProject=new URL(location.href).searchParams.get('project');
 $('#topic').value=selected||(projectIdeas[requestedProject]?requestedProject:inquiries[selectedArea]);
 player(lang);renderRecentAcceptance();renderArea(false);placements();math();people();mail();
 if(modal.open&&active)details(active);
}
$$('[data-lang]').forEach(b=>b.onclick=()=>{
 lang=+b.dataset.lang;
 const language=lang?'en':'ko';
 try{localStorage.setItem('researchLanguage',language)}catch{}
 try{const url=new URL(location.href);url.searchParams.set('lang',language);history.replaceState(null,'',url)}catch{}
 $('#copied').textContent='';render();updateSection();
});
function updateSection(){
 const current=$('#visits').getBoundingClientRect().top<=130&&$('#stories').getBoundingClientRect().top>130?'#visits':'#research';
 $$('#nav a').forEach(a=>{if(a.getAttribute('href')===current)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
}
window.addEventListener('scroll',updateSection,{passive:true});
render();updateSection();
if(new URL(location.href).hash==='#join')$('#join').scrollIntoView({block:'start'});
if(new URL(location.href).searchParams.get('tour')==='1')screening.startTour(document.querySelector('.startTour'),true);
})();
