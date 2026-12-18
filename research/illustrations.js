function drawMechanism(id,s,lang){
 const tr=(a,b)=>lang?b:a, ink='#182844',slate='#4c5f79',red='#ba0849',blue='#205aca',teal='#00776b',line='#c4cedb',white='#ffffff',mint='#dbf4ed',ice='#e1ebfd',rose='#fbe0ea';
 const rect=(x,y,w,h,fill=white,st=line,r=11)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${st}" stroke-width="1.5"/>`;
 const text=(x,y,t,size=19,col=ink,bold=700,a='middle')=>`<text x="${x}" y="${y}" dominant-baseline="central" text-anchor="${a}" fill="${col}" font-weight="${bold}" font-size="${size}">${t}</text>`;
 const path=(d,col=slate,w=2,add='')=>`<path d="${d}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none" ${add}/>`;
 const trace=(d,col=blue,del=0,w=4)=>path(d,col,w,`pathLength="1" class="draw" style="animation-delay:${del}s"`);
 const box=(x,y,w,h,label,bg=white,col=ink,sz=18,stroke=line)=>rect(x,y,w,h,bg,stroke)+text(x+w/2,y+h/2,label,sz,col);
 const appear=(content,d=0)=>`<g class="appear" style="animation-delay:${d}s">${content}</g>`;
 if(id==='cup'){
   const frames=[[116,303,153,131],[368,330,130,132],[554,354,133,131]];
   const marks=frames.map(([x,y,w,h],i)=>{
    let c=i===1?red:'#203555';
    let b=`M${x+20} ${y}h-20v20 M${x+w-20} ${y}h20v20 M${x} ${y+h-20}v20h20 M${x+w-20} ${y+h}h20v-20`;
    return appear(path(b,c,4),i*.2)
   });
   return `<svg class="camera" viewBox="0 0 1024 512" aria-hidden="true" style="stroke:none">
   ${rect(30,30,310,76,'#fffffff2','none',12)}
   ${text(185,67,s===2?tr('“빨간 컵을 가져와”','“Bring me the red cup”'):tr('“내 컵을 가져와”','“Bring me my cup”'),s===2?23:25,ink)}
   ${s!==3?rect(30,120,138,150,'#ffffffed','none',12)+`<image href="./reference.webp" x="39" y="129" width="120" height="101" preserveAspectRatio="xMidYMid slice"/>`+text(99,248,tr('참조 사진','Reference'),20,ink):''}
   ${s===0?trace('M34 103H332',red,.15,3):''}
   ${s===1?marks.join('')+trace('M169 189C320 189 280 390 368 390',red,.65,3):''}
   ${s===2?appear('<path fill="#ff001d" opacity=".59" d="M397 352c0-17 91-17 91 0l-2 86q-3 21-85 8z"/>')+marks[1]+box(284,266,302,45,tr('카메라 영상에만 표시','Camera overlay'),white,red,21,red)+path('M430 311V331',red,2):''}
   ${s===3?appear(box(30,120,232,54,tr('로봇 동작','Robot action'),ink,white,22,ink)):''}</svg>`;
 }
 return fieldOverlay(id,s,lang);
}

function fieldOverlay(id,s,lang){
 const tr=(k,e)=>lang?e:k;
 const snow='#ffffff',dim='#b9cce2',cool='#88e6ff',mint='#79f5c5',warning='#ff998e',steel='#8496ae',deep='#102337';
 const group=(el,delay=0)=>`<g class="appear" style="animation-delay:${delay}s">${el}</g>`;
 const alpha=(el,opacity)=>`<g opacity="${opacity}">${el}</g>`;
 const txt=(x,y,label,size=20,c=snow,weight=700,anchor='start')=>`<text x="${x}" y="${y}" dominant-baseline="central" text-anchor="${anchor}" fill="${c}" font-size="${size}" font-weight="${weight}">${label}</text>`;
 const line=(d,c=steel,w=1.5,attr='')=>`<path d="${d}" stroke="${c}" fill="none" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${attr}/>`;
 const sweep=(d,c=cool,delay=0,w=2.4)=>line(d,c,w,`class="draw" pathLength="1" style="animation-delay:${delay}s"`);
 const ball=(x,y,r,c,st='none',sw=1.5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${st}" stroke-width="${sw}"/>`;
 const rect=(x,y,w,h,c,edge='none',r=5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${edge}" stroke-width="1.3"/>`;
 const node=(x,y,t,c=cool,r=19)=>ball(x,y,r,deep,c,1.8)+txt(x,y,t,17,snow,700,'middle');
 const map=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const done=(x,y,c=mint,delay=.5)=>group(ball(x,y,12,c)+sweep(`M${x-5} ${y}l4 4 7-8`,deep,delay,.1+2.2),delay);
 const ring=(x,y,r,c=cool,delay=0)=>group(ball(x,y,r,'none',c,1.8)+`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="2" class="echo" style="animation-delay:${delay}s"/>`,delay);
 const bracket=(x,y,w,h,c=cool,del=.1)=>group(line(`M${x} ${y+16}v-16h16 M${x+w-16} ${y}h16v16 M${x} ${y+h-16}v16h16 M${x+w-16} ${y+h}h16v-16`,'#10182780',5)+line(`M${x} ${y+16}v-16h16 M${x+w-16} ${y}h16v16 M${x} ${y+h-16}v16h16 M${x+w-16} ${y+h}h16v-16`,c,2.3),del);
 const title=(tag,q)=>line('M31 40H52',cool,2.6)+txt(62,40,tag,17,cool)+group(txt(30,79,q,25),.01);
 const note=(label,c=dim,d=.18)=>group(txt(32,315,label,18,c,400),d);
 let a='',shade=id==='fif'?28:32;
 if(id==='turbolynx'){
  a+=title('TurboLynx',[tr('도시별 친구 수','Friends by city'),tr('속성별 열 저장','Property columns'),tr('인덱스로 선별','Index lookup'),tr('도시별 집계','Group by city')][s]);
  const friends=[[57,140,'A'],[222,142,'B'],[61,250,'C'],[219,253,tr('회사','Co.')]];
  if(s===0||s===2){
   const only=s===2;
   friends.forEach(([x,y,t],i)=>{
    const d=`M134 195L${x} ${y}`;
    a+=line(d,steel,1.3,i===3?'stroke-dasharray="4 5"':'')+(i<3?sweep(d,only?mint:cool,.26*i,2.3):'');
    a+=group(alpha(node(x,y,t,i===3?steel:only?mint:cool,i===3?24:19),only&&i===3?.44:1),.25*i);
   });
   a+=node(134,195,tr('민','Min'),snow,28);
   if(only)a+=sweep('M201 271L237 235',warning,1);
   a+=note(only?tr('도시 정보가 없는 그룹 제외','Skip the company group'):tr('친구 세 명과 직장 한 곳','Three friends, one employer'),only?mint:dim,.6);
  }else if(s===1){
   a+=rect(30,115,234,166,'#13273acc','#64798e',8)+rect(118,116,145,164,'#58cde52e','none',8);
   a+=line('M31 155H263M118 116V279','#819cb3',1)+txt(48,135,'ID',17,dim)+txt(142,135,tr('도시','City'),17,cool);
   a+=map(3,i=>group(txt(49,178+38*i,'ABC'[i],20)+txt(141,178+38*i,i===2?tr('부산','Busan'):tr('서울','Seoul'),20),.18+i*.32));
   a+=note(tr('비슷한 노드를 함께 저장','Group similar nodes'));
  }else{
   a+=map(2,i=>group(txt(31,140+i*87,i===0?tr('서울','Seoul'):tr('부산','Busan'),22)+txt(254,140+i*87,''+(2-i),22,mint,700,'end')+line(`M34 ${175+i*87}H252`,'#365064',10)+sweep(`M34 ${175+i*87}h${i===0?218:109}`,i===0?mint:cool,.28+i*.52,10),.1+i*.5));
   a+=note(tr('친구 3명 · 도시 2곳','3 friends in 2 cities'),mint,.9);
  }
  // The small LED pulses are registered to the lights on the drive bays.
  [[408,170],[408,211],[408,252],[549,159],[549,212],[549,270],[666,148],[666,212],[666,270]].forEach(([x,y],i)=>{
   if(s===2&&i%3===2)return;
   const c=i<6?'#38b9ff':'#6dff9d';
   a+=`<g class="glint" style="animation-delay:${((i*13+s*4)%10)/5}s">`+ball(x,y,10,c+'28')+ball(x,y,4,c+'8f')+ball(x,y,1.7,snow)+'</g>';
  });
 }
 if(id==='llm'){
  a+=title(tr('LLM 추론','LLM inference'),[tr('두 개의 질문','Two requests'),tr('KV 캐시 저장','Cache the prefix'),tr('공통 블록 재사용','Reuse KV blocks'),tr('개별 응답 생성','Separate decoding')][s]);
  const blocks=(y,n,c)=>txt(30,y-19,tr('요청 ','Request ')+n,17,dim,400)+map(5,i=>group(rect(31+i*36,y,30,34,c,'none',4)+txt(46+i*36,y+17,`${i+1}`,16,deep,700,'middle'),.06*i+(n==='B'?.45:.07)))+group(rect(217,y,50,34,'#fcdaaa')+txt(242,y+17,n==='A'?'Q1':'Q2',16,deep,700,'middle'),.45);
  a+=blocks(134,'A',cool)+alpha(blocks(237,'B',s>=2?mint:cool),s===1?.36:1);
  if(s===0)a+=sweep('M32 178H204',cool,.7)+sweep('M32 281H204',cool,.95);
  if(s===1||s===2){
   a+=sweep('M122 168V193H309L357 157',mint,.45,2.3);
   if(s===2)a+=sweep('M357 157L309 193H206V226L199 219M206 226L213 219',mint,.82,2.6);
   a+=group(line('M331 158L343 119 392 115 378 155Z','#0007',5)+sweep('M331 158L343 119 392 115 378 155Z',mint,.6),.28);
  }
  if(s===3){
   a+=done(286,151,mint,.6)+done(286,254,mint,1.16);
   a+=alpha(sweep('M401 86L605 63 570 230 346 243Z',cool,.22,2),.85);
  }
  a+=note([tr('공통 문서와 다른 질문','Same text, different queries'),tr('접두부의 키와 값 보관','Keep keys and values'),tr('새 질문 부분만 계산','Process only the new suffix'),tr('두 답변을 각각 생성','Generate both answers')][s],s>0?mint:dim,.45);
 }
 if(id==='fif'){
  a+=title(tr('멀티모달 검색','Multimodal RAG'),[tr('대통령 찾기','Find the president'),tr('막힌 경로','A dead end'),tr('새 단서 찾기','Try another path'),tr('비문 확인','Verify the answer')][s]);
  const step=(i,word,c)=>group(ball(43,136+i*55,6,c)+txt(65,136+i*55,word,19,c),.3*i);
  a+=step(0,tr('해멀린','Hamlin'),snow)+sweep('M43 143v41',cool,.08)+step(1,tr('링컨','Lincoln'),snow);
  if(s===1)a+=sweep('M43 198v41',warning,.5)+step(2,tr('내각 명단','Cabinet list'),warning)+sweep('M193 240l13 13m0-13-13 13',warning,1);
  if(s>=2)a+=sweep('M43 136Q16 136 16 165V219Q16 246 39 246',mint,.23)+step(2,tr('기념관','Memorial'),mint);
  if(s===0||s===3)a+=bracket(433,39,184,245,s===0?cool:mint,.45);
  if(s===2)a+=bracket(258,32,106,105,mint,.61);
  a+=note([tr('대통령 기록','Presidential records'),tr('비문을 찾지 못함','No inscription found'),tr('기념관 사진으로 이동','Check the photograph'),tr('비문 24단어','24 words')][s],s===1?warning:s>1?mint:dim,.67);
 }
 if(id==='autosaddler'){
  a+=title('AutoSaddler',[tr('실행 기록','Execution trace'),tr('누락된 경로','Missing parent'),tr('도구 수정','Revise the tool'),tr('수정 결과 확인','Test the change')][s]);
  const folder=(x,y,label,c,del)=>group(line(`M${x} ${y-9}h9l4 4h10v14h-23z`,c,1.9)+txt(x+34,y,label,19,c),del);
  a+=folder(30,133,'Documents',s===0?steel:snow,0);
  if(s===0){
   a+=folder(30,189,'benchmarks',warning,.27)+sweep('M41 199v40h25',warning,.42)+folder(67,239,'sims3',warning,.66)+sweep('M243 181l15 16m0-16-15 16',warning,.9);
  }else{
   a+=sweep('M41 142v47h24',cool,.14)+folder(66,189,'benchmarks',cool,.4);
   a+=sweep('M77 199v40h26',s===1?steel:mint,.54)+folder(104,239,'sims3',s===1?steel:mint,.74);
   if(s===3)a+=done(246,239,mint,.98);
  }
  a+=note([tr('폴더 중복 생성','Duplicate directory'),tr('기존 경로 발견','Existing path located'),tr('생성 전에 경로 검색','Look up before creating'),tr('기존 폴더로 이동','File moved successfully')][s],s===0?warning:mint,.66);
 }
 if(id==='cadenza'){
  a+=title('CADENZA',[tr('브랜드 연결','Match by brand'),tr('실행 계획 생성','Candidate plans'),tr('계획 선택','Plan selection'),tr('의미 기반 조인','Semantic join')][s]);
  if(s===0||s===3){
   a+=txt(32,144,tr('상품 설명','Product description'),18,dim,400)+txt(32,188,tr('Orb 토트백','Orb canvas tote'),24);
   a+=group(line('M32 215H260','#6f8298',1)+txt(32,245,tr('브랜드','Brand'),18,dim,400)+txt(156,245,'Orb',22,mint),.4);
   if(s===3)a+=sweep('M206 245H317L409 196H468',mint,.5,2)+ring(512,197,43,mint,.48)+done(258,245,mint,.75);
  }else{
   a+=map(3,i=>{
    let c=s===1?snow:i===2?mint:steel;
    return group(txt(32,140+i*52,'ABC'[i],18,c)+txt(71,140+i*52,[tr('이미지 설명','Caption'),tr('문자 인식','Read text'),tr('로고 검출','Detect logo')][i],20,c)+line(`M32 ${166+i*52}H269`,'#647891',1),.16*i)
   });
   if(s===2)a+=done(248,244,mint,.44)+bracket(465,151,94,93,mint,.51);
  }
  if(s===1)a+=bracket(360,92,241,222,cool,.65);
  a+=note([tr('설명에서 브랜드 추출','Extract the brand name'),tr('세 가지 실행 경로','Three execution paths'),tr('비용과 품질의 균형','Balance cost and quality'),tr('브랜드 일치','Brand match')][s],s>=2?mint:dim);
 }
 if(id==='fastest'){
  a+=title('FaSTest',[tr('삼각형 찾기','Find triangles'),tr('후보 선별','Filter candidates'),tr('표본 경로 확인','Sample a path'),tr('개수 추정','Estimate the count')][s]);
  const A=[64,249],B=[227,249],C=[145,128];
  a+=line('M64 249H227L145 128Z',steel,1.7);
  if(s===1)a+=line('M64 249L51 148',steel,1.7)+node(51,148,'B',steel,18)+sweep('M33 166l36-36',warning,.63);
  if(s>=2)a+=sweep('M64 249H227L145 128',cool,0)+sweep('M145 128L64 249',mint,1.08);
  if(s===3)a+=txt(144,200,'E[N̂] = N',18,mint,700,'middle');
  [A,B,C].forEach(([x,y],i)=>a+=node(x,y,'ABC'[i],['#ff8d9c','#82b8ff',mint][i],21));
  if(s===2||s===3){
   a+=line('M434 284H575L501 184Z','#0a162999',5)+sweep('M434 284H575L501 184',cool,.15,3.1)+sweep('M501 184L434 284',mint,1.13,3.1);
   [[434,284],[575,284],[501,184]].forEach(([x,y],i)=>a+=group(ball(x,y,14,'#092137e6')+txt(x,y,'ABC'[i],17,snow,700,'middle'),[.12,.59,1][i]));
  }
  a+=note([tr('레이블 세 가지','Three distinct labels'),tr('이웃이 부족한 정점 제외','Missing neighbors'),tr('닫힌 경로 발견','A closed path'),tr('층화 추정량','Stratified estimator')][s],s>1?mint:dim);
 }
 return `<svg viewBox="0 0 720 360" class="photo-annotation" aria-hidden="true" style="stroke:none"><defs><linearGradient id="shade"><stop stop-color="#050f1f" stop-opacity=".92"/><stop offset="${shade}%" stop-color="#051121" stop-opacity=".74"/><stop offset="${shade+23}%" stop-color="#051121" stop-opacity=".01"/></linearGradient></defs><rect width="720" height="360" fill="url(#shade)"/>${a}</svg>`;
}
