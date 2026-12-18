// Worked examples for the project player. All geometry is a pure function of time,
// so a seek, a language change or a paused frame reproduces the same experiment.
function filmSystems(id, tools) {
  const {path,line,node,label,rect,rise,mix,tr,phase,cyan,gold,white,u}=tools;
  const blue='#9bbaff', coral='#ff8e81', palette=[cyan,gold,blue];
  const fade=(v,g)=>v<=0?'':v>=1?g:'<g opacity="'+v+'">'+g+'</g>';
  const ring=(x,y,r,c,w=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>';
  const dot=(x,y,c,r=8)=>node(x,y,1.8*r,c,.18)+node(x,y,r,c)+node(x,y,2.6,white);
  const ping=(x,y,c,k)=>fade(1-k,ring(x,y,12+30*k,c));
  const wire=(a,b,k,c=cyan,w=3)=>line(...a,...b,k,c,w)+(k>0&&k<1?
    dot(mix(a[0],b[0],k),mix(a[1],b[1],k),white,4):'');
  const each=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const check=(x,y,k)=>path('M'+x+' '+y+'l9 9 19-23',k,cyan,4);
  const cross=(x,y,k)=>line(x-8,y-8,x+8,y+8,k,coral,4)+line(x-8,y+8,x+8,y-8,k,coral,4);
  const cell=(x,y,w,h,c,opacity=1)=>fade(opacity,rect(x,y,w,h,c,.83,4)+rect(x+1,y+1,w-2,2,white,.4,1));
  let g='';
  if(id==='turbolynx'){
    // Three friends fan out into six distinct second-hop contacts.
    const start=[55,166], first=[[166,75],[194,169],[153,257]],
      second=[[307,38],[391,87],[337,143],[465,183],[373,245],[281,290]];
    const group=[0,1,0,2,1,0], order=[0,0,1,0,1,2];
    const dissolve=rise(.64,.77);
    let network=dot(...start,gold,12)+ping(...start,gold,rise(0,.19));
    first.forEach((p,i)=>{
      const k=rise(.025+i*.05,.19+i*.05);
      network+=fade(.29,line(...start,...p,1,white,1.5))+wire(start,p,k)+fade(.28+.72*k,dot(...p,cyan,9));
    });
    second.forEach((p,i)=>{
      const k=rise(.30+.038*i,.45+.038*i), c=palette[group[i]];
      network+=fade(.28,line(...first[i>>1],...p,1,white,1.5))+wire(first[i>>1],p,k,c);
    });
    g=fade(1-dissolve,network+label(55,204,tr('민','Min'),white,18));
    second.forEach((p,i)=>{
      const k=rise(.65+i*.018,.84+i*.018), c=palette[group[i]];
      const x=mix(p[0],122+148*group[i],k), y=mix(p[1],237-64*order[i],k);
      g+=fade(.25+.75*rise(.31+.038*i,.45+.038*i),fade(1-k,dot(x,y,c,10))
        +fade(k,cell(x-38,y-28,76,56,c)));
    });
    const names=[tr('서울','Seoul'),tr('부산','Busan'),tr('포항','Pohang')];
    g+=fade(rise(.77,.91),each(3,i=>label(122+148*i,292,names[i],white,19)
      +label(122+148*i,53+64*i,String(3-i),palette[i],26)));
    return g;
  }
  if(id==='turbolynx-demo'){
    // Look up the property before touching the company columns.
    const cut=rise(.34,.57), read=rise(.64,.89);
    g+=label(267,37,tr('속성 인덱스','Property index'),white,21);
    g+=path('M264 57V76H138V100',rise(0,.28),cyan,3);
    g+=fade(1-.7*cut,path('M270 57V76H399V100',rise(.06,.33),white,2));
    for(let i=0;i<2;i++){
      const x=i?303:42;
      let box=rect(x,103,192,161,white,.12,12)
        +label(x+96,128,i?tr('회사','Company'):tr('사람','Person'),white,19);
      box+=rect(x+80,150,99,104,i?white:cyan,.14,5);
      box+=label(x+41,171,'ID',white,16)+label(x+129,171,i?tr('매출','Sales'):tr('도시','City'),i?white:cyan,17);
      box+=each(2,j=>label(x+41,205+32*j,String(1+2*i+j),white,16)
        +label(x+129,205+32*j,i?['24','62'][j]:[tr('서울','Seoul'),tr('부산','Busan')][j],white,17));
      g+=fade(i?1-.77*cut:1,box);
    }
    g+=cross(414,128,cut)+fade(read,rect(118,185,99,65,cyan,.26,5))
      +path('M166 262V288H267',read,cyan,3)+fade(read,label(359,289,tr('2개 행','2 rows'),cyan,21));
    return g;
  }
  if(id==='themis'){
    // 24 equal units, initially split 16:8 across two groups of four lanes.
    const lengths=[8,7,1,0,6,2,0,0], x=i=>56+57*i+(i>=4?29:0), y=j=>261-28*j;
    const a=rise(.24,.52), b=rise(.58,.87);
    for(let i=0;i<8;i++){
      g+=line(x(i),282,x(i)+31,282,1,white,2);
      g+=rect(x(i),55,31,219,white,.075,6);
    }
    g+=line(269,47,269,279,1,'#abbbc9',1.2);
    for(let i=0;i<2;i++){
      g+=label(158+i*257,306,tr('스레드 그룹 ','Warp ')+(i?'B':'A'),white,17);
      let n=0;
      for(let j=i*4;j<4+i*4;j++)for(let r=0;r<lengths[j];r++){
        const local=i*4+n%4, row=n>>2;
        const send=i===0&&row===3, target=send?local+4:local;
        const px=mix(mix(x(j),x(local),a),x(target),b);
        const py=mix(mix(y(r),y(row),a),y(send?2:row),b)-(send?112*Math.sin(Math.PI*b):0);
        const c=send?gold:i?blue:cyan;
        g+=cell(px,py-10,31,21,c,.45+.55*rise(.001+n*.006,.12+n*.006)); n++;
      }
    }
    g+=fade(b,label(270,65,tr('부하 균형','Balanced work'),cyan,23));
    return g;
  }
  if(id==='batcher'){
    const colors=[0,1,2,0,2,0,1,1,0,2,1,2], seen=[0,0,0];
    const k=rise(.31,.64), packed=rise(.69,.91);
    for(let i=0;i<3;i++){
      const x=51+i*158;
      g+=fade(k,rect(x,55,120,202,palette[i],.13,13)
        +line(x+12,244,x+108,244,1,palette[i],2.5));
      g+=fade(packed,label(x+60,286,tr('묶음 ','Batch ')+(i+1),palette[i],18));
    }
    colors.forEach((c,i)=>{
      const n=seen[c]++, t=rise(.25+.012*i,.55+.012*i);
      const x=mix(60+(i%4)*113,69+c*158,t);
      const y=mix(64+Math.floor(i/4)*83,70+42*n,t);
      g+=fade(.4+.6*rise(0,.08+.017*i),rect(x,y,84,33,palette[c],.29,6)+
        label(x+42,y+16,'Q'+(i+1),white,17));
    });
    g+=fade(1-k,label(270,28,tr('질의 12개','12 queries'),white,19));
    return g;
  }
  if(id==='fastest'){
    const p=[[73,108],[209,46],[228,195],[66,251],[361,85],[448,231],[468,39],[330,287]];
    const cl=[0,1,2,1,2,0,0,1], edges=[[0,1],[0,2],[1,2],[0,3],[2,3],[1,4],[4,5],[4,6],[4,7],[2,7],[5,7],[2,5]];
    const prune=rise(.13,.33),sample=rise(.35,.62),close=rise(.665,.83);
    edges.forEach(([a,b])=>g+=fade((b===6?1-prune:1-.6*sample)*.58,line(...p[a],...p[b],1,white,2)));
    g+=wire(p[0],p[1],rise(.33,.46),cyan,5)+wire(p[1],p[2],rise(.46,.61),cyan,5)
       +wire(p[2],p[0],close,gold,5);
    g+=fade(close,'<path d="M73 108L209 46 228 195Z" fill="'+cyan+'" opacity=".16"/>');
    p.forEach(([x,y],i)=>{
      const c=palette[cl[i]];
      g+=fade(i===6?1-.83*prune:i>2?1-.68*sample:1,dot(x,y,c,12)+label(x,y-25,'ABC'[cl[i]],white,16));
    });
    g+=fade(prune*(1-sample),cross(468,39,prune))+fade(close,label(389,148,'E[N̂] = N',gold,24));
    return g;
  }
  if(id==='delta'){
    // A common compilation path for two algorithm variants on the same update.
    const a=[64,99],b=[154,163],c=[64,227],k=rise(.09,.29);
    g+=line(...a,...b,1,white,3)+line(...b,...c,1,white,3)+wire(c,a,k,gold,4);
    [a,b,c].forEach(p=>g+=dot(...p,cyan,9));
    g+=label(104,54,tr('새 간선','Edge update'),gold,18);
    g+=wire(b,[208,163],rise(.32,.47));
    g+=rect(208,127,138,72,cyan,.22,10)+label(277,163,tr('공통 컴파일러','Compiler'),white,19);
    for(let i=0;i<2;i++){
      const y=83+160*i;
      g+=path('M346 163H381V'+y+'H411',rise(.43,.68),cyan,3)
        +fade(rise(.56,.70),label(452,y-52,i?'B':'A',white,21));
      const vertices=[[417,y+20],[452,y-21],[487,y+20]];
      vertices.forEach((p,j)=>{
        const t=rise(.67+.07*j,.79+.07*j),v=vertices[(j+i)%3],v2=vertices[(1+j+i)%3];
        g+=wire(v,v2,t,j===2?gold:cyan,3);
      });
      vertices.forEach(p=>g+=fade(rise(.6,.7),dot(...p,white,5)));
    }
    return g;
  }
  if(id==='time'){
    const a=[42,164], b=[172,164], c=[323,77], d=[323,249], e=[489,249];
    const cut=rise(.42,.57);
    g+=fade(.47,line(...a,...b,1,white,2)+line(...b,...c,1,white,2)+line(...b,...d,1,white,2)+line(...d,...e,1,white,2));
    g+=wire(a,b,rise(.01,.23))+wire(b,c,rise(.25,.44),coral)+wire(b,d,rise(.48,.7),cyan,4)+wire(d,e,rise(.7,.93),cyan,4);
    g+=label(106,134,'10:02',white,18)+label(236,86,'10:01',coral,18)+label(223,242,'10:04',white,18)+label(406,217,'10:05',white,18);
    for(const p of [a,b,d,e])g+=dot(...p,cyan,10);
    g+=fade(1-.77*cut,dot(...c,coral,10))+cross(354,77,cut)+check(470,285,rise(.85,.97));
    return g;
  }
  if(id==='doppelganger'||id==='doppelganger-demo'){
    // Independent branches replay concurrently, with synchronization only at the sink.
    const demo=id.endsWith('-demo'), pts=[[56,165],[187,81],[187,248],[326,81],[326,248],[467,165]];
    const drift=rise(.24,.52),play=rise(.59,.91),scan=rise(.01,.235);
    g+=fade(1-drift,label(262,78,demo?'SAP HANA':tr('트랜잭션 로그','Transaction log'),white,20)
      +line(44,213,466,213,scan,gold,3)+dot(44+422*scan,213,gold,5));
    const routes=[[0,1],[0,2],[1,3],[2,4],[3,5],[4,5]];
    routes.forEach(([a,b],i)=>{
      const j=i>>1, t=rise(.565+j*.124,.69+j*.124);
      g+=fade(drift*.62,line(...pts[a],...pts[b],1,white,2))
        +wire(pts[a],pts[b],t,i%2?gold:cyan,4);
    });
    if(demo)g+=fade(drift*(1-rise(.48,.64))*.5,path('M56 165H467',1,coral,2));
    pts.forEach(([x,y],i)=>{
      const t=rise(.001+i*.038,.065+i*.038);
      const active=rise([.01,.63,.63,.76,.76,.88][i],[.10,.7,.7,.83,.83,.95][i]);
      const c=i===0||i===5?white:i%2?cyan:gold;
      const px=mix(50+i*84,x,drift),py=mix(165,y,drift);
      g+=node(px,py,27,c,.13+.21*active)+ring(px,py,26,c,1.6)
        +label(px,py,'T'+(i+1),white,18,.62+.38*t);
    });
    g+=fade(play,label(260,164,tr('병렬 재실행','Parallel replay'),white,18));
    return g;
  }
  if(id==='asm'||id==='asm-demo'){
    // Stylized two-column distributions and a shared-key sample. No benchmark figures.
    const sample=rise(.31,.57), combine=rise(.61,.86), demo=id==='asm-demo';
    for(let m=0;m<2;m++){
      const x=47+m*302, c=m?gold:cyan;
      const title=m?tr('테이블 B','Table B'):tr('테이블 A','Table A');
      g+=label(x+72,45,title,c,19);
      g+=each(5,j=>each(5,i=>{
        const density=Math.abs((m?4-i:i)-j);
        const alpha=(.13+.77*Math.exp(-density*1.35))*(1-.64*sample*(j!==1&&j!==3));
        return rect(x+i*30,72+j*30,26,26,c,alpha*(.43+.57*rise(.014*(i+j),.13+.014*(i+j))),4);
      }));
    }
    [115,175].forEach((y,j)=>{
      const k=rise(.31+j*.09,.5+j*.09);
      g+=wire([193,y],[270,y],k,cyan)+wire([349,y],[270,y],k,gold)+fade(k,dot(270,y,white,6));
    });
    g+=path('M270 116V243',combine,white,2.3);
    if(demo){
      g+=fade(combine,label(110,261,tr('추정값','Estimate'),cyan,17)+label(110,295,tr('실제값','Actual'),white,17))
        +line(180,261,375,261,combine,cyan,12)+line(180,295,388,295,rise(.74,.93),white,12);
    }else{
      g+=fade(combine,rect(148,244,244,52,cyan,.18,11)+label(270,270,tr('예상 조인 행 수','Estimated join size'),white,20));
    }
    return g;
  }
  if(id==='recg'){
    // Two documents share shape. Bottom-up merging replaces literal siblings
    // with inferred field types, then merges their enclosing objects.
    const first=rise(.22,.49),second=rise(.57,.84);
    for(let j=0;j<2;j++){
      const x=mix(140+j*258,270,second),y=57, c=j?gold:cyan;
      const t=j?1-second:1;
      g+=fade(t,rect(x-72,y-22,144,44,c,.23,10)+label(x,y,second>.68?tr('공통 스키마','Schema'):'JSON '+(j+1),white,19));
      g+=fade(t,line(x,79,x,126,1,c,2)+label(x,143,'user',white,21));
      for(let i=0;i<2;i++){
        const a=x+(i?55:-55);
        const leaf=i?(j?'31':'23'):(j?'“Kim”':'“Han”');
        g+=fade(t,path('M'+x+' 162V180H'+a+'V204',1,c,2)
          +label(a,223,i?'age':'name',white,17)
          +line(a,241,a,262,1,c,2)+fade(1-first,label(a,281,leaf,white,18))
          +fade(first,label(a,281,i?'number':'string',cyan,17)));
      }
    }
    g+=check(365,60,rise(.84,.96));
    return g;
  }
  return '';
}
