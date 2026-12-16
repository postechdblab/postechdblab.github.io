// Node.js 18+. All content exists in HTML before JavaScript runs.
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const read = name => fs.readFileSync(name, 'utf8');
const priority=['SIGMOD','VLDB','ICDE','PODS','NeurIPS','ICML','ICLR','CVPR','ACL','EMNLP'];
function venueRank(r){
  if (r.section.startsWith('domestic-'))return 110;
  const i=priority.indexOf(r.venue);
  return i<0||/patents|talks|keynotes/.test(r.section)?100:i;
}
const records = JSON.parse(read('src/records.json')).sort((a,b)=>b.year-a.year || venueRank(a)-venueRank(b) || b.month-a.month);
const funding=JSON.parse(read('src/funding.json'));
const credits=JSON.parse(read('src/credits.json'));
for (const r of records) {
  const input=credits[r.id];
  if(!input)continue;
  if(input.authors)r.authors=input.authors;
  const role=input.names.length>1?'Co-Corresponding Author':'Corresponding Author';
  r.details=r.details.replace(/ *\((Co-)?Corresponding Author\)/gi,'')+' ('+role+')';
  if(input.paper&&!r.links.some(link=>link.label==='PDF'))r.links.unshift({label:'PDF',url:input.paper});
}
const sections = {
  'international-conference-proceedings': ['conference','International conferences'],
  'international-journals': ['journal','International journals'],
  'domestic-conference-proceedings': ['conference','Domestic conferences'],
  'domestic-journals': ['journal','Domestic journals'],
  'others': ['journal','Other publications'],
  'international-patents': ['patent','International patents'],
  'domestic-patents': ['patent','Domestic patents'],
  'keynotes': ['talk','Keynotes'],
  'invited-talks': ['talk','Invited talks'],
};
const escape = s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const icon = name=>`<svg aria-hidden="true" class="i i-${name}"><use href="#${name}"></use></svg>`;
const identifiers = new Set();
const years = new Map();
const totals = {paper:0,patent:0,talk:0};
function link({label,url}) {
  if(!/^https?:\/\//i.test(url)) throw Error('Invalid resource URL: '+url);
  const svg = {PDF:'doc',Code:'code',Video:'video',Slides:'slides',Poster:'doc'}[label] || 'link';
  const text = label==='PDF' && !/\.pdf|\/pdf\b|downloadPdf|ieeexplore.*stamp|drive.google.com|\/fulltext/i.test(url) ? 'Paper' : label;
  return `<a href="${escape(url)}" target="_blank" rel="noopener noreferrer" data-label="${escape(label)}">${icon(svg)}${escape(text)}</a>`;
}
function brand(r, badge, tint) {
  const logos={VLDB:'vldb.gif',SIGMOD:'sigmod.png',NeurIPS:'neuripsn.svg',ICML:'icml.svg',ICLR:'iclr.svg',KDD:'kdd2.png',
    'VLDB2027':'v27.webp','VLDB2026':'v26.webp','VLDB2024':'v24.png','ACL2025':'acl.png','EMNLP2025':'emnlp.png','EMNLP2026':'emnlp26.png','ICDE2026':'icde.png',ICDE:'icde24.png','ICDE2022':'icde22sq.png','ICDE2021':'icde21.jpg','PODS2023':'pods23.jpg','CVPR2023':'cvpr2023.svg','CVPR2022':'cvpr2022.png',AAAI:'aaai.png','BigData2025':'bigdata25.png','Middleware2021':'middleware21.png'};
  // Society or publisher logos. The venue's short name is printed below the logo.
  const hosts={KIPS:'kips.jpg','KIPS DB':'kips.jpg',KMMS:'kmms.png',COMPSAC:'compsac.png',TKDE:'ieee.svg',ISI:'ieee.svg',CIKM:'acm.svg',DTMBIO:'acm.svg',WWW:'acm.svg',BIOKDD:'kdd2.png','BMC Bioinformatics':'bmc.svg','BMC MIDM':'bmc.svg','VLDB J.':'vldbj.png',
    'KIISE':'kiise.png','KCC':'kiise.png','KSC':'kiise.png','KDBC':'kiise.png','KIISE DB':'kiise.png','KIISE 컴퓨팅':'kiise.png','정보과학회지':'kiise.png','데이터베이스 연구회지':'kiise.png','데이타베이스 연구':'kiise.png',
    '한국콘텐츠학회':'kocon.png',
    'Inf. Sci.':'elsevier.svg','JSS':'elsevier.svg','IST':'elsevier.svg',
    'DASFAA':'springer.svg','ICIC':'springer.svg','Intell. Storage':'springer.svg','WWW J.':'springer.svg','DAPD':'springer.svg','MTAP':'springer.svg','GeoInformatica':'springer.svg',
    'IJDMB':'inderscience.svg',
    'BHI':'ieee.svg',
    KIIT:'kiit.png',KOSMI:'kosmi.gif',JOT:'jot.png','Telecom. Rev.':'skt.svg',CSSE:'crl.gif',IKE:'ike.png'};
  const host=hosts[badge];
  if(host){
    if(!fs.existsSync('../publications-new/marks/'+host))throw Error(host);
    return `<div class="mark host m-${host.split('.')[0]}" title="${escape(badge)} ${r.year}"><img loading="lazy" src="marks/${host}" alt=""><span>${escape(badge==='IKE'?'IKE '+r.year:badge)}</span></div>`;
  }
  const file=logos[badge+r.year]||logos[badge];
  const sign=r.section==='keynotes'?'podium':r.section==='invited-talks'?'mic':r.section.endsWith('-patents')?(badge.endsWith('Patent')?'patent':'doc'):'';
  if(sign)return `<span class="badge sign ${sign==='podium'?'violet':tint}">${icon(sign)}${escape(badge)}</span>`;
  if (!file)return `<span class="badge ${tint}">${escape(badge)}</span>`;
  if(!fs.existsSync('../publications-new/marks/'+file))throw Error(file);
  return `<div class="mark m-${file.split('.')[0]}" title="${escape(badge)} ${r.year}"><img loading="lazy" src="marks/${file}" alt="${escape(badge)}"></div>`;
}
const roleOf=r=>r.details.includes('(Co-Corresponding Author)')?'Co-corresponding author':r.details.includes('(Corresponding Author)')?'Corresponding author':'';
function grantTags(r) {
  const grants=funding.papers[r.id];
  if(!grants)return '';
  const items=grants.map(g=>{
    const p=funding.projects[g.project];
    if(!p||!(g.share===null || (typeof g.share==='number' && g.share>=0 && g.share<=100))||!(g.source===null||/^https?:\/\//.test(g.source)))throw Error('Check funding data for '+r.id);
    const info=[p.name,g.printed||g.project,p.agency,g.share===null?'Share not specified':g.share+'%'].filter(Boolean).join(' · ');
    return `<button data-grant="${escape(g.project)}" title="${escape(info)}">${escape(p.label)}${g.share===null?'':' <b>'+g.share+'%</b>'}</button>`;
  });
  return `<div class="funds"><span>Funding</span>${items.join('')}</div>`;
}
function authorLine(r) {
  const initials=(credits[r.id]?.names||[]).map(s=>s.split(' ').at(-1)+', '+s[0]+'.');
  return escape(r.authors||r.details).replace(/[\p{L}-]+, [A-Z]\./gu,s=>initials.includes(s)?`<strong class="name" title="Corresponding author">${s}</strong>`:`<span class="name">${s}</span>`);
}
function row(r) {
  const {id,section,title,authors,details,venue,links}=r;
  const kind=sections[section][0];
  const tint=({VLDB:'rose',SIGMOD:'blue',ICDE:'green',NeurIPS:'violet',ICML:'orange',EMNLP:'green',ACL:'green',ICLR:'blue','VLDB J.':'rose'})[venue] || ({patent:'orange',talk:'green',conference:'blue',journal:'rose'})[kind];
  const badge=kind==='talk' ? (section==='keynotes'?'Keynote':'Talk'):venue;
  const lang=/[가-힣]/.test(title)?' lang="ko"':'';
  return `<article class="row" id="${id}" data-section="${section}" data-kind="${kind}" data-venue="${escape(venue)}" data-month="${r.month}">
  <div class="venue">${brand(r,badge,tint)}</div>
  <div class="paper"${lang}>
    <h3><a href="#${id}">${escape(title).replace(/\b[\w]+(?:-[\w]+)+\b/g,word=>word.length<=24?'<span class="term">'+word+'</span>':word)}</a></h3>
    <p class="authors"><span>${authorLine(r)}</span>${roleOf(r)?`<span class="author-role" title="View the publication for author details">${roleOf(r)}</span>`:''}</p>
    <p class="details">${escape(details)}</p>
    ${grantTags(r)}
    ${links.length?`<div class="resources">${links.map(link).join('')}</div>`:''}
  </div>
  <div class="act">
    <button class="cite" aria-label="Cite publication">${icon('cite')}Cite</button>
    <button class="tool bookmark" aria-label="Save publication" aria-pressed="false">${icon('bookmark')}</button>
  </div>
</article>`;
}
for (const r of records) {
  if(!/^p[a-z0-9-]+$/i.test(r.id)||identifiers.has(r.id)||!Number.isInteger(r.year)||!Number.isInteger(r.month)||!r.title||!r.venue||!sections[r.section])throw Error('Check record '+JSON.stringify(r));
  identifiers.add(r.id);
  if(!years.has(r.year)) years.set(r.year,[]);
  years.get(r.year).push(row(r));
  const kind=sections[r.section][0];
  totals[['journal','conference'].includes(kind)?'paper':kind]++;
}
const rows=[...years].map(([y,items])=>`
<section class="group" data-year="${y}" aria-labelledby="h-${y}">
  <div class="yearhead"><h2 id="h-${y}"><button class="year-label" aria-expanded="true" aria-controls="y-${y}">${y}<span>${items.length}</span>${icon('down')}</button></h2><span class="breakdown"></span><div class="rule"></div></div>
  <div class="papers" id="y-${y}">${items.join('\n')}</div>
</section>`).join('\n');
const counts=Object.entries(totals).map(([kind,n])=>`<button data-count="${kind}"><b>${n}</b>${kind[0].toUpperCase()+kind.slice(1)}s</button>`).join('');
const collections=Object.entries(sections).map(([key,a])=>`<option value="${key}">${a[1]}</option>`).join('');
const domestic=records.filter(r=>r.section.startsWith('domestic-')&&!r.section.endsWith('patents')).length;
const html=read('src/page.html').replaceAll(/\[\[(\w+)\]\]/g,(_,name)=>icon(name))
  .replace('{{sprite}}',read('src/icons.svg')).replace('{{total}}',records.length)
  .replace('{{intl}}',totals.paper-domestic).replace('{{domestic}}',domestic).replace('{{funding}}',()=>JSON.stringify({...funding,credits}).replaceAll('<','\\u003c')).replace('{{counts}}',counts).replace('{{collections}}',collections).replace('{{rows}}',()=>rows);
fs.writeFileSync('../publications-new/index.html',html);
console.log('Rendered',records.length,'records from',years.size,'years.');
if(process.argv[2]) {
  const data = (file,mime) => 'data:'+mime+';base64,'+fs.readFileSync('../publications-new/'+file).toString('base64');
  const css = read('../publications-new/archive.css').replace(/url\((\w+\.woff2)\)/g,(_,file)=>'url('+data(file,'font/woff2')+')');
  const marks = {};
  const full = html.replace('<link rel="stylesheet" href="archive.css">',()=>'<style>'+css+'</style>')
    .replace(/src="(marks\/[a-z0-9]+\.(svg|webp|png|gif|jpg))"/gi,(_,file,ext)=>{
       marks[file] ||= data(file,ext==='svg'?'image/svg+xml':ext==='jpg'?'image/jpeg':'image/'+ext);
       return 'data-mark="'+file+'"';
    })
    .replace('<script src="wave.js">',()=>'<script>{const urls='+JSON.stringify(marks)+';document.querySelectorAll("img[data-mark]").forEach(img=>img.src=urls[img.dataset.mark])}</script><script src="wave.js">')
    .replace('src="postech.svg"','src="'+data('postech.svg','image/svg+xml')+'"')
    .replace(/<script src="(\w+\.js)"><\/script>/g,(_,file)=>'<script>\n'+read('../publications-new/'+file)+'\n</script>')
    .replace('</body>',()=>'<!--\n'+read('../publications-new/FONTS.txt').replaceAll('--','−−')+'\n-->\n</body>');
  fs.writeFileSync(process.argv[2],full);
}
