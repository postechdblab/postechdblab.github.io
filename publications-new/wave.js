/* A projected surface of data points, traced in fine threads. */
(()=>{
  const art=document.getElementById('art'), pen=art.getContext('2d');
  function draw(){
    let seed = 17895;
    const random=()=> (seed=Math.imul(48271,seed)&2147483647)/2147483647;
    const {sin,cos,exp,PI}=Math;
    const w=art.clientWidth,h=art.clientHeight, ratio=Math.min(2.5,Math.max(2,devicePixelRatio||1));
    if(!w||!h)return;
    art.width=w*ratio;art.height=h*ratio;
    pen.scale(art.width/1000,art.height/300);
    const bell=(x,m,s)=>exp(-(((x-m)/s)**2));
    const curve=(x,v,k)=>{
      if(k===0) return 217+v*41-107*bell(x,318+241*v,130+v*27)+38*bell(x,525+308*v,123)-
      (177-97*v)*bell(x,754+243*v,133+38*v)+21*sin(x*.014-5*v+1);
      if(k===1) return 178+v*90-69*bell(x,422-195*v,176)+43*bell(x,646+199*v,156)
      -168*bell(x,1120-244*v,156)+22*cos(x*.012-4*v);
      return 240+50*v-85*bell(x,408+380*v,153)-116*bell(x,928-163*v,143)+69*sin(.009*x-3*v+1);
    };
    const dot=(x,y,r)=>{pen.moveTo(x+r,y);pen.arc(x,y,r,0,2*PI)};
    for(let k of [2,1,0]){
      const n=[112,60,48][k], tint=['#99023f','#d5396f','#9e2e5b'][k];
      for(let i=0;i<=n;i++){
        const v=(i/n)**1.32, lit=sin(PI*v)**.6;
        pen.beginPath();
        for(let x=-5;x<=1008;x+=3)pen.lineTo(x,curve(x,v,k));
        pen.lineWidth=k===0?.68:.48;
        pen.strokeStyle=tint;
        pen.globalAlpha=[.44,.23,.11][k]*(.54+.46*lit);
        pen.stroke();
        if(k===0&&i%2)continue;
        pen.fillStyle=tint;pen.beginPath()
        for(let j=-1;j<205;j++){
          const x=j*5.3+163*v+13*sin(v*2+j*.063) - 50;
          
          dot(x,curve(x,v,k),(.75+.36*sin(x*.022+v*7))*(k===0?1:.77));
        }
        pen.globalAlpha=[.92,.65,.45][k]*(.58+.42*lit);
        pen.fill();
      }
    }
    for(let i=0;i<2410;i++){
      let x=random()*1010,y=curve(x,random(),Math.floor(random()*2))+(random()+random()-1)*134;
      pen.beginPath();dot(x,y,.35+random()**5*1.45);
      pen.fillStyle='#b0124c';pen.globalAlpha=.08+random()*.47;pen.fill();
    }
    const pts=[[165,189],[277,125],[352,168],[400,94],[479,150],[537,106],[609,181],[657,83],[725,124],[795,43],[856,111],[907,64],[972,129],[1022,32],[880,198],[799,172],[752,229],[622,253],[479,217],[309,232],[574,42],[739,-14],[995,241],[939,303],[779,289],[380,299],[245,70]];
    for(let [x,y] of pts){
      pen.lineWidth=.65;pen.strokeStyle='#a51152';pen.beginPath()
      for(let [a,b] of pts)if(x<a&&Math.hypot(x-a,y-b)<144){pen.moveTo(x,y);pen.lineTo(a,b)}
      pen.globalAlpha=.38;pen.stroke();
      pen.beginPath();dot(x,y,2+random()*3.2);pen.fillStyle='#a5104b';pen.globalAlpha=.6+random()*.37;pen.fill();
    }
  }
  new ResizeObserver(draw).observe(art);
})()
